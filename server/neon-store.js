const COLLECTIONS = [
  'tasks','requests','licenses','giveaways','giveawayEntries','notifications',
  'payments','users','sessions','passwordResets','emailVerifications',
  'coupons','balanceTransactions','topups','redeemCodes','community',
  'communityReports','roles'
];

function createNeonStore(databaseUrl, seed) {
  if (!databaseUrl) throw new Error('DATABASE_URL is required for Neon mode.');

  const { neon } = require('@neondatabase/serverless');
  const sql = neon(databaseUrl);
  const cache = new Map();
  let initialized = false;
  let initPromise = null;
  let writeChain = Promise.resolve();
  const pending = new Set();

  const enqueue = (job) => {
    const p = writeChain.then(job);
    writeChain = p.catch((err) => {
      console.error('[K12 Neon] write failed:', err?.message || err);
    });
    pending.add(p);
    p.then(() => pending.delete(p), () => pending.delete(p));
    return p;
  };

  async function init() {
    if (initialized) return;
    if (initPromise) return initPromise;

    initPromise = (async () => {
      await sql`
        CREATE TABLE IF NOT EXISTS k12_state (
          key TEXT PRIMARY KEY,
          value JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;

      const rows = await sql`SELECT key, value FROM k12_state`;
      for (const row of rows) cache.set(row.key, row.value);

      // Seed only missing collections. Existing Neon data is never overwritten.
      for (const key of COLLECTIONS) {
        if (!cache.has(key)) {
          const value = seed[key] ?? [];
          cache.set(key, value);
          enqueue(() => sql`
            INSERT INTO k12_state (key, value)
            VALUES (${key}, ${JSON.stringify(value)}::jsonb)
            ON CONFLICT (key) DO NOTHING
          `);
        }
      }

      initialized = true;
      await flush();
    })();

    try {
      await initPromise;
    } catch (err) {
      initPromise = null;
      throw err;
    }
  }

  function read(key) {
    return cache.has(key) ? cache.get(key) : (seed[key] ?? []);
  }

  function write(key, value) {
    const snapshot = JSON.parse(JSON.stringify(value));
    cache.set(key, snapshot);
    return enqueue(() => sql`
      INSERT INTO k12_state (key, value, updated_at)
      VALUES (${key}, ${JSON.stringify(snapshot)}::jsonb, NOW())
      ON CONFLICT (key)
      DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
    `);
  }

  async function flush() {
    if (pending.size) await Promise.allSettled([...pending]);
    await writeChain;
  }

  async function reload() {
    // Vercel may keep multiple warm function instances alive. Refresh the cache
    // from Neon on every request so login/admin never reads a stale instance cache.
    await writeChain;
    const rows = await sql`SELECT key, value FROM k12_state`;
    for (const row of rows) cache.set(row.key, row.value);
    for (const key of COLLECTIONS) {
      if (!cache.has(key)) cache.set(key, seed[key] ?? []);
    }
    return true;
  }

  return { init, reload, read, write, flush, mode: 'neon' };
}

module.exports = { createNeonStore };
