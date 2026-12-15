// Writes static HTML snapshots of the condo page for import into Figma:
// gate.html, desktop.html (1440 wide), mobile.html (375 wide). Codes show as "TBD".
// Usage: node scripts/condo-figma.mjs <outdir>
import fs from "node:fs";
import path from "node:path";
import { content } from "../lib/condo-content.js";
import { renderGate, renderGuide } from "../lib/condo-render.js";

const out = process.argv[2] || "condo-figma";
fs.mkdirSync(out, { recursive: true });

// Static capture: no scripts, no external iframe; a plain box stands in for the map.
const staticize = (html) =>
  html
    .replace(/<script>[\s\S]*?<\/script>/, "")
    .replace(/<iframe class="map"[\s\S]*?<\/iframe>/, `<div class="map" style="display:flex;align-items:center;justify-content:center">Google Map</div>`)
    .replace(/<link rel="(preconnect|icon|apple-touch-icon)"[^>]*>\n?/g, "");

const width = (html, w, mobile) => {
  let s = html.replace("</style>", `body{width:${w}px;margin:0}</style>`);
  // Force the narrow-screen rules on, since the capture viewport isn't a phone.
  if (mobile) s = s.replace("@media (max-width: 1024px)", "@media all").replace("@media (max-width: 680px)", "@media all");
  return s;
};

const guide = staticize(renderGuide(content({})));
fs.writeFileSync(path.join(out, "desktop.html"), width(guide, 1440, false));
fs.writeFileSync(path.join(out, "mobile.html"), width(guide, 375, true));
fs.writeFileSync(path.join(out, "gate.html"), width(staticize(renderGate()), 375, true));
console.log("Wrote", ["gate.html", "desktop.html", "mobile.html"].map((f) => path.join(out, f)).join(", "));
