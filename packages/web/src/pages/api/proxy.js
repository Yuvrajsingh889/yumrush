export default async function handler(req, res) {
  // Proxy to backend during dev to avoid CORS when calling from browser
  const backend = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
  const url = backend + req.url.replace('/api', '/api');
  const r = await fetch(url, {
    method: req.method,
    headers: req.headers,
    body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined,
  });
  const data = await r.text();
  res.status(r.status).send(data);
}
