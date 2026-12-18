// Filters the rows of a list page as the player types. A row matches when every word is in its text or its group's name.
const search = document.getElementById("search"), pick = document.getElementById("pick"), none = document.getElementById("none");
const plain = text => text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2018\u2019]/g, "'");
const groups = [...document.querySelectorAll("[data-group]")].map(el => ({
  el, name: el.dataset.group,
  rows: [...el.querySelectorAll("[data-row]")].map(row => ({ el: row, text: plain(row.textContent + " " + el.dataset.group) })),
}));

function filter() {
  const words = plain(search.value).split(/\s+/).filter(Boolean);
  let shown = 0;
  for (const group of groups) {
    let here = 0;
    for (const row of group.rows) {
      const on = (!pick || !pick.value || pick.value === group.name) && words.every(word => row.text.includes(word));
      row.el.hidden = !on;
      here += on;
    }
    group.el.hidden = !here;
    shown += here;
  }
  none.hidden = shown > 0;
}
search.addEventListener("input", filter);
if (pick) pick.addEventListener("change", filter);
filter();     // a browser that restores the typed text on Back shows the matching rows
