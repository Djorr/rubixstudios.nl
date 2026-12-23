import path from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { sendDiscordLead } from './api/discord-lead.js';
import { runAnalyzeIdea } from './api/analyze-idea.js';

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function localApiDevPlugin(env) {
  return {
    name: 'rubix-local-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/discord-lead', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        res.setHeader('Content-Type', 'application/json');
        try {
          const body = await readJsonBody(req);
          const result = await sendDiscordLead(env.DISCORD_WEBHOOK_URL, body, {
            braveApiKey: env.BRAVE_SEARCH_API_KEY,
          });
          res.statusCode = result.ok ? 200 : result.status || 502;
          res.end(JSON.stringify(result.ok ? { ok: true } : { error: result.error }));
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: err?.message || 'Unexpected error' }));
        }
      });

      server.middlewares.use('/api/analyze-idea', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        res.setHeader('Content-Type', 'application/json');
        try {
          const body = await readJsonBody(req);
          const result = await runAnalyzeIdea(body, env);
          res.statusCode = result.ok ? 200 : result.status || 400;
          res.end(JSON.stringify(result.ok ? result.data : { error: result.error }));
        } catch (err) {
          res.statusCode = 500;
          res.end(JSON.stringify({ error: err?.message || 'Unexpected error' }));
        }
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    resolve: {
      alias: {
        '@': path.resolve(process.cwd(), 'src'),
      },
    },
    build: isSsrBuild
      ? {}
      : {
          rollupOptions: {
            output: {
              manualChunks(id) {
                if (!id.includes('node_modules')) return undefined;
                if (id.includes('three')) return 'vendor-three';
                if (id.includes('framer-motion')) return 'vendor-motion';
                if (id.includes('@radix-ui')) return 'vendor-radix';
                if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
                  return 'vendor-react';
                }
                return undefined;
              },
            },
          },
        },
    plugins: [localApiDevPlugin(env), react()],
  };
});
