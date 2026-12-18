// The unit trait page: draws the units of data.json that match the search, 40 at a time, and writes the feedback a player posts on Steam.
const $ = id => document.getElementById(id);
const plain = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2018\u2019]/g, "'");
const PAGE = 40;
let lines = [], bonuses = [], units = [], found = [], shown = 0, about = null;

// an element with text or children: user-facing names come from many mods, so nothing is put in as HTML
function el(tag, props, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children.filter(child => child != null));
  return node;
}

// the unit as the chosen version of the game has it: [name, role, tiers], or null
const version = unit => $("version").value === "base" || unit.sfo === "same" ? unit.base : unit.sfo;

const icon = file => el("img", { src: "../icons/" + file, width: 24, height: 24, alt: "", loading: "lazy" });

// one Tier as the game's trait tooltip shows it, with what its special bonus does under the bonus's name
function tier([name, feat, effects, bonus], index) {
  const special = bonuses[bonus];
  return el("div", { className: "tier" },
    el("h4", {}, el("small", {}, `Tier ${index + 1}`), name),
    el("p", { className: "feat" }, feat),
    special && el("div", { className: "special" }, icon(special[0]),
      el("div", {}, el("strong", {}, special[1]), ...(special[2] ? special[2].split("\n").map(line => el("p", {}, line)) : []))),
    el("ul", {}, ...effects.map(at => el("li", { className: lines[at][2] ? "line bad" : "line" }, icon(lines[at][0]), lines[at][1]))));
}

function row(unit) {
  const [name, role, tiers] = version(unit);
  const where = [unit.races.join(", "), role, unit.mod].filter(Boolean).join(" · ");
  const card = unit.card ? el("img", { src: "cards/" + unit.card, width: 60, height: 130, alt: "", loading: "lazy" }) : el("span", { className: "nocard" });
  const button = el("button", { type: "button", className: "button" }, "Give feedback");
  button.setAttribute("aria-label", "Give feedback on " + name);
  button.addEventListener("click", () => ask(unit));
  return el("li", { className: "unit" },
    el("div", { className: "head" }, card,
      el("div", {}, el("h3", {}, name), el("p", {}, where), unit.also.length ? el("p", {}, "Shared with: " + unit.also.join(", ")) : null), button),
    el("div", { className: "tiers" }, ...tiers.map(tier)));
}

function more() {
  $("units").append(...found.slice(shown, shown + PAGE).map(row));
  shown = Math.min(shown + PAGE, found.length);
  $("more").hidden = shown >= found.length;
}

function filter() {
  const words = plain($("search").value).split(/\s+/).filter(Boolean), race = $("race").value, role = $("role").value, sfo = $("version").value;
  found = units.filter(unit => {
    const now = version(unit);
    if (!now || (role && now[1] !== role) || (race && !(race === "Other" ? !unit.races.length : unit.races.includes(race)))) return false;
    unit.text ??= {};
    const text = unit.text[sfo] ??= plain([now[0], now[1], unit.mod, ...unit.races, ...unit.also,
      ...now[2].flatMap(t => [t[0], ...t[2].map(at => lines[at][1]), bonuses[t[3]]?.[1] ?? ""])].join(" "));
    return words.every(word => text.includes(word));
  });
  // the closest names first: the most words in the unit's own name, then the shortest name
  const rank = unit => { const name = plain(version(unit)[0]); return [words.filter(word => name.includes(word)).length, name.length]; };
  if (words.length) found = found.map(unit => [unit, ...rank(unit)]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(([unit]) => unit);
  $("count").textContent = found.length ? `${found.length} unit ${found.length === 1 ? "type" : "types"}`
    : "Nothing matches. Try a shorter name, or check the race, role and version above.";
  $("units").replaceChildren();
  shown = 0;
  more();
}

function ask(unit) {
  const [name, , tiers] = version(unit);
  about = unit;
  $("feedback-title").textContent = name;
  $("about").replaceChildren(el("option", {}, "The whole trait"), ...tiers.map((t, i) => el("option", {}, `Tier ${i + 1}` + (bonuses[t[3]] ? `: ${bonuses[t[3]][1]}` : ": stats only"))));
  $("why").value = "";
  $("copied").textContent = "";
  $("feedback").showModal();
}

function feedbackText() {
  const why = $("why").value.trim();
  const game = $("version").value === "sfo" ? "with SFO" : "without SFO";
  return `${version(about)[0]} (${about.races.join(", ") || "Other"}, ${game})\n${$("about").value}: ${document.querySelector("[name=verdict]:checked").value}`
    + (why ? `\n${why}` : "") + `\n[${about.id}]`;
}

$("send").addEventListener("click", async () => {
  const text = feedbackText();
  try {
    await navigator.clipboard.writeText(text);
    $("copied").textContent = "Copied. Paste it into the Steam comment box.";
    window.open($("send").dataset.steam, "_blank", "noopener");
  } catch {                                   // a browser that refuses the clipboard: the text is shown to copy by hand
    $("copied").replaceChildren("Your browser did not allow copying. Copy this text, then ",
      el("a", { href: $("send").dataset.steam, target: "_blank", rel: "noopener" }, "open the Steam comments"), ":", el("span", { className: "manual" }, text));
  }
});
$("more").addEventListener("click", more);
$("search").addEventListener("input", filter);
for (const id of ["race", "role", "version"]) $(id).addEventListener("change", filter);

fetch("data.json").then(answer => {
  if (!answer.ok) throw new Error(answer.status);
  return answer.json();
}).then(data => {
  ({ lines, bonuses } = data);
  const name = unit => (unit.base ?? unit.sfo)[0];
  units = data.units.sort((a, b) => name(a).localeCompare(name(b)));
  filter();
}).catch(() => { $("count").textContent = "The list could not be loaded. Reload the page to try again."; });
