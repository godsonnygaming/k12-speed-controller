const handler = require('../../server/server.js');
module.exports = async (req, res) => {
  const raw = String(req.url || '/');
  const q = raw.indexOf('?');
  let path = q >= 0 ? raw.slice(0, q) : raw;
  const query = q >= 0 ? raw.slice(q) : '';
  try { path = decodeURIComponent(path); } catch {}
  path = '/' + path.replace(/^\/+/, '');
  if (!path.startsWith('/api/admin/')) path = '/api/admin/' + path.replace(/^\/api\/?/, '').replace(/^admin\/?/, '');
  path = path.replace(/\/{2,}/g, '/').replace(/\/$/, '') || '/api/admin';
  req.url = path + query;
  return handler(req, res);
};
