// The mod list check of the crash fix page: reads the list a launcher wrote (or pasted links and ids) in the browser, says which mods the fix has
// not looked at yet, and writes the short comment the player posts on Steam. The popup of the mod opens the page with the buildings it found in the
// address (`#buildings=key,key`, `M.report_link` of docf_building_sets.lua); they go first in the comment. Nothing is sent anywhere.
{
  const $ = id => document.getElementById(id);
  const known = JSON.parse($("known").textContent);         // {workshop id: 1 covered, 0 checked}
  const FIX = "3841087590", FIX_PACK = "docf_dwarf_oaths_crash_fix.pack";
  let comment = "", buildings = [];

  const all = (text, pattern) => [...text.matchAll(pattern)].map(match => match[1]);

  function check(text) {
    const ids = [...new Set([...all(text, /1142710[\\/](\d+)/g), ...all(text, /[?&]id=(\d+)/g), ...all(text, /^\s*(\d{8,12})\s*$/gm)])];
    const local = [...new Set(all(text, /[\\/]data[\\/]([^\\/"]+\.pack)"/gi))];
    const found = buildings.length ? `Buildings without building data: ${buildings.join(", ")}. ` : "";
    $("result").hidden = !text.trim() && !found;
    $("post").hidden = !ids.length && !found;
    $("copied").textContent = "";
    if (!text.trim() && found) {
      $("verdict").textContent = `The game found ${buildings.length === 1 ? "1 building" : buildings.length + " buildings"} without building data.`;
      $("detail").textContent = "Choose used_mods.txt above as well, so the report names the mods they can come from. Then post it.";
      comment = found + "My mods: ";
      return;
    }
    if (!ids.length) {
      comment = found + "My mods: ";
      $("verdict").textContent = "No Workshop mods found in it. Is it the used_mods.txt file?";
      $("detail").textContent = "";
      return;
    }
    const unknown = ids.filter(id => !(id in known)), covered = ids.filter(id => known[id] === 1).length;
    const on = ids.includes(FIX) || text.includes(FIX_PACK);
    $("verdict").textContent = !on ? "Campaign Load Crash Fix is not in this list. Turn it on first, then try again."
      : unknown.length ? `Not checked yet: ${unknown.length} of your ${ids.length} mods. Post the result and they get checked for the next update.`
      : "Every mod in this list is already checked, so this crash may have another cause. Post the result and say when the game crashes.";
    $("detail").textContent = `${covered} covered by the fix, ${ids.length - unknown.length - covered} need no fix, ${unknown.length} not checked yet.`;
    comment = found + `Mod list check: ${ids.length} Workshop mods, crash fix ${on ? "on" : "off"}. `
      + (unknown.length ? `Not checked yet: ${unknown.join(", ")}.` : "All checked.")
      + (local.length ? ` In my data folder: ${local.join(", ")}.` : "") + " It crashes when: ";
  }

  $("file").addEventListener("change", async () => {
    const [file] = $("file").files;
    if (file) check($("pasted").value = await file.text());
  });
  $("pasted").addEventListener("input", () => check($("pasted").value));
  $("post").addEventListener("click", async () => {
    const steam = $("post").dataset.steam;
    try {
      await navigator.clipboard.writeText(comment);
      $("copied").textContent = "Copied. Paste it into the Steam comment box and add when the game crashes."
        + (comment.length > 900 ? " It is long for one Steam comment, so post it in parts." : "");
      window.open(steam, "_blank", "noopener");
    } catch {                                   // a browser that refuses the clipboard: the text is shown to copy by hand
      const link = Object.assign(document.createElement("a"), { href: steam, target: "_blank", rel: "noopener", textContent: "open the Steam comments" });
      const manual = Object.assign(document.createElement("span"), { className: "manual", textContent: comment });
      $("copied").replaceChildren("Your browser did not allow copying. Copy this text, then ", link, ":", manual);
    }
  });
  function fromGame() {
    const [, keys] = location.hash.match(/^#buildings=(.+)$/) || [];
    if (!keys) return;
    try { buildings = decodeURIComponent(keys).split(",").filter(key => /^[\w.\- ]+$/.test(key)); } catch { return; }
    check($("pasted").value);
    $("check").scrollIntoView();
  }
  addEventListener("hashchange", fromGame);
  if ($("pasted").value) check($("pasted").value);      // a browser that restores the text on Back
  fromGame();
}
