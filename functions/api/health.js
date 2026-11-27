// GET /api/health —— 部署后自检：确认 Functions 和 D1 绑定都正常
export async function onRequestGet({ env }) {
  let db = false;
  try { db = !!(await env.DB.prepare('SELECT 1 AS ok').first()); } catch (e) {}
  return new Response(JSON.stringify({ ok: true, db }), { headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
}
