const handler = require('../server/server.js');
module.exports = async (req, res) => {
  // Vercel sends the full /api/... path to this single catch-all function.
  // Keep the URL normalized so server/server.js receives every route, including /api/admin/*.
  const raw = String(req.url || '/');
  const q = raw.indexOf('?');
  let path = q >= 0 ? raw.slice(0, q) : raw;
  const query = q >= 0 ? raw.slice(q) : '';
  try { path = decodeURIComponent(path); } catch {}
  path = '/' + path.replace(/^\/+/, '');
  if (path.length > 1) path = path.replace(/\/+$/, '');
  if (!path.startsWith('/api/')) {
    path = '/api' + (path === '/' ? '' : path);
  }
  req.url = path + query;
  return handler(req, res);
};
