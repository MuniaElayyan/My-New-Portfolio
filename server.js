// Static site + AI assistant proxy. Set ANTHROPIC_API_KEY in your host's environment variables (e.g. Render → Environment).
const http = require("http"), fs = require("fs"), path = require("path");
const KB = require("./knowledge.js");
const PORT = process.env.PORT || 3000;
const MODEL = process.env.CLAUDE_MODEL || "claude-sonnet-4-6";
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml", ".pdf": "application/pdf", ".mp4": "video/mp4", ".json": "application/json", ".ico": "image/x-icon", ".webp": "image/webp" };
const hits = new Map();

http.createServer(async (req, res) => {
  if (req.method === "POST" && req.url === "/api/chat") {
    const ip = req.headers["x-forwarded-for"] || req.socket.remoteAddress, now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < 60000); recent.push(now); hits.set(ip, recent);
    if (recent.length > 12 || !process.env.ANTHROPIC_API_KEY) { res.writeHead(429); return res.end("{}"); }
    let raw = ""; for await (const c of req) { raw += c; if (raw.length > 20000) break; }
    try {
      const msgs = JSON.parse(raw).messages.slice(-10).map((m) => ({ role: m.role === "assistant" ? "assistant" : "user", content: String(m.content).slice(0, 800) }));
      const r = await fetch("https://api.anthropic.com/v1/messages", { method: "POST",
        headers: { "content-type": "application/json", "x-api-key": process.env.ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model: MODEL, max_tokens: 600, system: KB, messages: msgs }) });
      const j = await r.json(); if (!r.ok) throw new Error(JSON.stringify(j));
      res.writeHead(200, { "content-type": "application/json" }); return res.end(JSON.stringify({ reply: j.content.map((b) => b.text || "").join("") }));
    } catch (e) { console.error(e.message); res.writeHead(500); return res.end("{}"); }
  }
  let p = decodeURIComponent(req.url.split("?")[0]); if (p === "/") p = "/index.html";
  const f = path.join(__dirname, path.normalize(p));
  if (!f.startsWith(__dirname) || /server\.js|knowledge\.js|package|\.env/.test(p) ) { res.writeHead(404); return res.end("Not found"); }
  fs.readFile(f, (err, d) => err ? (res.writeHead(404), res.end("Not found")) : (res.writeHead(200, { "content-type": types[path.extname(f).toLowerCase()] || "application/octet-stream" }), res.end(d)));
}).listen(PORT, () => console.log("Portfolio running on http://localhost:" + PORT));
