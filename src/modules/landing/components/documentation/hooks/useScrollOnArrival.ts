import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Where a page starts when you arrive on it: at the top, or, for a URL like `/docs#roles`, at the
 * element with that id. The browser can't do the second one itself, because React hadn't rendered
 * the element yet when the page loaded. Runs once; later hash changes are plain in-page anchor jumps.
 *
 * `ready` is for a page whose content arrives after it mounts (the anchors don't exist before that):
 * pass `false` until it has, and the jump happens once it flips to `true`. Leave it out for a page
 * that has its content straight away.
 */
export function useScrollOnArrival(ready = true): void {
  const { hash } = useLocation();

  useEffect(() => {
    if (!ready) return;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
    // Only on arrival, hence no `hash` dependency.
  }, [ready]);
}
