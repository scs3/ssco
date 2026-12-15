// Local preview: runs the real Pages Function under Node. `node dev-server.mjs`, then open
// http://localhost:8788/condo and use the password from .dev.vars ("preview" by default).
import fs from "node:fs";
import http from "node:http";
import { onRequestGet, onRequestPost } from "../functions/condo/index.js";

// Secrets come from .dev.vars (gitignored), same names as the Cloudflare secrets.
const varsFile = new URL("../.dev.vars", import.meta.url);
const env = fs.existsSync(varsFile)
  ? Object.fromEntries(
      fs.readFileSync(varsFile, "utf8").split("\n")
        .filter((l) => l.trim() && !l.startsWith("#") && l.includes("="))
        .map((l) => [l.slice(0, l.indexOf("=")).trim(), l.slice(l.indexOf("=") + 1).trim()])
    )
  : { CONDO_PASSWORD: "preview" };
const PORT = Number(process.env.PORT || 8788);

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, `http://localhost:${PORT}`);
    if (url.pathname.startsWith("/assets/")) {
      const file = new URL("../src" + decodeURIComponent(url.pathname), import.meta.url);
      if (!file.pathname.includes("/src/assets/") || !fs.existsSync(file)) return res.writeHead(404).end();
      const type = { jpg: "image/jpeg", png: "image/png", svg: "image/svg+xml" }[file.pathname.split(".").pop()] || "application/octet-stream";
      return res.writeHead(200, { "Content-Type": type }).end(fs.readFileSync(file));
    }
    if (url.pathname.replace(/\/$/, "") !== "/condo") {
      res.writeHead(302, { Location: "/condo" }).end();
      return;
    }
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const request = new Request(url, {
      method: req.method,
      headers: req.headers,
      body: req.method === "POST" ? Buffer.concat(chunks) : undefined,
    });
    const handler = req.method === "POST" ? onRequestPost : onRequestGet;
    const r = await handler({ request, env });
    res.writeHead(r.status, Object.fromEntries(r.headers));
    res.end(Buffer.from(await r.arrayBuffer()));
  })
  .listen(PORT, () => console.log(`Condo preview on http://localhost:${PORT}/condo (password: preview)`));
