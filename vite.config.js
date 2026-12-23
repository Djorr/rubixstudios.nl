import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { sendDiscordLead } from './api/discord-lead.js'

function discordLeadDevPlugin(env) {
  return {
    name: 'rubix-discord-lead-dev',
    configureServer(server) {
      server.middlewares.use('/api/discord-lead', (req, res, next) => {
        if (req.method !== 'POST') return next();
        let raw = '';
        req.on('data', (chunk) => {
          raw += chunk;
        });
        req.on('end', async () => {
          res.setHeader('Content-Type', 'application/json');
          try {
            const body = raw ? JSON.parse(raw) : {};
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
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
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
                if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) return 'vendor-react';
                return undefined;
              },
            },
          },
        },
    plugins: [
      discordLeadDevPlugin(env),
      base44({
        // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
        // can be removed if the code has been updated to use the new SDK imports from @/integrations
        legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true',
        hmrNotifier: true,
        navigationNotifier: true,
        analyticsTracker: true,
        visualEditAgent: true
      }),
      react(),
    ],
  };
});
