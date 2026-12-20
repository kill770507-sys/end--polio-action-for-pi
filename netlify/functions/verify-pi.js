// POST /api/verify-pi  { accessToken }  →  { uid, username }
// GET https://api.minepi.com/v2/me 는 Access Token(Bearer)으로 호출합니다. (Platform API 문서)
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") return { statusCode: 405, body: "Method Not Allowed" };
  try {
    const { accessToken } = JSON.parse(event.body || "{}");
    if (!accessToken) return { statusCode: 400, body: JSON.stringify({ error: "missing_token" }) };
    const res = await fetch("https://api.minepi.com/v2/me", {
      headers: { Authorization: "Bearer " + accessToken }
    });
    if (!res.ok) return { statusCode: 401, body: JSON.stringify({ error: "invalid_token" }) };
    const me = await res.json(); // { uid, credentials: { scopes, valid_until }, username? }
    return {
      statusCode: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
      body: JSON.stringify({ uid: me.uid, username: me.username || null })
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: "server_error" }) };
  }
};
