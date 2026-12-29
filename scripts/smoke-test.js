const http = require('http');
const { spawn } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const port = 8899;
const adminKey = 'SMOKE-TEST-KEY';
const data = fs.mkdtempSync(path.join(os.tmpdir(), 'k12-smoke-'));
const child = spawn(process.execPath, [path.resolve(__dirname, '../server/server.js')], {
  env: { ...process.env, PORT: String(port), K12_DATA_DIR: data, ADMIN_KEY: adminKey, DATABASE_URL: '' },
  stdio: 'ignore'
});

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function request(method, pathname, body, headers = {}) {
  return new Promise((resolve, reject) => {
    const req = http.request({
      host: '127.0.0.1', port, path: pathname, method,
      headers: { 'Content-Type': 'application/json', ...headers }
    }, res => {
      let s = '';
      res.on('data', c => { s += c; });
      res.on('end', () => {
        let json = null;
        try { json = s ? JSON.parse(s) : null; } catch {}
        resolve({ status: res.statusCode, body: s, json, headers: res.headers });
      });
    });
    req.on('error', reject);
    if (body !== undefined && body !== null) req.write(JSON.stringify(body));
    req.end();
  });
}

async function expect(method, pathname, expected, body, headers) {
  const r = await request(method, pathname, body, headers);
  if (r.status !== expected) throw new Error(`${method} ${pathname}: expected ${expected}, got ${r.status} ${r.body}`);
  return r;
}

(async () => {
  try {
    let ready = false;
    for (let i = 0; i < 40; i++) {
      try {
        const r = await request('GET', '/api/health');
        if (r.status === 200) { ready = true; break; }
      } catch {}
      await sleep(100);
    }
    if (!ready) throw new Error('health failed');

    // User auth lifecycle.
    const reg = await expect('POST', '/api/auth/register', 201, {
      username: 'smoketest', password: 'SmokeTest!123', displayName: 'Smoke Test', email: 'smoke@example.com'
    });
    const token = reg.json.token;
    await expect('POST', '/api/auth/login', 200, { username: 'smoketest', password: 'SmokeTest!123' });
    await expect('GET', `/api/auth/profile?token=${encodeURIComponent(token)}`, 200);

    const adminHeaders = { 'X-Admin-Key': adminKey };

    // Every Admin GET that the current Admin UI depends on.
    const adminGets = [
      '/api/admin/roles', '/api/admin/users', '/api/admin/usage',
      '/api/admin/notifications?scope=admin', '/api/admin/coupons',
      '/api/payment-requests', '/api/licenses', '/api/topup-requests',
      '/api/reward-requests', '/api/admin/redeem-codes', '/api/admin/community'
    ];
    for (const route of adminGets) await expect('GET', route, 200, undefined, adminHeaders);

    // Notification create/list/delete cleanup.
    await expect('POST', '/api/admin/notifications', 201,
      { audience: 'all', title: 'Smoke notification', message: 'Smoke test' }, adminHeaders);
    const notices = await expect('GET', '/api/admin/notifications?scope=admin', 200, undefined, adminHeaders);
    if (!Number(notices.json?.count)) throw new Error('notification create/list failed');
    const cleared = await expect('DELETE', '/api/admin/notifications?scope=admin', 200, undefined, adminHeaders);
    if (Number(cleared.json?.deleted) < 1) throw new Error('notification cleanup did not delete admin notices');
    const empty = await expect('GET', '/api/admin/notifications?scope=admin', 200, undefined, adminHeaders);
    if (Number(empty.json?.count) !== 0) throw new Error('notification cleanup left admin notices');

    // Coupon lifecycle.
    const cp = await expect('POST', '/api/admin/coupons', 201,
      { code: 'SMOKE10', discountPercent: 10, maxUses: 5 }, adminHeaders);
    const couponId = cp.json?.id;
    const coupons = await expect('GET', '/api/admin/coupons', 200, undefined, adminHeaders);
    if (!Array.isArray(coupons.json)) throw new Error('coupon list payload is not an array');
    if (couponId) await expect('PATCH', `/api/admin/coupons/${encodeURIComponent(couponId)}`, 200, { active: false }, adminHeaders);

    // Payment list must remain a stable array even with empty/legacy data.
    const payments = await expect('GET', '/api/payment-requests', 200, undefined, adminHeaders);
    if (!Array.isArray(payments.json)) throw new Error('payment payload is not an array');

    // Logout.
    await expect('POST', '/api/auth/logout', 200, { token });

    console.log('K12 smoke test: PASS');
  } catch (e) {
    console.error('K12 smoke test: FAIL - ' + e.message);
    process.exitCode = 1;
  } finally {
    child.kill();
    fs.rmSync(data, { recursive: true, force: true });
  }
})();
