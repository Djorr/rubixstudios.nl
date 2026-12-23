import { useCallback, useEffect, useRef, useState } from 'react';

function getSpeechRecognition() {
  if (typeof window === 'undefined') return null;
  return window.SpeechRecognition || window.webkitSpeechRecognition || null;
}

/**
 * Browser Web Speech API hook for dictating ideas directly into the AI analyzer.
 * Supports NL (nl-NL) and EN (en-US) and degrades gracefully if unsupported.
 */
export function useSpeechToText({ lang = 'nl', onResult }) {
  const [supported] = useState(() => Boolean(getSpeechRecognition()));
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef(null);
  const onResultRef = useRef(onResult);

  useEffect(() => {
    onResultRef.current = onResult;
  }, [onResult]);

  const stop = useCallback(() => {
    try {
      recognitionRef.current?.stop();
    } catch {
      // ignore
    }
    setListening(false);
  }, []);

  const toggle = useCallback(() => {
    if (listening) {
      stop();
      return;
    }
    const SpeechRec = getSpeechRecognition();
    if (!SpeechRec) return;

    try {
      const rec = new SpeechRec();
      rec.lang = lang === 'en' ? 'en-US' : 'nl-NL';
      rec.continuous = true;
      rec.interimResults = true;

      let committed = '';
      rec.onresult = (event) => {
        let interim = '';
        for (let i = event.resultIndex; i < event.results.length; i += 1) {
          const transcript = event.results[i][0]?.transcript || '';
          if (event.results[i].isFinal) {
            committed += `${transcript} `;
          } else {
            interim += transcript;
          }
        }
        const combined = `${committed}${interim}`.trim();
        if (combined) onResultRef.current?.(combined);
      };

      rec.onerror = () => {
        setListening(false);
      };
      rec.onend = () => {
        setListening(false);
      };

      recognitionRef.current = rec;
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  }, [lang, listening, stop]);

  useEffect(() => () => stop(), [stop]);

  return { supported, listening, toggle, stop };
}
