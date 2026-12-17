// HTML for samsolomon.co/condo: the password screen and the guide itself.
// Styling follows the main samsolomon.co page (Geist, blue on #f0f2ec, ruled columns, pill buttons).

import { ICONS } from "./condo-icons.js";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

// Text starting with "TBD" is shown highlighted so gaps are easy to spot.
const txt = (s) => (/^TBD/.test(String(s)) ? `<mark class="tbd">${esc(s)}</mark>` : esc(s));

// Lucide icon, sized and colored by CSS (.icon).
const icon = (name) =>
  ICONS[name]
    ? `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`
    : "";
const cardTitle = (text, iconName) => `<h2 class="card-title">${icon(iconName)}<span>${esc(text)}</span></h2>`;

const mapsSearch = (q) => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const telHref = (p) => "tel:" + String(p).replace(/[^\d+]/g, "");

const code = (label, value) => `
  <button type="button" class="code" data-copy="${esc(value)}" aria-label="Copy ${esc(label)}">
    <span class="code-value">${txt(value)}</span>
    <span class="code-hint" aria-hidden="true">Tap to copy</span>
  </button>`;

// Figma "Digit" component: one keypad step or short number in a bg/strong box.
const digit = (v) => `<span class="digit">${esc(v)}</span>`;

// Digit with an icon instead of a value (Figma Digit: Show icon on): a 32px Lucide icon with a 3px
// stroke on screen (2.25 on Lucide's 24-unit grid, scaled by 32/24).
const keyDigit = (name) =>
  `<span class="digit digit-icon"><svg class="key-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg></span>`;

// Keypad code: each digit, then the finishing key (lock, enter) as an icon, each in its own Digit box.
const keypad = (value, endKey = { icon: "corner-down-left", label: "enter" }) => {
  if (/^TBD/.test(String(value))) return `<p class="numeral">${txt(value)}</p>`;
  const digits = [...String(value)];
  return `<p class="keypad" aria-label="${esc(digits.join(" ") + " then " + endKey.label)}">${digits
    .map((p) => `<span aria-hidden="true">${digit(p)}</span>`)
    .join("")}<span aria-hidden="true">${keyDigit(endKey.icon)}</span></p>`;
};

const STYLE = `
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; -webkit-font-smoothing: antialiased; }
  :root {
    --bg-default: #f0f2ec;
    --bg-strong: #d8e4ea;
    --bg-knockout: #0066da;
    --bg-knockout-strong: #0052ae;
    --content-default: #0066da;
    --content-strong: #0052ae;
    --content-knockout: #f0f2ec;
    --border-default: #0066da;
    --border-subtle: #7caefa;
    --border-strong: #0052ae;
    --bg-none: transparent;
    --font: "Geist", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
    /* Text styles (Figma ss.co): font shorthand + letter-spacing pairs */
    --text-heading: 500 40px/40px var(--font);       --text-heading-tracking: -1px;     /* heading */
    --text-title: 500 24px/30px var(--font);         --text-title-tracking: -0.5px;     /* title */
    --text-numeral: 400 40px/44px var(--font);       --text-numeral-tracking: -2px;     /* numeral */
    --text-label: 600 16px/24px var(--font);         --text-label-tracking: 0;          /* label/default */
    --text-label-small: 600 14px/20px var(--font);   --text-label-small-tracking: 0;    /* label/small */
    --text-default: 400 16px/24px var(--font);       --text-default-tracking: 0;        /* body/default (+ -link) */
    --text-small: 400 14px/20px var(--font);         --text-small-tracking: 0;          /* body/small */
    --page-margin: 40px;
    --section-gap: 64px;
  }
  body { background: var(--bg-default); color: var(--content-default); font: var(--text-default); letter-spacing: var(--text-default-tracking); }
  h1, h2, h3, p, ul { margin: 0; font: inherit; }
  a { color: inherit; text-decoration: underline; text-decoration-color: var(--border-subtle);
      text-decoration-thickness: from-font; text-underline-position: from-font; }
  a:hover { text-decoration-color: var(--content-default); }
  :focus-visible { outline: 2px solid var(--border-subtle); outline-offset: 2px; }

  .page { min-height: 100svh; display: flex; flex-direction: column; align-items: center; gap: var(--section-gap);
    padding-block: var(--page-margin);
    padding-left: max(var(--page-margin), env(safe-area-inset-left, 0px));
    padding-right: max(var(--page-margin), env(safe-area-inset-right, 0px)); }
  .section { width: 100%; max-width: 1440px; }

  /* Section: heading (Figma "heading" style) above its grid, 24px apart */
  .block { display: flex; flex-direction: column; gap: 24px; }
  .heading { font: var(--text-heading); letter-spacing: var(--text-heading-tracking); }
  .masthead { display: flex; flex-direction: column; align-items: flex-start; gap: 16px;
    padding-bottom: 24px; border-bottom: 1px solid var(--border-subtle); }
  .masthead h1 { font: var(--text-heading); letter-spacing: var(--text-heading-tracking); }
  .masthead .sub { color: var(--content-default); max-width: 477px; padding-top: 4px; }

  .button { flex-shrink: 0; display: inline-flex; align-items: center; padding: 11px 15px;
    border: 1px solid var(--border-subtle); border-radius: 999px; background: var(--bg-none);
    color: var(--content-default); font: var(--text-default); text-decoration: none; white-space: nowrap;
    cursor: pointer; transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease; }
  .button:hover, .button:active { background: var(--bg-knockout); border-color: var(--border-default); color: var(--content-knockout); }
  .button:active { background: var(--bg-knockout-strong); border-color: var(--border-strong); }

  .grid { display: grid; grid-template-columns: repeat(12, minmax(0, 1fr)); column-gap: 24px; row-gap: 40px; }

  /* Card: Figma ss.co "Card" component (node 3395:661) */
  .cards { row-gap: 24px; }
  .card { min-width: 0; display: flex; flex-direction: column; align-items: flex-start; gap: 16px;
    padding: 24px; border: 1px solid var(--border-subtle); border-radius: 12px; }
  .card-title { width: 100%; display: flex; align-items: center; gap: 8px; padding-bottom: 15px; border-bottom: 1px solid var(--border-subtle); /* Figma line adds no height */
    font: var(--text-title); letter-spacing: var(--text-title-tracking); color: var(--content-default); }
  .card.no-divider .card-title { padding-bottom: 0; border-bottom: 0; }
  /* Figma Card "Bordered=False": no outline or corners; 24px above the title, content runs edge to edge */
  .card.unbordered { border: 0; border-radius: 0; padding: 24px 0 0; }
  .icon { width: 24px; height: 24px; flex: none; color: var(--content-default); }
  .card-body { flex: 1 0 auto; width: 100%; display: flex; flex-direction: column; align-items: flex-start; gap: 16px; }
  .card-action { display: flex; flex-direction: column; align-items: flex-start; }
  .span-3 { grid-column: span 3; } .span-4 { grid-column: span 4; } .span-6 { grid-column: span 6; } .span-12 { grid-column: span 12; }

  .code { all: unset; cursor: pointer; display: flex; flex-direction: column; gap: 8px; border-radius: 8px; }
  .code-value { overflow-wrap: anywhere; }
  .title-text { font: var(--text-title); letter-spacing: var(--text-title-tracking); }
  .numeral { font: var(--text-numeral); letter-spacing: var(--text-numeral-tracking); }
  .keypad { display: flex; flex-wrap: wrap; gap: 5px; white-space: nowrap; }
  /* Icon step: 32px icon centered in a 44px-tall box (Digit min height), 4px each side */
  .digit.digit-icon { min-height: 44px; align-items: center; padding: 0 4px; }
  .key-icon { width: 32px; height: 32px; display: block; }
  /* Figma Digit: padding 0 / 4px. CSS also applies the numeral style's -2px tracking after the last
     character (Figma doesn't), so the right padding gives those 2px back. */
  .digit { display: inline-flex; justify-content: center; padding: 0 calc(4px - var(--text-numeral-tracking)) 0 4px;
    border-radius: 4px; background: var(--bg-strong);
    font: var(--text-numeral); letter-spacing: var(--text-numeral-tracking); color: var(--content-default); }
  .code-hint { font: var(--text-small); color: var(--border-subtle); }
  .code.copied .code-hint { color: var(--content-default); }
  .code:focus-visible { outline: 2px solid var(--border-subtle); outline-offset: 4px; }
  .label { font: var(--text-label-small); letter-spacing: var(--text-label-small-tracking); color: var(--content-default); }
  .stack { display: flex; flex-direction: column; gap: 8px; }
  .pair { align-self: stretch; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; align-items: start; } /* Wifi: Network | Password */


  .tags { list-style: none; padding: 0; display: flex; flex-wrap: wrap; gap: 8px; }
  .tag { padding: 3px 5px; border: 1px solid var(--border-subtle); font: var(--text-small); letter-spacing: var(--text-small-tracking); }

  /* Figma: full-width box under the place cards, 501px tall, 8px radius */
  .map { display: block; width: 100%; height: 501px; border: 1px solid var(--border-subtle); border-radius: 12px; background: var(--bg-strong); }

  .places { list-style: none; padding: 0; display: flex; flex-direction: column; gap: 12px; }
  .places li { display: flex; flex-direction: column; }
  .places .desc { font: var(--text-small); letter-spacing: var(--text-small-tracking); }
  .places .has-thumb { flex-direction: row; align-items: flex-start; gap: 12px; }
  .places .place-text { display: flex; flex-direction: column; min-width: 0; flex: 1; }
  .thumb { flex: none; display: block; width: 160px; height: 160px; overflow: hidden; border-radius: 4px; background: var(--bg-strong); }
  .thumb img { display: block; width: 100%; height: 100%; object-fit: cover; }
  .place-name { display: flex; align-items: center; gap: 6px; }

  /* Figma "Listing" component: photo on top (square, fills the column), text below; the whole entry is
     one link (the name's link is stretched over it). Hover = Property 1=Hover: text content/strong. */
  .places.listings { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 16px; }
  .places.listings li { position: relative; gap: 12px;
    transition: border-color 150ms ease, color 150ms ease; }
  .places.listings .place-text { gap: 8px; }
  .places.listings .place-name { font: var(--text-label); letter-spacing: var(--text-label-tracking); align-items: flex-start; }
  .places.listings .place-name a { flex: 1; min-width: 0; } /* name fills the row; the star sits top-right */
  .places.listings .place-name a { text-decoration: none; }
  .places.listings .place-name a::after { content: ""; position: absolute; inset: 0; }
  .places.listings .note { font: var(--text-label-small); letter-spacing: var(--text-label-small-tracking); }
  .places.listings .extra { position: relative; z-index: 1; }
  /* Long descriptions stop at 8 lines; "More" (shown by script only when the text is cut) expands them */
  .places.listings .clamp { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 8; line-clamp: 8; overflow: hidden; }
  .places.listings .clamp.open { display: block; -webkit-line-clamp: unset; line-clamp: none; overflow: visible; }
  .places.listings .more { all: unset; position: relative; z-index: 1; align-self: flex-start; cursor: pointer; color: inherit;
    font: var(--text-small); letter-spacing: var(--text-small-tracking); text-decoration: underline; text-underline-offset: 2px; }
  .places.listings .more[hidden] { display: none; }
  .places.listings .more:focus-visible { outline: 2px solid var(--border-subtle); outline-offset: 2px; border-radius: 2px; }
  .places.listings li.has-thumb { flex-direction: column; align-items: stretch; }
  .places.listings .thumb { width: 100%; height: auto; aspect-ratio: 1; }
  .places.listings li:hover { color: var(--content-strong); }
  .places.listings li:hover .place-text, .places.listings li:hover .place-text a,
  .places.listings li:hover .note { color: var(--content-strong); }
  .places.listings li:hover .star { color: var(--content-default); }
  .places.listings li:has(.place-name a:focus-visible) { outline: 2px solid var(--border-subtle); outline-offset: 4px; }
  .places.listings .place-name a:focus-visible { outline: none; }
  .star { flex: none; width: 16px; height: 16px; color: var(--content-default); }
  .places .note { font: var(--text-small); letter-spacing: var(--text-small-tracking); color: var(--content-default); }

  .contacts { width: 100%; border-collapse: collapse; }
  .contacts td { padding: 12px 16px 12px 0; border-top: 1px solid var(--border-subtle); vertical-align: top; }
  .contacts td:last-child { padding-right: 0; text-align: right; white-space: nowrap; }
  .contacts .role { font: var(--text-label); letter-spacing: var(--text-label-tracking); color: var(--content-default); width: 30%; }

  mark.tbd { background: #fff3a8; color: #6b5200; border-radius: 4px; padding: 0 4px; }

  .footer { font: var(--text-small); color: var(--content-default); }

  /* Password screen */
  .gate { max-width: 420px; display: flex; flex-direction: column; gap: 16px; margin-top: 12vh; }
  .gate form { display: flex; gap: 8px; }
  .gate input { flex: 1; min-width: 0; font: var(--text-default); color: var(--content-default);
    padding: 11px 15px; border: 1px solid var(--border-subtle); border-radius: 999px; background: var(--bg-none); }
  .gate input:focus { outline: none; border-color: var(--border-default); }
  .gate .error { color: #b3261e; font: var(--text-small); }

  @media (max-width: 1320px) { .cards .span-3 { grid-column: span 6; } } /* keypad needs ~300px */
  @media (max-width: 1024px) {
    .span-3 { grid-column: span 6; } .span-4 { grid-column: span 6; }
    .places.listings { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  @media (max-width: 680px) {
    :root { --page-margin: 20px; --section-gap: 48px; }
    .span-3, .span-4, .span-6, .cards .span-3 { grid-column: span 12; }
    .masthead { flex-direction: column; }
    .map { height: auto; aspect-ratio: 3 / 4; }
    .places.listings { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .contacts .role { width: auto; }
    .contacts td { display: block; border: 0; padding: 0; text-align: left !important; }
    .contacts tr { display: block; padding: 12px 0; border-top: 1px solid var(--border-subtle); }
  }
  @media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }
`;

const head = (title) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#f0f2ec"><!-- bg/default -->
<title>${esc(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600&display=swap">
<link rel="icon" href="/favicon.svg?v=3" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=3">
<style>${STYLE}</style>
</head>`;

export function renderGate({ error = false } = {}) {
  return `${head("Condo guide")}
<body>
<main class="page">
  <section class="section gate">
    <h1>Condo guide</h1>
    <p>Enter the password Sam sent you.</p>
    <form method="post" action="/condo">
      <input type="password" name="password" autocomplete="current-password" aria-label="Password" required autofocus>
      <button class="button" type="submit">Open</button>
    </form>
    ${error ? `<p class="error" role="alert">That password didn’t work. Check the text from Sam and try again.</p>` : ""}
  </section>
</main>
</body>
</html>`;
}

export function renderGuide(c) {
  const directions = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(c.addressLines.join(", "));

  return `${head(c.title)}
<body>
<main class="page">
  <header class="section masthead">
    <h1>${esc(c.title)}</h1>
    <p class="sub">${esc(c.intro)}</p>
  </header>

  <section class="section block" aria-labelledby="h-condo">
    <h2 class="heading" id="h-condo">The condo</h2>
    <div class="grid cards">
    <article class="card span-3">
      ${cardTitle("Address", "map-pin")}
      <div class="card-body">
        <p>${c.addressLines.map(txt).join("<br>")}</p>
      </div>
      <div class="card-action"><a class="button" href="${esc(directions)}" target="_blank" rel="noopener">Directions</a></div>
    </article>
    <article class="card span-3">
      ${cardTitle("Door code", "key-round")}
      <div class="card-body">${keypad(c.door.code, c.door.endKey)}</div>
    </article>
    <article class="card span-3">
      ${cardTitle("Wifi", "wifi")}
      <div class="card-body">
        <div class="pair">
        <div class="stack"><span class="label">Network</span><p>${txt(c.wifi.network)}</p></div>
        <div class="stack"><span class="label">Password</span>${code("wifi password", c.wifi.password)}</div>
        </div>
      </div>
    </article>
    <article class="card span-3">
      ${cardTitle("Parking", "square-parking")}
      <div class="card-body">
        <div class="stack"><span class="label">Space</span><p>${/^TBD/.test(String(c.parking.space)) ? txt(c.parking.space) : digit(c.parking.space)}</p></div>
        <p>${txt(c.parking.note)}</p>
      </div>
    </article>
    <article class="card span-3">
      ${cardTitle("Trash", "trash-2")}
      <div class="card-body">
        <div class="stack"><span class="label">Dumpster code</span>${keypad(c.dumpster.code, c.dumpster.endKey)}</div>
        <p>${txt(c.dumpster.note)}</p>
      </div>
    </article>
    <article class="card span-3">
      ${cardTitle(c.heat.title, "thermometer")}
      <div class="card-body">${c.heat.paragraphs.map((p) => `<p>${txt(p)}</p>`).join("")}</div>
    </article>
    <article class="card span-3">
      ${cardTitle("Beach gear", "umbrella")}
      <div class="card-body">
        <p>${txt(c.beach.note)}</p>
        <ul class="tags">${c.beach.items.map((i) => `<li class="tag">${txt(i)}</li>`).join("")}</ul>
      </div>
    </article>
    </div>
  </section>

  <section class="section block" aria-labelledby="h-area">
    <h2 class="heading" id="h-area">The area</h2>
    <div class="grid cards">
    ${c.destinations
      .map(
        (d) => `
    <article class="card span-${d.span || 4}${d.divider === false ? " no-divider" : ""}${d.bordered === false ? " unbordered" : ""}">
      ${cardTitle(d.group, d.icon)}
      <div class="card-body">
        <ul class="places${d.listing ? " listings" : ""}">
          ${d.places
            .map(
              (p) => `<li${p.img ? ' class="has-thumb"' : ""}>${
                p.img ? `<span class="thumb"><img src="${esc(p.img.src)}" alt="" width="160" height="160" loading="lazy" decoding="async"></span>` : ""
              }${p.img ? '<div class="place-text">' : ""}<span class="place-name"><a href="${esc(mapsSearch(p.query || p.name + ", " + c.area))}" target="_blank" rel="noopener">${txt(p.name)}</a>${
                p.fav ? `<svg class="star" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" role="img" aria-label="Favorite"><title>Favorite</title>${ICONS.star}</svg>` : ""
              }</span>${
                p.desc ? (d.listing ? `<span class="desc clamp">${txt(p.desc)}</span><button type="button" class="more" aria-expanded="false" hidden>More</button>` : `<span class="desc">${txt(p.desc)}</span>`) : ""
              }${
                p.note || p.phone
                  ? `<span class="note">${txt(p.note || "")}${p.note && p.phone ? " · " : ""}${
                      p.phone ? `<a href="${esc(telHref(p.phone))}">${esc(p.phone)}</a>` : ""
                    }</span>`
                  : ""
              }${
                p.link
                  ? `<a class="desc extra" href="${esc(mapsSearch(p.link.query))}" target="_blank" rel="noopener">${esc(p.link.label)}</a>`
                  : ""
              }${p.img ? "</div>" : ""}</li>`
            )
            .join("")}
        </ul>
      </div>
    </article>`
      )
      .join("")}
    </div>
    ${c.mapEmbed ? `<iframe class="map" src="${esc(c.mapEmbed)}" title="Map of the condo and nearby places" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>` : ""}
  </section>

  <section class="section block" aria-labelledby="h-contacts">
    <h2 class="heading" id="h-contacts">Contacts</h2>
    <div>
      <table class="contacts">
        ${c.contacts
          .map(
            (p) => `<tr>
          <td class="role">${esc(p.role)}</td>
          <td>${txt(p.name)}${p.address ? `<br><span class="label">${txt(p.address)}</span>` : ""}</td>
          <td>${/^TBD/.test(p.phone) ? txt(p.phone) : `<a href="${esc(telHref(p.phone))}">${esc(p.phone)}</a>`}</td>
        </tr>`
          )
          .join("")}
      </table>
    </div>
  </section>

  <footer class="section footer">Please don’t share this page or its codes. Thanks for taking care of the place.</footer>
</main>
<script>
  document.querySelectorAll("[data-copy]").forEach((el) => {
    el.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(el.dataset.copy);
        const hint = el.querySelector(".code-hint");
        hint.textContent = "Copied";
        el.classList.add("copied");
        setTimeout(() => { hint.textContent = "Tap to copy"; el.classList.remove("copied"); }, 1500);
      } catch (e) {}
    });
  });

  // Listing descriptions: show "More" only where the 8-line clamp actually cuts text.
  const clamps = [...document.querySelectorAll(".clamp")];
  const fit = () => clamps.forEach((d) => {
    if (d.classList.contains("open")) return;
    d.nextElementSibling.hidden = d.scrollHeight <= d.clientHeight + 1;
  });
  clamps.forEach((d) => {
    const btn = d.nextElementSibling;
    btn.addEventListener("click", () => {
      const open = d.classList.toggle("open");
      btn.textContent = open ? "Less" : "More";
      btn.setAttribute("aria-expanded", String(open));
    });
  });
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(fit, 150); });
  document.fonts.ready.then(fit); fit();
</script>
</body>
</html>`;
}
