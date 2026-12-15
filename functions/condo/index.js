// Cloudflare Pages Function for samsolomon.co/condo.
// GET  /condo  -> the guide if the visitor has a valid cookie, otherwise the password screen.
// POST /condo  -> checks the password, sets a 90-day cookie, redirects back.
//
// Required secret: CONDO_PASSWORD. Changing it signs everyone out.
// Optional secrets (shown on the page): DOOR_CODE, DUMPSTER_CODE, WIFI_NETWORK,
// WIFI_PASSWORD, PARKING_SPACE, POC_PHONE, OWNER_PHONE.

import { content } from "../../lib/condo-content.js";
import { renderGate, renderGuide } from "../../lib/condo-render.js";

const COOKIE = "condo_auth";
const MAX_AGE = 60 * 60 * 24 * 90;

async function hmac(key, msg) {
  const k = await crypto.subtle.importKey("raw", new TextEncoder().encode(key), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sig = await crypto.subtle.sign("HMAC", k, new TextEncoder().encode(msg));
  return [...new Uint8Array(sig)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function safeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

const token = (env) => hmac(env.CONDO_PASSWORD, "condo-guide-v1");

function getCookie(request, name) {
  const header = request.headers.get("Cookie") || "";
  const match = header.split(/;\s*/).find((c) => c.startsWith(name + "="));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : "";
}

function html(body, status = 200, extra = {}) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
      "X-Frame-Options": "DENY",
      ...extra,
    },
  });
}

export async function onRequestGet({ request, env }) {
  if (!env.CONDO_PASSWORD) return html("Condo guide is not configured yet.", 503);
  const ok = safeEqual(getCookie(request, COOKIE), await token(env));
  return ok ? html(renderGuide(content(env))) : html(renderGate());
}

export async function onRequestPost({ request, env }) {
  if (!env.CONDO_PASSWORD) return html("Condo guide is not configured yet.", 503);
  const form = await request.formData();
  const given = String(form.get("password") || "").trim();
  const ok = safeEqual(await hmac("pw", given), await hmac("pw", env.CONDO_PASSWORD));
  if (!ok) {
    await new Promise((r) => setTimeout(r, 750)); // slow down guessing
    return html(renderGate({ error: true }), 401);
  }
  return new Response(null, {
    status: 303,
    headers: {
      Location: "/condo",
      "Set-Cookie": `${COOKIE}=${await token(env)}; Path=/condo; Max-Age=${MAX_AGE}; HttpOnly; Secure; SameSite=Lax`,
      "Cache-Control": "no-store",
    },
  });
}
