/* ============================================================================
   BUGAI GAMES — WEBSITE CONTENT
   ============================================================================

   THIS IS THE ONLY FILE YOU NEED TO EDIT TO CHANGE THE WEBSITE.

   How to edit:
     1. Change the words BETWEEN the "quote marks".
     2. Keep the quote marks, the commas, and the curly braces { } where they are.
     3. Save this file.
     4. Refresh the website in your browser to see the change.

   A few simple rules so nothing breaks:
     • Only change text inside "double quotes".
     • If your text contains a double quote, write it as \"  (a backslash + quote).
     • Every line that ends with a comma needs to keep its comma.
     • If something looks broken after an edit, undo your last change (Cmd+Z) and save.

   The Ukrainian page does not change by itself: ask Claude to update it after
   an edit here (translate/build_uk.py).

   Tip: anything written after  //  on a line is just a note to you. The website
   ignores it. You can ignore it too.
   ========================================================================== */

window.SITE_CONTENT = {

  /* --------------------------------------------------------------------------
     1. BASICS — name, browser tab title, contact email
     -------------------------------------------------------------------------- */
  studioName: "Bugai Games",

  // Shown in the browser tab and used by Google.
  pageTitle: "Bugai Games — an independent studio on the coast of Portugal",
  pageDescription: "Bugai Games is an independent studio on the Atlantic coast of Portugal. We design, build, and ship original games in Unity and Godot.",

  // Your contact email. Used in the big footer link and the contact column.
  email: "hello@bugaigames.com",   // <-- replace with your real address when ready

  // The little timezone label next to the live clock (top of page).
  timezoneLabel: "WET",            // WET = Western European Time (Portugal)

  /* --------------------------------------------------------------------------
     2. HERO — the big opening section
     --------------------------------------------------------------------------
     There are TWO hero styles. Pick one with "style" below:

       "bold"     → the big BUGAI GAMES wordmark with floating props in the
                    corners (dice, cauldron, shield, arrow). This is the one
                    in your screenshot.
       "headline" → a sentence-style headline with two buttons tucked inside it.

     Switch any time by changing the word in quotes after  style:
     -------------------------------------------------------------------------- */
  hero: {
    style: "bold",                 // "bold"  or  "headline"

    // Small line shown at the BOTTOM of the bold hero (a live clock is added).
    eyebrow: "Atlantic coast · Portugal",

    /* ----- used when style is "bold" ----- */
    wordmark: { line1: "BUGAI", line2: "GAMES" },

    // The four floating props. Put image files in the images/ folder (a PNG with
    // a see-through background works best) and write their names here.
    //   corner:   "top-left" / "top-right" / "bottom-left" / "bottom-right"
    //   size:     how big it is (bigger number = bigger). Try 12–22.
    //   rotation: tilt in degrees (negative = left, positive = right).
    // Leave image as "" to hide that prop. A prop also hides itself if its
    // image file isn't found, so the wordmark always looks clean.
    props: [
      { image: "images/dice.webp",     corner: "top-left",     size: 16, rotation: -6 },
      { image: "images/cauldron.webp", corner: "top-right",    size: 17, rotation: -2 },
      { image: "images/shield.webp",   corner: "bottom-left",  size: 17, rotation: -4 },
      { image: "images/arrow.webp",    corner: "bottom-right", size: 14, rotation: 6 },
    ],

    /* ----- used when style is "headline" ----- */
    // Reads as one sentence with two buttons tucked inside:
    //   [lead] (button1) / [mid] [italicWord] [after] (button2) / [trail]
    headline: {
      lead: "A proud studio",
      button1: { label: "See our games", href: "#work" },
      mid: "making",
      italicWord: "seriously",       // shown in italic
      after: "good",
      button2: { label: "Say hi", href: "#contact" },
      trail: "games.",
    },
    blurb: "We design and ship original games — sometimes for PC, sometimes for console, sometimes for the device in your pocket.",
    stats: [
      { label: "Studio",   value: "Portugal" },
      { label: "Engines",  value: "Unity & Godot" },
      { label: "Founded",  value: "2026" },
      { label: "Status",   value: "Taking new ideas" },
    ],
  },

  /* --------------------------------------------------------------------------
     3. GAMES SECTION
     --------------------------------------------------------------------------
     Heading + a short line, then the list of games (defined further below).
     -------------------------------------------------------------------------- */
  gamesSection: {
    sectionNumber: "01",
    sectionLabel: "OUR GAMES",
    title: "Small games, made carefully.",
    aside: "Our Warhammer mods are out now. Two games of our own are on the way.",
  },

  /* --------------------------------------------------------------------------
     4. THE GAMES
     --------------------------------------------------------------------------
     Each game is one { ... } block. The list shows them top to bottom.
     Put the ones we are working on first, and the ones on hold last.

     For each game you can fill in as much or as little as you like. A game with
     only a name + pitch still works — the extra details (about, screenshots,
     press, awards, credits) simply don't show until you add them.

     FIELDS:
       slug        a short web-address id, lowercase-with-hyphens, no spaces.
       name        the game title shown big.
       italicWord  OPTIONAL one word from the title to show in orange italic
                   (e.g. name "Postal Owl" + italicWord "Owl"). Leave "" for none.
       pitch       one short line shown in the games list.
       page        OPTIONAL the address of the game's own separate page, e.g.
                   "faino/". Leave it out and the game gets the standard page,
                   built from the extra details below.
       status      "available"    you can get it today (shows the store)
                   "testing"      in a closed test, not out yet
                   "coming-soon"  in development
                   "on-hold"      paused for now
       store       where to get it (only used when available):
                     name  e.g. "Steam" / "Google Play" / "App Store"
                     pre   the small label, e.g. "Available on" / "Get it on"
                     url   the link. Leave "" if you don't have it yet.
                     icon  "steam"  or  "google-play"  or  "app-store"  or  ""
       keyArt      a tall cover image (shown when you hover the game, and big on
                   the game's own page). Put your file in the images/ folder and
                   write its name here, e.g. "images/timeline-trivia.jpg".
                   Leave "" to show a tasteful placeholder until art is ready.
       accent1     two theme colors for this game's OWN page (top-to-bottom
       accent2     gradient). Any hex color like "#4ad6c0". Optional.

     The rest (meta / tagline / about / pullQuote / screenshots / press /
     awards / credits) only appear on the game's own page. All optional.
     -------------------------------------------------------------------------- */
  games: [

    /* ---------- FAINO ---------- */
    {
      slug: "faino",
      name: "Faino",
      featured: true,             // shown as the biggest card on phones
      italicWord: "",
      page: "faino/",
      pitch: "Party games for friends: pass one phone around, or share a room with voice chat.",
      status: "testing",           // change to "available" and fill in the store url at launch
      store: { name: "Google Play", pre: "Get it on", url: "", icon: "google-play" },
      keyArt: "faino/card.jpg",
      meta: { platforms: "Android · iPhone" },
    },

    /* ---------- RIFTS & POTIONS ---------- */
    {
      slug: "rifts-and-potions",
      name: "Rifts & Potions",
      italicWord: "",
      page: "rifts-and-potions/",
      pitch: "Brew potions and send heroes on expeditions with the right ones in their bags.",
      status: "coming-soon",
      store: { name: "", pre: "", url: "", icon: "" },
      keyArt: "rifts-and-potions/card.jpg",
      meta: { platforms: "PC · Android" },
    },

    /* ---------- WARHAMMER MODS ---------- */
    {
      slug: "warhammer-mods",
      name: "Warhammer mods",
      italicWord: "",
      page: "mods/",
      pitch: "Mods for Total War: Warhammer III. Upgrades your units earn, AI lords who learn from defeat, and crash fixes.",
      status: "available",
      store: { name: "Workshop", pre: "Free on Steam", url: "", icon: "steam" },
      keyArt: "images/warhammer-mods.jpg",
      meta: { platforms: "PC" },
    },

    /* ---------- TIMELINE TRIVIA (on hold) ---------- */
    {
      slug: "timeline-trivia",
      name: "Timeline Trivia",
      italicWord: "",
      pitch: "Which is taller, older or faster? Guess, and learn a fact either way.",
      status: "on-hold",
      store: { name: "", pre: "", url: "", icon: "" },
      keyArt: "images/timeline-trivia.jpg",
      accent1: "#a4ecd0",
      accent2: "#4ad6c0",

      // --- the game's own page (all optional) ---
      tagline: "A guessing game where every wrong answer still teaches you something.",
      meta: {
        released:  "",            // e.g. "2026"
        platforms: "Android · iOS",
        players:   "",            // e.g. "10k players"
        session:   "",            // e.g. "5 minutes"
      },
      about: [
        "You see two things: two buildings, two animals, two films. You guess which one is taller, faster or older, and then read a short fact about it.",
        "The game is on hold while we finish Faino and Rifts & Potions.",
      ],
      pullQuote: "",              // a short highlighted quote, optional
      screenshots: [],           // add { label: "Title screen", img: "images/tt-shot-1.jpg" } items
      press: [],                 // add { quote: "...", source: "Some Site", note: "4/5" } items
      awards: [],                // add { year: "2026", name: "...", from: "..." } items
      credits: [],               // add { role: "Design · Art", name: "..." } items
    },

  ],

  /* --------------------------------------------------------------------------
     5. STUDIO SECTION — heading + the two founders
     --------------------------------------------------------------------------
     The portraits show a placeholder until you add photos. Put each photo in
     the images/ folder and write its name in "photo" (e.g. "images/kate.jpg").
     Portraits look best in a tall 3:4 shape (e.g. 900 x 1200 pixels).
     -------------------------------------------------------------------------- */
  studioSection: {
    show: false,                 // hidden until the founder photos are ready: change to true to bring it back
    sectionNumber: "02",
    sectionLabel: "THE STUDIO",
    title: "Two people, one studio — plenty of opinions.",
    aside: "Independent and self-funded since day one. Making the kind of games we'd actually want to play.",

    founders: [
      {
        name: "Kate Bugaienko",
        role: "DESIGN · ART",
        photo: "",              // e.g. "images/kate.jpg"
      },
      {
        name: "Andrii Bugaienko",
        role: "OPERATIONS · DEVELOPMENT",
        photo: "",              // e.g. "images/andrii.jpg"
      },
    ],

    // Your longer studio description from the copy doc. It is NOT shown on the
    // page right now (the design uses the two portraits above instead). It is
    // kept here so it isn't lost — tell Claude if you'd like it added as a
    // paragraph on the page.
    aboutParagraphs: [
      "Bugai Games is an independent studio on the coast of Portugal. We design, build, and ship original games — sometimes for PC, sometimes for console, sometimes for the device in your pocket.",
      "We work in Unity and Godot. We pick the engine that fits the game, not the other way around.",
      "The team is two designers, one curious toddler-in-training, and a cat who supervises from the windowsill. Output is small by design. Quality is not.",
    ],
  },

  /* --------------------------------------------------------------------------
     6. CONTACT SECTION (the footer)
     -------------------------------------------------------------------------- */
  contactSection: {
    sectionNumber: "02",         // "03" again when the studio section is shown
    sectionLabel: "CONTACT",
    title: "Need help, or want to work with us?",
    // OPTIONAL: one word from the title to show in orange italic. Leave "" for none.
    titleItalicWord: "help,",
    aside: "Players: write to support@bugaigames.com about Faino or our other games. Press, partners and publishers: the address below. We read every email.",

    // The four columns of links at the very bottom.
    // Each column has a heading and a list of lines.
    // A line can be plain text {text:"..."} or a link {text:"...", url:"..."}.
    columns: [
      {
        heading: "Studio",
        lines: [
          { text: "Bugai Games" },
          { text: "Portimão, Portugal" },
        ],
      },
      {
        heading: "Site",
        lines: [
          { text: "Warhammer mods", url: "mods/" },
          { text: "Privacy Policy", url: "privacy.html" },
          { text: "Terms of Service", url: "terms.html" },
          { text: "Faino privacy", url: "faino-privacy.html" },
          { text: "Faino terms", url: "faino-terms.html" },
          { text: "Faino: delete account", url: "faino-delete-account.html" },
        ],
      },
      {
        heading: "Contact",
        lines: [
          // This one is filled in automatically from the "email" at the top.
          { text: "support@bugaigames.com", url: "mailto:support@bugaigames.com" },
          { text: "EMAIL", url: "EMAIL" },
        ],
      },
      {
        heading: "Elsewhere",
        lines: [
          { text: "Reddit", url: "https://www.reddit.com/user/BugaiGames/" },
        ],
      },
    ],

    // The very bottom line.
    copyright: "© 2026 Bugai Games, Lda.",
    tagline: "Built carefully · Portimão → World",
  },

};
