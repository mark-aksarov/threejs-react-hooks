import { useEffect, useMemo, useState } from "react";

/**
 * A hook that finds out whether a desktop screen is in use or not
 */
export default function useIsDesktop() {
  const mql = useMemo(() => window.matchMedia("(min-width: 1024px)"), []);
  const [isDeskop, setIsDeskop] = useState(mql.matches);

  useEffect(() => {
    mql.onchange = (e) => {
      if (e.matches) {
        setIsDeskop(true);
      } else {
        setIsDeskop(false);
      }
    };
  }, [mql]);

  return isDeskop;
}