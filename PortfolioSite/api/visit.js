// Sends a Discord message when someone opens the site.
// Needs DISCORD_WEBHOOK_URL in Vercel > Settings > Environment Variables.

const BOTS = /bot|crawl|spider|slurp|preview|scan|headless|lighthouse|facebookexternalhit|curl|wget|python|axios/i;

// Anyone can call this address, so cap how often it will post.
const MAX_PER_MINUTE = 10;
let recent = [];

module.exports = async function visit(req, res) {
  const done = (status) => res.status(status).end();
  const { origin, host, 'user-agent': agent } = req.headers;

  if (req.method !== 'POST') return done(405);
  if (origin !== `https://${host}`) return done(403);

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook || !agent || BOTS.test(agent)) return done(204);

  const now = Date.now();
  recent = recent.filter((time) => now - time < 60000);
  if (recent.length >= MAX_PER_MINUTE) return done(204);
  recent.push(now);

  try {
    const sent = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content: '👀 Someone is viewing your portfolio' }),
      signal: AbortSignal.timeout(4000),
    });
    if (!sent.ok) console.error('Discord refused the alert:', sent.status);
  } catch (error) {
    console.error('Alert not sent:', error.name);
  }
  return done(204);
};
