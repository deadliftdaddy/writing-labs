// C1003 Course FAQ: search, links to one question, and "this week" in the due dates.
{
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const cards = [...document.querySelectorAll(".qa")];
  const groups = [...document.querySelectorAll(".faq-group")];
  const status = $("status");
  const IGNORE = new Set("a about am an and any are can do does for how i if im in is it many me much my need of on or the there to turn was what when where which who will with you your".split(" "));

  // Search: every word must appear, by its start, in the question, its answer, or its extra words.
  const clean = (s) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9#%]+/g, " ").trim();
  const stem = (w) => (w.length > 4 ? w.replace(/(ing|ies|es|s|ed)$/, "").replace(/zz$/, "z") : w);
  function textOf(card) {
    return " " + clean(card.textContent + " " + card.dataset.words);
  }
  function search() {
    const typed = clean($("q").value);
    const all = typed.split(" ").filter(Boolean);
    const words = all.filter((w) => !IGNORE.has(w)).map(stem);
    const active = words.length > 0;
    let found = 0;
    for (const card of cards) {
      const text = active ? textOf(card) : "";
      card.hidden = active && !words.every((w) => text.includes(" " + w));
      if (!card.hidden) found++;
    }
    for (const g of groups) g.hidden = !g.querySelector(".qa:not([hidden])");
    document.querySelector(".topics").hidden = active;
    $("clear").hidden = !$("q").value;
    status.textContent = !active ? "" : found
      ? `${found} ${found === 1 ? "question matches" : "questions match"} your search.`
      : "No questions match. Try one word, such as late, thesis, or quiz, or message me in Canvas.";
  }
  $("q").addEventListener("input", search);
  $("finder").addEventListener("submit", (e) => { e.preventDefault(); $("q").blur(); });
  $("clear").addEventListener("click", () => { $("q").value = ""; search(); $("q").focus(); });

  // Open the question named in the link, such as #late.
  function openLinked() {
    const card = location.hash.length > 1 && $(decodeURIComponent(location.hash.slice(1)));
    if (!card) return;
    if ($("q").value) { $("q").value = ""; search(); }
    if (card.matches(".qa")) card.open = true;
    card.scrollIntoView();
  }
  addEventListener("hashchange", openLinked);

  // Open the current week: the first one whose last due date hasn't passed, in Pacific Time,
  // once it's within seven days.
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date());
  const soon = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Los_Angeles" }).format(new Date(Date.now() + 6 * 864e5));
  for (const list of document.querySelectorAll("#due-section")) {
    const week = [...list.querySelectorAll(".week")].find((w) => w.dataset.due >= today);
    if (week && week.dataset.due <= soon) { week.dataset.now = ""; week.open = true; }
  }

  openLinked();
}
