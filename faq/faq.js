// Course FAQ: section choice, search, links to one question, and "this week" in the due dates.
{
  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const cards = [...document.querySelectorAll(".qa")];
  const groups = [...document.querySelectorAll(".faq-group")];
  const status = $("status");
  const IGNORE = new Set("a about am an and any are can do does for how i if im in is it many me much my need of on or the there to turn was what when where which who will with you your".split(" "));

  // Section choice: from a link such as ?section=20, or the student's last choice.
  // Until one is chosen, both sections' answers show with labels.
  const saved = () => { try { return localStorage.getItem("faq-section"); } catch { return null; } };
  function pick(section) {
    if (section !== "20" && section !== "36") return;
    root.dataset.pick = section;
    $("s" + section).checked = true;
    try { localStorage.setItem("faq-section", section); } catch { /* private browsing */ }
    search();
  }
  $("sections").hidden = false;
  $("sections").addEventListener("change", (e) => pick(e.target.value));

  // Search: every word must appear, by its start, in the question, its answer, or its extra words.
  // Another section's answer doesn't count.
  const clean = (s) => s.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9#%]+/g, " ").trim();
  const stem = (w) => (w.length > 4 ? w.replace(/(ing|ies|es|s|ed)$/, "").replace(/zz$/, "z") : w);
  function textOf(card) {
    const copy = card.cloneNode(true);
    const other = { 20: "36", 36: "20" }[root.dataset.pick];
    if (other) copy.querySelectorAll(`[data-section="${other}"]`).forEach((n) => n.remove());
    return " " + clean(copy.textContent + " " + card.dataset.words);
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
      : "No questions match. Try one word, such as late, tutoring, or quiz, or message me in Canvas.";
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
  for (const list of document.querySelectorAll("#due-section [data-section]")) {
    const week = [...list.querySelectorAll(".week")].find((w) => w.dataset.due >= today);
    if (week && week.dataset.due <= soon) { week.dataset.now = ""; week.open = true; }
  }

  pick(new URLSearchParams(location.search).get("section") || saved());
  openLinked();
}
