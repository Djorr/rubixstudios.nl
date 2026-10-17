import { useEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

const getHashId = (hash) => {
  const rawId = hash.slice(1);

  try {
    return decodeURIComponent(rawId);
  } catch {
    return rawId;
  }
};

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    if (hash) {
      // Also on a fresh page load (POP), e.g. /work → /#contact: the target
      // only exists once the page has rendered, so retry briefly.
      const id = getHashId(hash);
      let tries = 0;
      const timer = window.setInterval(() => {
        const el = document.getElementById(id);
        if (el || ++tries > 40) {
          window.clearInterval(timer);
          el?.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
      return () => window.clearInterval(timer);
    }

    if (navigationType === "POP") return;

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash, navigationType]);

  return null;
}
