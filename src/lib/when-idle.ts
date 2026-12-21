/** Run jobs one by one in the browser's quiet moments. Returns a way to stop. */
export function whenIdle(jobs: (() => void)[], delay = 0) {
  const left = [...jobs];
  let stopped = false;
  const later = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 60));
  const next = () => {
    if (stopped) return;
    left.shift()?.();
    // A frame in between lets the page draw and answer a tap.
    if (left.length) requestAnimationFrame(() => later(next));
  };
  const timer = window.setTimeout(() => later(next), delay);
  return () => {
    stopped = true;
    window.clearTimeout(timer);
  };
}
