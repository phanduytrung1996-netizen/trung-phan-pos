export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/health") {
      return Response.json({ ok: true, app: "Trung Phan POS", version: "1.0.0" });
    }

    if (url.pathname === "/api/state" && env.DB) {
      if (request.method === "GET") {
        const row = await env.DB.prepare("SELECT payload, updated_at FROM app_state WHERE id = ?")
          .bind("main")
          .first();
        return Response.json({
          ok: true,
          state: row ? JSON.parse(row.payload) : null,
          updatedAt: row ? row.updated_at : null,
        });
      }

      if (request.method === "PUT") {
        const body = await request.json();
        await env.DB.prepare(
          "INSERT INTO app_state (id, payload, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(id) DO UPDATE SET payload = excluded.payload, updated_at = datetime('now')"
        )
          .bind("main", JSON.stringify(body))
          .run();
        return Response.json({ ok: true });
      }
    }

    return env.ASSETS.fetch(request);
  },
};
