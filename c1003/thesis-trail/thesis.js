'use strict';
/* ENGL C1003 Thesis Trail. The page never writes an interpretation for the student:
   it offers questions, places to look, and sentence frames, and the student supplies the claim. */
const KEY = 'engl-c1003-thesis-trail-v1';
const STEPS = ['Novel', 'Question', 'Position', 'Elements', 'Thesis'];
const KINDS = Object.keys(ELEMENTS);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const blank = () => ({step: 0, novel: null, question: null, ownQuestion: '', claim: '', elements: [], names: Object.fromEntries(KINDS.map(k => [k, ''])), jobs: {}, thesis: '', built: '', checks: []});
let state = blank(), drafts = {};   // drafts keeps work on other novels if a student switches
const QUALITY = [
  ['Clear', 'A reader gets my point the first time.'],
  ['Arguable', 'A thoughtful reader could disagree.'],
  ['Deep', 'It says something not everyone would notice on a first reading.'],
  ['Significant', 'People interested in this novel would want to hear it.'],
  ['Original', 'It came from my own reading, not a study guide or AI.'],
  ['Supportable', 'I can prove it with specific moments in the novel.']
];
function clean(s) {
  const b = blank(), text = v => typeof v === 'string' ? v : '', words = o => Object.fromEntries(KINDS.map(k => [k, text(o?.[k])]));
  b.novel = NOVELS.some(n => n.id === s.novel) ? s.novel : null;
  b.question = [0, 1, 2, 3, 'own'].includes(s.question) ? s.question : null;
  b.ownQuestion = text(s.ownQuestion); b.claim = text(s.claim); b.thesis = text(s.thesis); b.built = text(s.built);
  b.elements = Array.isArray(s.elements) ? KINDS.filter(k => s.elements.includes(k)).slice(0, 3) : [];
  b.names = words(s.names); b.jobs = words(s.jobs);
  b.checks = Array.isArray(s.checks) ? s.checks.filter(n => Number.isInteger(n) && n >= 0 && n < QUALITY.length) : [];
  const want = Number.isInteger(s.step) ? Math.min(4, Math.max(0, s.step)) : 0;
  state = b;
  while (b.step < want && !problem(b.step)) b.step++;
  return b;
}
function save() { if (state.novel) drafts[state.novel] = state; try { localStorage.setItem(KEY, JSON.stringify({current: state.novel, drafts})); } catch {} }
function say(t) { $('announcer').textContent = ''; setTimeout(() => { $('announcer').textContent = t; }, 30); }
const novel = () => NOVELS.find(n => n.id === state.novel);
const question = () => state.question === 'own' ? {q: state.ownQuestion.trim(), subject: '', note: '', ways: null} : novel()?.questions[state.question];
const trimEnd = s => s.trim().replace(/[.!?\s]+$/, '');
const join = a => a.length < 3 ? a.join(' and ') : a.slice(0, -1).join(', ') + ', and ' + a[a.length - 1];
const lower = s => s.replace(/^(The|A|An|His|Her|Their|How)\b/, m => m.toLowerCase());
function claimText() { return trimEnd(state.claim).replace(/^((the novel|the author|it) suggests )?that\s+/i, ''); }
function build() {
  const n = novel();
  return `In ${n.title}, ${n.author} uses ${join(state.elements.map(k => lower(trimEnd(state.names[k]))))} to suggest that ${claimText()}.`;
}
/* What still has to happen before moving on. Returns [message, id of the control] or null. */
function problem(step) {
  if (step === 0 && !state.novel) return ['Choose a novel to continue.', 'novel-' + NOVELS[0].id];
  if (step === 1) {
    if (state.question === null) return ['Choose a question, or write your own.', 'q-0'];
    if (state.question === 'own' && state.ownQuestion.trim().length < 10) return ['Write your question in the box to continue.', 'own-question'];
  }
  if (step === 2 && claimText().split(/\s+/).filter(Boolean).length < 5) return ['Finish the sentence with your own idea. A full thought usually takes at least five words.', 'claim'];
  if (step === 3) {
    if (state.elements.length < 2) return ['Choose two or three elements. The essay requires at least two.', 'el-' + (KINDS.find(k => !state.elements.includes(k)))];
    const k = state.elements.find(k => trimEnd(state.names[k]).length < 3);
    if (k) return [`Name what you noticed about ${ELEMENTS[k].name.toLowerCase()} in a short phrase.`, 'name-' + k];
  }
  return null;
}
/* Gentle suggestions. They never block the student. */
function nudge(text) {
  const t = claimText().toLowerCase();
  if (t.split(/\s+/).filter(Boolean).length < 4) return '';
  if (/\?\s*$/.test(text)) return 'This is still a question. Try answering it.';
  if (/\b(theme|themes) of\b/.test(t)) return 'You’ve named a subject. What does the novel say about it?';
  if (/\b(always|never|everyone|everybody|nobody|no one|all people)\b/.test(t)) return 'Words like “always” and “everyone” are hard to prove. Can you name who, or when?';
  if (/\b(you should|we should|people should|you must|we must)\b/.test(t)) return 'This sounds like advice. Try describing what the novel shows about people instead.';
  if (/\b(good|bad|important|interesting|hard)\.?$/.test(t)) return 'That last word is broad. What kind of good, bad, or hard, and for whom?';
  return '';
}
const heading = (title, text) => `<div class="step-heading"><h1 id="step-title" tabindex="-1">${title}</h1><p>${text}</p></div>`;
const footer = next => `<p class="problem" id="problem" role="alert"></p></div><div class="card-footer ${state.step ? '' : 'first-step'}">${state.step ? '<button type="button" class="btn" id="back">Back</button>' : ''}<button type="button" class="btn main" id="next">${next}</button></div>`;
const banner = (k, t) => `<div class="banner"><p class="k">${k}</p><p>${t}</p></div>`;
const views = [
  () => `<div class="step-content">${heading('Choose your novel', 'You’ll spend weeks with this book, so pick one that makes you curious. You can change your mind here anytime.')}
    <fieldset class="plain"><legend>Which novel are you analyzing?</legend><div class="novel-grid">${NOVELS.map(n => `<label class="pick"><input type="radio" name="novel" id="novel-${n.id}" value="${n.id}" ${state.novel === n.id ? 'checked' : ''}><span><strong><em>${n.title}</em></strong><span class="by">${n.author}, ${n.year}</span><span>${n.premise}</span><span class="line"><b>Good for:</b> ${n.fit}</span>${n.free ? '<span class="tag">Free online</span>' : ''}</span></label>`).join('')}</div></fieldset>
    <div id="facts" aria-live="polite">${facts()}</div>${footer('Next: ask a question')}`,
  () => { const n = novel(); return `<div class="step-content">${heading('Ask a question worth arguing about', 'A good question has more than one reasonable answer. Pick the one you keep thinking about, or write your own.')}
    <fieldset class="plain"><legend>Questions about <em>${n.title}</em></legend><div class="stack">${n.questions.map((q, i) => `<label class="pick"><input type="radio" name="question" id="q-${i}" value="${i}" ${state.question === i ? 'checked' : ''}><span><span class="by">${q.subject}</span><strong>${q.q}</strong><span class="line">${q.note}</span></span></label>`).join('')}
    <label class="pick"><input type="radio" name="question" id="q-own" value="own" ${state.question === 'own' ? 'checked' : ''}><span><strong>I have my own question</strong><span class="line">Great! Start from something in your reading log that surprised, confused, or bothered you.</span></span></label></div></fieldset>
    <div id="own" ${state.question === 'own' ? '' : 'hidden'}><label class="fld" for="own-question">My question</label><input type="text" id="own-question" value="${esc(state.ownQuestion)}" aria-describedby="own-hint" autocomplete="off"><p class="hint" id="own-hint">Questions that start with “why,” “how,” or “what does it do to” usually go further than yes-or-no questions.</p></div>${footer('Next: take a position')}`; },
  () => { const n = novel(), q = question(); return `<div class="step-content">${heading('Take a position', 'Now answer the question. Your answer is the interpretation your whole essay will prove.')}
    ${banner('Your question', esc(q.q))}
    ${q.ways ? `<h2>Three ways readers might lean</h2><p>These are starting directions, not finished claims. Which one do you want to argue for, argue with, or complicate?</p><ul class="ways">${q.ways.map(w => `<li>${w}</li>`).join('')}</ul>` : '<h2>Test both sides first</h2><p>What’s one answer you’d defend? What would a smart reader who disagrees say? If you can’t think of anyone who’d disagree, sharpen the question.</p>'}
    <label class="fld" for="claim">Finish this sentence in your own words</label><p class="starter" id="starter">The novel suggests that …</p><textarea id="claim" aria-describedby="starter claim-hint">${esc(state.claim)}</textarea>
    <p class="hint" id="claim-hint">Write about people or life, not only about one character. Skip plot events. They’ll be your evidence later.</p><p class="nudge" id="nudge" role="status">${nudge(state.claim)}</p>
    <div class="teacher-note"><p><strong>Keep it yours.</strong> Originality counts in this essay, and AI-written work isn’t accepted. A rough sentence that came from your own reading beats a smooth one that didn’t.</p></div>${footer('Next: choose your elements')}`; },
  () => { const n = novel(); return `<div class="step-content">${heading('Choose two or three elements', `How does ${n.last} build that idea? Pick the elements doing the most work, then name what you noticed.`)}
    ${banner('Your position so far', 'The novel suggests that ' + esc(claimText()) + '.')}
    <fieldset class="plain"><legend>Which elements build your idea? <span id="el-count">${count()}</span></legend><div class="stack">${KINDS.map(k => element(k, n)).join('')}</div></fieldset>
    <details><summary>Finished the novel? Open a question about the ending (spoilers)</summary><p>${n.late}</p></details>${footer('Next: build my thesis')}`; },
  () => { const n = novel(); return `<div class="step-content">${heading('Your working thesis', 'We put your pieces together. Now make it sound like you. Rearrange it, cut it, or split it into two sentences.')}
    <div class="draft"><label class="fld" for="thesis" style="margin-top:0">My working thesis</label><textarea id="thesis" aria-describedby="thesis-hint">${esc(state.thesis)}</textarea><p class="hint" id="thesis-hint">Italicize <em>${n.title}</em> when you move this into your Google Doc.</p>
    <div class="row"><button type="button" class="btn main" id="copy-thesis">Copy my thesis</button><button type="button" class="btn" id="copy-plan">Copy my whole plan</button><button type="button" class="btn" id="rebuild">Rebuild it from my answers</button></div></div>
    <h2 id="quality-title">Put it to the test</h2><p>Read your thesis out loud. Then check only what’s true.</p><ul class="checks" aria-labelledby="quality-title">${QUALITY.map(([name, text], i) => `<li><label><input type="checkbox" data-check="${i}" ${state.checks.includes(i) ? 'checked' : ''}><span><strong>${name}.</strong> ${text}</span></label></li>`).join('')}</ul>
    <p class="hint" id="check-count" role="status">${checkText()}</p>
    <h2>Turn it into topic sentences</h2><p>Each body paragraph needs its own claim. Finish these in your own words:</p><ul class="plain-list">${starters().map(s => `<li>${s}</li>`).join('')}</ul>
    <h2>Gather your evidence</h2><p>Find at least two short quotations for each element. ${n.cite}</p>
    <h2>Find an outside source</h2><p>You need at least one credible outside source, and it can’t be a literary analysis or a study guide. Good places to start for this novel:</p><ul class="plain-list">${n.sources.map(s => `<li>${esc(s)}</li>`).join('')}</ul>
    <p>Use the source for context. The interpretation stays yours. The <a href="https://www.mvc.edu/student-support/library/index.php">MVC Library</a> can help you find one.</p>
    <div class="teacher-note"><p><strong>This is a draft.</strong> If the last chapters of the novel argue against it, change the thesis. That’s not starting over. That’s analysis!</p></div>
    <p class="problem" id="problem" role="alert"></p></div><div class="card-footer"><button type="button" class="btn" id="back">Back</button><button type="button" class="btn" id="restart">Start over</button><a class="btn main" href="check/index.html">Try the self-check</a></div>`; }
];
const count = () => `(${state.elements.length} chosen)`;
const checkText = () => state.checks.length === QUALITY.length ? 'All six! Your thesis is ready to lift.' : `${state.checks.length} of 6 checked. Anything unchecked is your next revision.`;
function facts() {
  const n = novel(); if (!n) return '';
  return `<div class="novel-facts"><p><strong><em>${n.title}</em> at a glance</strong></p><p>${n.size}</p>${n.heads ? `<p><strong>Good to know:</strong> ${n.heads}</p>` : ''}<p><strong>Citing it:</strong> ${n.cite}</p><p><a href="${n.url}" target="_blank" rel="noopener">${n.link} (opens in a new tab)</a></p></div>`;
}
function element(k, n) {
  const e = ELEMENTS[k], on = state.elements.includes(k);
  return `<div class="element"><label><input type="checkbox" class="el-toggle" id="el-${k}" value="${k}" ${on ? 'checked' : ''}><span><strong>${e.name}</strong>${e.ask}</span></label><div class="more" id="more-${k}" ${on ? '' : 'hidden'}><p><strong>Where to look:</strong> ${n.look[k]}</p>
    <label class="fld" for="name-${k}">What did you notice? Name it in a short phrase.</label><input type="text" id="name-${k}" data-name="${k}" value="${esc(state.names[k])}" aria-describedby="name-hint-${k}" autocomplete="off"><p class="hint" id="name-hint-${k}">This phrase goes into your thesis. Example from “The Story of an Hour”: “${e.example}.”</p>
    <label class="fld" for="job-${k}">How does it support your position? (optional notes)</label><textarea id="job-${k}" data-job="${k}">${esc(state.jobs[k])}</textarea></div></div>`;
}
const starters = () => state.elements.map(k => `${esc(novel().last)} uses ${esc(lower(trimEnd(state.names[k])))} to show that … <span class="hint">(${ELEMENTS[k].name.toLowerCase()}, Chapter ${ELEMENTS[k].chapter} of <em>Reading Closely</em>)</span>`);
const RAIL = [
  ['Read first, commit later', 'An idea that looks brilliant in chapter 3 can fall apart in chapter 20. Use this trail to start thinking, then come back after you finish the book.', ['Our example', 'We’ll build a sample thesis beside yours, using “The Story of an Hour” by Kate Chopin. If you haven’t read it yet, read it first. The example discusses the ending.']],
  ['Subject, question, theme', '“Freedom” is a subject. It can’t be argued. A question opens it up, and your answer becomes a theme.', ['Our example: the question', 'Why does Louise Mallard feel joy when she loves her husband, at least sometimes?']],
  ['Could someone disagree?', 'If every reader would nod along, keep lifting. “Grief is hard” weighs nothing.', ['Our example: the position', 'The story suggests that even a kind marriage can cost a person her freedom.']],
  ['How, not just what', 'The position says what the novel means. The elements show how the author gets us there. Two or three will do. Go deep, not wide.', ['Our example: the elements', 'Symbol: the open window. Plot: a whole life squeezed into one hour.']],
  ['Now make it yours', 'The formula gets the weight off the floor. Revising is the lift. Try starting with a tension: “Although …”', ['Our example: the thesis', 'In “The Story of an Hour,” Kate Chopin uses the open window and a plot that squeezes a whole life into one hour to suggest that even a kind marriage can cost a person her freedom.']]
];
function render(move) {
  $('progress-text').textContent = `Step ${state.step + 1} of 5: ${STEPS[state.step]}`;
  $('progress').innerHTML = STEPS.map((s, i) => { const dot = `<span class="step-dot" aria-hidden="true">${i < state.step ? '✓' : i + 1}</span><span>${s}</span>`; return i < state.step ? `<li class="done"><button type="button" data-step="${i}" aria-label="Go back to step ${i + 1}, ${s}">${dot}</button></li>` : `<li class="${i === state.step ? 'current' : 'upcoming'}" ${i === state.step ? 'aria-current="step"' : ''}>${dot}</li>`; }).join('');
  $('step').innerHTML = views[state.step]();
  const [title, text, [exTitle, ex]] = RAIL[state.step];
  $('rail').innerHTML = `<div class="coach-card"><img src="../../coach/stations/thesis-step-${state.step + 1}.svg" width="152" height="112" alt=""><h2>${title}</h2><p>${text}</p></div><div class="formula-card"><h2>${exTitle}</h2><p>${ex}</p></div>`;
  document.title = `${STEPS[state.step]} | Thesis Trail | ENGL C1003 Writing Labs`;
  bind();
  if (move) { scrollTo(0, 0); $('step-title').focus({preventScroll: true}); $('step-title').scrollIntoView({block: 'center'}); }
}
function goTo(i) {
  state.step = i;
  if (i === 4) { const made = build(); if (!state.thesis.trim() || state.thesis === state.built) state.thesis = made; state.built = made; }
  save(); render(true);
}
function fail([message, id]) { const el = $(id); $('problem').textContent = message; if (el) { el.setAttribute('aria-invalid', 'true'); el.focus(); } }
function bind() {
  const on = (id, type, fn) => $(id)?.addEventListener(type, fn), all = (s, fn) => document.querySelectorAll(s).forEach(fn);
  on('next', 'click', () => { const p = problem(state.step); p ? fail(p) : goTo(state.step + 1); });
  on('back', 'click', () => goTo(state.step - 1));
  all('[data-step]', b => b.addEventListener('click', () => goTo(Number(b.dataset.step))));
  $('step').oninput = e => { e.target.removeAttribute('aria-invalid'); if ($('problem')) $('problem').textContent = ''; };
  all('[name=novel]', r => r.addEventListener('change', () => {
    if (state.novel !== r.value) { state = drafts[r.value] || {...blank(), novel: r.value}; state.step = 0; }
    save(); $('facts').innerHTML = facts();
  }));
  all('[name=question]', r => r.addEventListener('change', () => { state.question = r.value === 'own' ? 'own' : Number(r.value); $('own').hidden = r.value !== 'own'; save(); }));
  on('own-question', 'input', e => { state.ownQuestion = e.target.value; save(); });
  on('claim', 'input', e => { state.claim = e.target.value; save(); });
  on('claim', 'change', e => { $('nudge').textContent = nudge(e.target.value); });
  all('.el-toggle', c => c.addEventListener('change', () => {
    if (c.checked && state.elements.length === 3) { c.checked = false; $('problem').textContent = 'Three is the limit. Uncheck one first, then go deep on the ones you keep.'; return; }
    state.elements = KINDS.filter(k => $('el-' + k).checked); $('more-' + c.value).hidden = !c.checked; $('el-count').textContent = count(); save();
  }));
  all('[data-name]', i => i.addEventListener('input', () => { state.names[i.dataset.name] = i.value; save(); }));
  all('[data-job]', i => i.addEventListener('input', () => { state.jobs[i.dataset.job] = i.value; save(); }));
  on('thesis', 'input', e => { state.thesis = e.target.value; save(); });
  on('rebuild', 'click', e => {
    if (state.thesis !== state.built && e.target.dataset.sure !== '1') { e.target.dataset.sure = '1'; e.target.textContent = 'Click again to replace my edits'; return; }
    state.thesis = state.built = build(); save(); render(); $('thesis').focus(); say('Thesis rebuilt from your answers.');
  });
  on('copy-thesis', 'click', e => copy(state.thesis, e.target));
  on('copy-plan', 'click', e => copy(plan(), e.target));
  all('[data-check]', c => c.addEventListener('change', () => { state.checks = [...document.querySelectorAll('[data-check]:checked')].map(x => Number(x.dataset.check)); $('check-count').textContent = checkText(); save(); }));
  on('restart', 'click', e => {
    if (e.target.dataset.sure !== '1') { e.target.dataset.sure = '1'; e.target.textContent = 'Click again to erase this plan'; return; }
    delete drafts[state.novel]; state = blank(); save(); render(true);
  });
}
function plan() {
  const n = novel();
  return [`Literary Analysis plan: ${n.title} by ${n.author} (${n.year})`, `Question: ${question().q}`, `Position: The novel suggests that ${claimText()}.`, `Working thesis: ${state.thesis}`,
    'Elements:', ...state.elements.map(k => `- ${ELEMENTS[k].name}: ${state.names[k]}${state.jobs[k]?.trim() ? `. Notes: ${state.jobs[k].trim()}` : ''}`),
    'Topic sentences to finish:', ...state.elements.map(k => `- ${n.last} uses ${lower(trimEnd(state.names[k]))} to show that ...`),
    'Evidence (quotation and location):', '- ', '- ', '- ', 'Outside source and what it adds:', `Citing this novel: ${n.cite}`].join('\n');
}
async function copy(text, button) {
  const label = button.dataset.label ??= button.textContent; let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch {
    const t = document.createElement('textarea'); t.value = text; document.body.append(t); t.select(); try { ok = document.execCommand('copy'); } catch {} t.remove(); button.focus();
  }
  button.textContent = ok ? 'Copied!' : 'Select the text to copy it'; say(ok ? 'Copied.' : 'Copying is blocked. Select the text and copy it.');
  setTimeout(() => { button.textContent = label; }, 2500);
}
document.querySelector('.hub-skip').addEventListener('click', e => { e.preventDefault(); $('thesis-main').focus(); });
try {
  const saved = JSON.parse(localStorage.getItem(KEY)), now = saved?.current;
  for (const n of NOVELS) if (saved?.drafts?.[n.id]) drafts[n.id] = clean({...saved.drafts[n.id], novel: n.id});
  state = drafts[now] || blank();
} catch { state = blank(); }
if (state.step === 4 && !state.thesis.trim()) state.thesis = state.built = build();
render(false);
