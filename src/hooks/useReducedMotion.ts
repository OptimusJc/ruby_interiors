import { useEffect, useState } from "react";

/**
 * True when the visitor asked their system for reduced motion; null until the
 * browser has answered (server render and first paint), so timed motion can
 * wait for a definite "no".
 */
export default function useReducedMotion(): boolean | null {
  const [reduced, setReduced] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return reduced;
}
