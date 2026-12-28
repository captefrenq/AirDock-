// AirDock server (Cloudflare Workers)
const WX = 'https://aviationweather.gov/api/data/';
const FEEDS = { fse: 'https://fselite.net/feed/', fsto: 'https://flightsim.to/rss/new' };
const CORS = { 'Access-Control-Allow-Origin': '*' };

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const path = url.pathname.slice(1);
    let target;
    if (path === 'feed') target = FEEDS[url.searchParams.get('f')];
    if (['metar', 'taf', 'airport'].includes(path)) {
      const id = url.searchParams.get('ids') || '';
      if (/^[A-Z0-9]{4}$/.test(id)) target = `${WX}${path}?ids=${id}&format=json`;
    }
    if (!target) return new Response('Not found', { status: 404, headers: CORS });
    const res = await fetch(target, { headers: { 'User-Agent': 'AirDock/1.0' } });
    return new Response(res.body, {
      status: res.status,
      headers: { ...CORS, 'Content-Type': res.headers.get('Content-Type') || 'text/plain' },
    });
  },
};
