// Tells /api/visit that someone opened the site: once per page load, after a
// few seconds, which skips most bots. Sends nothing about the visitor.

let started = false;

export function startVisitAlert() {
  if (started || process.env.NODE_ENV !== 'production' || navigator.webdriver) return;
  started = true;
  setTimeout(() => {
    fetch('/api/visit', { method: 'POST' }).catch(() => {});
  }, 4000);
}
