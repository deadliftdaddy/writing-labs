'use strict';
/* Close Reading Workshops, ENGL C1003. One engine for every story; each story folder has its own story.js (const STORY).
   The page never writes an interpretation for the student. Answers stay in this browser until the student copies
   the finished response into Canvas. */
const ROOT = '../../../', ART = ROOT + 'coach/stations/', KEY = 'engl-c1003-close-reading-' + STORY.slug + '-v1';
const STEPS = ['Warm-Up', 'Retell', 'Observe', 'Context', 'Pattern', 'Claim', 'Spotter', 'Submit'];
const LAST = STEPS.length - 1, NEED_OBS = 4, NEED_CTX = 2, NEED_PAT = 3;
const KINDS = ['Word choice', 'Image or comparison', 'Repetition', 'Contrast', 'Shift', 'Surprise', 'Narrator’s voice', 'Something else'];
const SPOT = [
  ['What still confuses you?', 'Name one word, line, or idea in the passage that you can’t explain yet. Being honest here counts as a good answer.'],
  ['What did your claim leave out?', 'Find a detail in the passage that doesn’t fit your claim, or that you never mentioned.'],
  ['How would a careful reader push back?', 'Write the strongest objection you can think of. Then answer it, or tell me how you’d adjust your claim.']
];
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const words = s => (s.match(/[\p{L}\p{N}][\p{L}\p{N}’'-]*/gu) || []).length;
const sentences = s => (s.replace(/\.(?:\s?\.){2,3}/g, '…').replace(/\b([A-Z])\.(?=\s?[A-Z])/g, '$1').replace(/\bpars?\.\s*\d/g, 'par').replace(/\b(Mr|Mrs|Ms|Dr|St)\./g, '$1').match(/[.!?]+["”’)]*(?=\s|$)/g) || []).length;
const plural = (n, w) => n + ' ' + w + (n === 1 ? '' : 's');
const text = v => typeof v === 'string' ? v : '';
const blank = () => ({step: 0, max: 0, retell: '', obs: [], nextId: 1, ctx: {}, pat: {}, common: '', thesis: '', para: '', spot: ['', '', '']});
let S = blank(), stored = true, pending = null;

/* ---------- saving ---------- */
function load() {
  try {
    const o = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!o || typeof o !== 'object') return;
    const b = blank();
    for (const k of ['retell', 'common', 'thesis', 'para']) b[k] = text(o[k]);
    b.obs = (Array.isArray(o.obs) ? o.obs : []).filter(x => x && Number.isInteger(x.id)).map(x => ({id: x.id, q: text(x.q), kind: KINDS.includes(x.kind) ? x.kind : '', note: text(x.note), p: Number.isInteger(x.p) ? x.p : 0}));
    b.nextId = Math.max(0, ...b.obs.map(x => x.id)) + 1;
    for (const c of STORY.contexts) if (typeof o.ctx?.[c.id] === 'string') b.ctx[c.id] = o.ctx[c.id];
    for (const x of b.obs) if (typeof o.pat?.[x.id] === 'string') b.pat[x.id] = o.pat[x.id];
    b.spot = SPOT.map((_, i) => text(o.spot?.[i]));
    const n = v => Number.isInteger(v) ? Math.min(LAST, Math.max(0, v)) : 0;
    b.max = n(o.max); b.step = Math.min(n(o.step), b.max);
    S = b;
  } catch { /* start fresh */ }
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); stored = true; } catch { stored = false; } }
function say(t) { $('announcer').textContent = ''; setTimeout(() => { $('announcer').textContent = t; }, 40); }

/* ---------- matching a student's quotation to the passage ---------- */
const flat = s => s.normalize('NFKC').replace(/\s*\/\s*/g, ' ').replace(/[‘’ʼ]/g, "'").replace(/[“”"]/g, '').replace(/(^|[^\p{L}\p{N}])'|'(?![\p{L}\p{N}])/gu, '$1').replace(/\s*[—–]\s*|\s*--\s*/g, ' - ').replace(/\s+/g, ' ').trim().toLowerCase();
const trimEnds = s => s.replace(/^[\s.,;:!?'"-]+|[\s.,;:!?'"-]+$/g, '');
const bare = s => flat(s).replace(/[^\p{L}\p{N}]/gu, '');                     // “The Birthmark” is the same title as “The Birth-Mark”
const DOTS = /\[[^\]]*\]|…|\.\s?\.\s?\.(?:\s?\.)?/;
const letter = s => s.replace(/\[(\p{L})\](?=\p{L})/gu, '$1');   // “[S]he” is a fair way to quote “she”
function findPars(q) {                       // returns the number of every paragraph that has these words; an ellipsis may skip some
  q = letter(q);
  const whole = findWords(q);
  if (whole.length || !DOTS.test(q)) return whole;
  const bits = q.split(DOTS).filter(x => words(x)).map(findWords);
  return bits.length ? bits.reduce((a, b) => a.filter(n => b.includes(n))) : [];
}
function findWords(q) {
  const t = trimEnds(flat(q));
  const out = [];
  if (!t) return out;
  const edge = c => !c || !/[\p{L}\p{N}]/u.test(c);
  for (const p of STORY.passage) {
    const f = flat(p.text);
    for (let i = f.indexOf(t); i >= 0; i = f.indexOf(t, i + 1)) if (edge(f[i - 1]) && edge(f[i + t.length])) { out.push(p.n); break; }
  }
  return out;
}
const findPar = q => findPars(q)[0] || 0;
const obsPar = o => { const all = findPars(o.q); return all.includes(o.p) ? o.p : all[0] || 0; };   // repeated lines keep the paragraph the student picked
function readQuotes(s) {                     // every quotation in the student's paragraph, with what we know about it
  const out = [], re = /[“"]([^“”"]+)[”"]([^“”"]*)/g;
  const inner = STORY.title.match(/^(.*)‘(.+)’$/);                                // a title that has quotation marks inside it
  if (inner) s = s.replace(new RegExp('(' + inner[1] + ')[“"](' + inner[2] + '[,.]?)[”"]', 'gi'), '$1‘$2’');
  const quiet = t => t.replace(/\b(Mr|Mrs|Ms|Dr|St|[A-Z])\./g, '$1 ');          // periods that don’t end a sentence
  for (const m of s.matchAll(re)) {
    const q = m[1].trim();
    if (bare(q) === bare(STORY.title)) continue;
    const plain = letter(q), parts = findWords(plain).length ? [plain] : plain.split(DOTS).filter(x => words(x));
    const found = parts.map(findWords), pars = found.map(a => a[0] || 0), c = /[.!?]$/.test(q) && /^\s+\p{Lu}/u.test(m[2]) ? undefined : [...quiet(m[2]).split(/[.!?]\s+(?=\p{Lu})|\n/u)[0].matchAll(/\(([^)]*)\)/g)].find(x => /\d|\bpars?\b/.test(x[1]) || x[1].includes(STORY.last));
    const nums = c ? [...c[1].matchAll(/\d+/g)].map(x => +x[0]) : [];
    const range = c && /\d+\s*[-–]\s*\d+/.test(c[1]);
    out.push({q, ok: pars.length > 0 && pars.every(Boolean), par: pars[0] || 0, cited: !!c, form: !!c && /\bpars?\.\s*\d/.test(c[1]), fits: !nums.length || range || !!found[0]?.some(n => nums.includes(n)), nums, range, found, from: m.index, to: m.index + m[1].length + 2});
  }
  for (let i = out.length - 2; i >= 0; i--) {   // “one” and “two” (Author, par. 2): one citation can cover both
    const a = out[i], b = out[i + 1];
    if (a.cited || !b.cited || /[.?!]/.test(quiet(s.slice(a.to, b.from))) || !a.found[0]?.some(n => b.range || b.nums.includes(n))) continue;
    Object.assign(a, {cited: true, form: b.form, fits: true, nums: b.nums, range: b.range});
  }
  return out;
}

/* ---------- what each step still needs: [message, control id] or null ---------- */
function problem(i) {
  if (i === 1 && words(S.retell) < 20) return ['Tell me a little more about what happens. Two or three full sentences will do it.', 'retell'];
  if (i === 2) {
    for (const o of S.obs) {
      if (!o.q.trim()) return ['Add the words you noticed, or remove the empty observation.', 'q-' + o.id];
      if (!findPar(o.q)) return ['I can’t find those exact words in the passage. Check the spelling, or highlight them instead.', 'q-' + o.id];
      if (!o.kind) return ['Choose what kind of detail this is.', 'k-' + o.id];
      if (words(o.note) < 3) return ['Say what you notice about these words in one short sentence.', 'n-' + o.id];
    }
    if (S.obs.length < NEED_OBS) return [`You need ${plural(NEED_OBS - S.obs.length, 'more observation')}.`, 'add'];
  }
  if (i === 3) {
    const on = STORY.contexts.filter(c => c.id in S.ctx);
    const short = on.find(c => words(S.ctx[c.id]) < 8);
    if (short) return ['Say a little more here. Name a line and explain how this fact changes it, in one or two sentences.', 'c-' + short.id];
    if (on.length < NEED_CTX) return [`Choose ${on.length ? 'one more fact' : 'two facts'} and connect ${on.length ? 'it' : 'them'} to the passage.`, 'cx-' + STORY.contexts.find(c => !(c.id in S.ctx)).id];
  }
  if (i === 4) {
    const on = S.obs.filter(o => o.id in S.pat), short = on.find(o => words(S.pat[o.id]) < 5);
    if (short) return ['Say a little more here. What does the detail suggest, or what does it make readers feel?', 'p-' + short.id];
    if (on.length < NEED_PAT) return [`Choose ${plural(NEED_PAT - on.length, 'more observation')} to work with.`, 'px-' + (S.obs.find(o => !(o.id in S.pat))?.id ?? '')];
    if (words(S.common) < 8) return ['Describe the pattern. What do your details have in common, or how do they pull against each other?', 'common'];
  }
  if (i === 5) {
    if (words(S.thesis) < 5) return ['Say a little more in your claim. What does the passage suggest?', 'thesis'];
    if (words(S.para) < 60) return ['Your paragraph needs more support. Aim for at least five sentences, with quotations and your explanation of them.', 'para'];
  }
  if (i === 6) { const k = S.spot.findIndex(s => words(s) < 3); if (k >= 0) return ['Say a little more here. One sentence is enough.', 's-' + k]; }
  return null;
}
const firstGap = () => { for (let i = 0; i < LAST; i++) if (problem(i)) return i; return LAST; };

/* ---------- pieces ---------- */
const head = (art, title, line) => `<div class="head"><img src="${ART + art}.svg" alt="" width="132" height="98"><div><p>Step ${S.step + 1} of ${STEPS.length}</p><h1 id="title" tabindex="-1">${title}</h1></div></div><p>${line}</p>`;
const says = (t, art = 'bulk-says', k = 'The Bulk Says') => `<div class="says"><img src="${ROOT}coach/${art}.svg" alt="" width="60" height="71"><div><p class="k">${k}</p><p>${t}</p></div></div>`;
const foot = next => `<p class="problem" id="problem" role="alert"></p></div><div class="foot">${S.step ? '<button type="button" class="btn" data-go="back">Back</button>' : ''}${next ? `<button type="button" class="btn main" data-go="next">${next}</button>` : ''}</div>`;
const area = (id, val, cls = '') => `<textarea id="${id}" class="${cls}" ${`aria-describedby="${id}-h"`}>${esc(val)}</textarea>`;
const more = (label, html) => `<details class="more"><summary>${label}</summary>${html}</details>`;
const sorter = (key, title, intro) => { const d = STORY.sorts[key]; return `<section class="tool" data-sort="${key}"><h2>${title}</h2><p>${intro}</p><ol class="sort">${d.items.map((x, i) => `<li><label for="so-${key}-${i}">${x.t}</label><select id="so-${key}-${i}"><option value="">Choose one</option>${d.labels.map((l, n) => `<option value="${n}">${l}</option>`).join('')}</select><p class="fb" id="fb-${key}-${i}"></p></li>`).join('')}</ol><button type="button" class="btn" data-check="${key}">Check my answers</button><p class="count" id="res-${key}" role="status"></p></section>`; };
const video = () => { const c = CLIP, base = '../video/'; const time = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  return `<div class="bulk-clip"><video controls preload="none" playsinline width="1920" height="1080" poster="${base}${c.file}.jpg" aria-label="Bulk demonstrates: ${c.title}. ${c.seconds}-second captioned cartoon."><source src="${base}${c.file}.mp4" type="video/mp4"><track kind="captions" src="${base}${c.file}.vtt" srclang="en" label="English" default>Your browser can’t play this video. Read the transcript below instead.</video><p class="bulk-clip-label"><strong>Jump to a part:</strong></p><ol class="bulk-steps">${c.steps.map(s => `<li><button type="button" data-bulk-seek="${s.t}"><span>${time(s.t)}</span> ${s.title}</button></li>`).join('')}</ol><details class="bulk-transcript"><summary>Read the video transcript</summary><p><strong>Bulk says:</strong> ${c.says}</p><p><strong>On screen:</strong> ${c.shows}</p></details></div>`; };
const myNotes = () => `<dl class="notes">${S.obs.map(o => `<dt>${show(o.q)} (par. ${obsPar(o)})</dt><dd>${esc(o.note)}${S.pat[o.id] ? '<br><strong>Why it matters:</strong> ' + esc(S.pat[o.id]) : ''}</dd>`).join('')}${STORY.contexts.filter(c => S.ctx[c.id]).map(c => `<dt>Context: ${c.title}</dt><dd>${esc(S.ctx[c.id])}</dd>`).join('')}<dt>The pattern</dt><dd>${esc(S.common)}</dd></dl>`;
const trimQuote = s => s.trim().replace(/^["“”]+|["“”]+$/g, '').replace(/'/g, '’');
const show = s => { const t = s.trim().replace(/'/g, '’').replace(/(^|[\s(—])"/g, '$1“').replace(/"/g, '”'), whole = /^“[^“”]*”$/.test(t) ? t.slice(1, -1) : t; return '“' + esc(whole.replace(/“/g, '‘').replace(/”/g, '’')) + '”'; };   // dialogue gets single marks inside double ones

/* ---------- the eight steps ---------- */
const views = [
  () => `<div class="in">${head('thesis-step-2', 'Warm-Up', STORY.welcome)}
    <h2>The story</h2>${STORY.about}
    <h2>The author</h2>${STORY.author}
    <h2>How this workout runs</h2>
    <p>We’ll read one short passage several times. Each time, you’ll ask it a different question:</p>
    <ol><li><strong>Retell:</strong> What happens?</li><li><strong>Observe:</strong> What do you notice about the words?</li><li><strong>Context:</strong> What was going on outside the story?</li><li><strong>Pattern:</strong> Which details work together?</li><li><strong>Claim:</strong> What do they mean, and how can you prove it?</li><li><strong>Spotter:</strong> Where could your reading use some help?</li></ol>
    <p>At the end, the page gathers your answers into one response. You’ll copy it into Canvas, and that’s what I’ll grade.</p>
    ${says('You don’t have to lift it all in one trip. Your work saves in this browser, so you can rack the bar and come back. Just use the same browser on the same device.')}
    <p><strong>Use your own words.</strong> Please don’t use AI or Grammarly here. I’d rather read an honest, messy idea of yours than a polished one that isn’t. The <a href="../../faq/index.html">Course FAQ</a> explains the policy.</p>
    ${STORY.note ? `<p><strong>Before you read:</strong> ${STORY.note}</p>` : ''}
    ${foot(S.max ? 'Continue' : 'Start the workout')}`,

  () => `<div class="in">${head('quote-learn-5', 'Retell: What happens?', 'Read the passage once, all the way through. Then tell me what it says, in order, in your own words.')}
    ${says('Just the facts on this set. Who’s talking? What are they describing? Save the deep meaning for later. If a sentence makes you say “wait, what?”, slow down there. That’s where the work is.')}
    <label class="fld" for="retell">Retell the passage in no more than three sentences.</label><span class="hint" id="retell-h">${STORY.retellHint}</span>
    ${area('retell', S.retell)}<p class="count" id="retell-c"></p>${foot('Save and continue')}`,

  () => `<div class="in">${head('intro-practice-2', 'Observe: What do you notice?', `Read it again, and this time watch the words themselves. Collect at least <strong>${NEED_OBS} details</strong> that seem worth a second look.`)}
    <p><strong>To collect one,</strong> highlight a word or phrase in the passage and choose <strong>Add this detail</strong>. If highlighting doesn’t work for you, choose <strong>Type a detail instead</strong>.</p>
    ${more('Need somewhere to look?', `<ul>${STORY.look.map(x => `<li>${x}</li>`).join('')}</ul>`)}
    ${more('Quick practice: is it an observation yet? (ungraded)', sorter('observe', 'Retelling, observation, or interpretation?', `These are about ${STORY.sortsFrom}. An observation points to the words. It doesn’t say what they mean yet.`))}
    <h2>Your observations</h2><div id="obs">${S.obs.map(obsCard).join('') || '<p id="none">Nothing here yet. Your first detail will show up in this spot.</p>'}</div>
    <button type="button" class="btn" id="add">Type a detail instead</button><p class="count" id="obs-c"></p>
    ${says('Don’t worry about picking the “right” details. You’ll collect more than you need and use the best ones.' + (STORY.beyond ? ' ' + STORY.beyond : ''), 'bulk-tip', 'Credible Tip')}
    ${foot('Save and continue')}`,

  () => `<div class="in">${head('paragraph-reference-1', 'Context: What was going on?', 'A story comes from a real time and place. These facts are true outside the story. Your job is to decide which ones change how you read a line in the passage.')}
    <p>Choose <strong>two or more</strong> facts. For each one, point to a specific word or line and explain the connection.</p>
    ${STORY.contexts.map(c => { const on = c.id in S.ctx; return `<div class="box ${on ? 'on' : ''}"><label class="pick"><input type="checkbox" id="cx-${c.id}" data-ctx="${c.id}" ${on ? 'checked' : ''}><span><strong>${c.title}</strong><br>${c.fact}</span></label>${on ? `<label class="fld" for="c-${c.id}">Which line does this help you read, and how?</label><span class="hint" id="c-${c.id}-h">Write one or two sentences. You could start with: “Knowing this, I read the line about ____ differently because ____.”</span>${area('c-' + c.id, S.ctx[c.id])}` : ''}</div>`; }).join('')}
    ${says('Context is a spotter, not the lifter. It supports your reading, but the words on the page still do the heavy work.')}
    ${foot('Save and continue')}`,

  () => `<div class="in">${head('conclusion-trial-2', 'Pattern: Which details work together?', `One detail is a fact. Several details that point the same way are a <strong>pattern</strong>, and a pattern is something you can argue about. Choose at least <strong>${NEED_PAT}</strong> of your observations and explain why each one matters.`)}
    ${S.obs.map(o => { const on = o.id in S.pat; return `<div class="box ${on ? 'on' : ''}"><label class="pick"><input type="checkbox" id="px-${o.id}" data-pat="${o.id}" ${on ? 'checked' : ''}><span class="q"><b>${show(o.q)}</b> (par. ${obsPar(o)})<br>${esc(o.note)}</span></label>${on ? `<label class="fld" for="p-${o.id}">This detail matters because…</label><span class="hint" id="p-${o.id}-h">Write a sentence or two. What does it suggest? What does it make readers feel, or suspect, or miss?</span>${area('p-' + o.id, S.pat[o.id])}` : ''}</div>`; }).join('')}
    <h2>Connect them</h2><label class="fld" for="common">What do these details have in common, or how do they pull against each other?</label><span class="hint" id="common-h">Look for something that repeats, shifts, or contradicts itself. One or two sentences is plenty.</span>${area('common', S.common)}
    ${says('If one detail won’t connect to the others, leave it on the rack. Choosing is part of analysis.')}
    ${foot('Save and continue')}`,

  () => `<div class="in">${head('thesis-step-3', 'Claim: What does it mean?', 'You’ve got details and a pattern. Now put them to work. Write a claim about this passage, and then prove it in one paragraph.')}
    <h2>Watch: a claim worth lifting</h2><p>${STORY.clip}</p>${video()}
    ${more('Quick practice: test four claims (ungraded)', sorter('claim', 'Is it ready to argue?', `These are about ${STORY.sortsFrom} too.`))}
    ${more('Look back at my notes', myNotes())}
    ${more('See some sentence frames', `<p>Use a frame to get moving, and then change it until it sounds like you.</p><ul class="frames">${STORY.frames.map(x => `<li>${x}</li>`).join('')}</ul>`)}
    <h2>Your claim</h2><label class="fld" for="thesis">State your claim in one sentence.</label><span class="hint" id="thesis-h">Say what the passage suggests and what ${STORY.last} does to create that meaning.</span>${area('thesis', S.thesis)}
    <h2>Your paragraph</h2><label class="fld" for="para">Prove it in at least five sentences.</label><span class="hint" id="para-h">Quote the passage at least twice. Cite each quotation with its paragraph number, like this: (${STORY.last}, par. ${STORY.passage[0].n}). Spend more words explaining than quoting.${STORY.dialogue ? ' If you quote someone who’s speaking, put single quotation marks inside your double ones.' : ''}</span>${area('para', S.para, 'big')}
    <div id="para-c" aria-live="off"></div>
    ${foot('Save and continue')}`,

  () => `<div class="in">${head('paragraph-reference-5', 'Spotter: Where could it slip?', 'Nobody lifts heavy without a spotter. Read the passage one last time, with your claim in mind, and look for the weak spots in your own reading. Answer each question in one to three sentences.')}
    <div class="tool"><p><strong>Your claim:</strong> ${esc(S.thesis)}</p></div>
    ${SPOT.map(([q, h], i) => `<label class="fld" for="s-${i}">${q}</label><span class="hint" id="s-${i}-h">${h}</span>${area('s-' + i, S.spot[i])}`).join('')}
    ${says('Did you find a problem? Good! That’s what this step is for. Go back and change your claim or your paragraph. A revised reading is a stronger one.')}
    <p><button type="button" class="btn" data-jump="5">Go back and revise my claim</button></p>
    ${foot('Finish')}`,

  () => { const g = firstGap(); if (g < LAST) return `<div class="in">${head('conclusion-reference-6', 'Almost there', `The <strong>${STEPS[g]}</strong> step still needs something: ${problem(g)[0]}`)}<p><button type="button" class="btn main" data-jump="${g}">Go to ${STEPS[g]}</button></p>${foot('')}`;
    return `<div class="in"><div class="finish noprint"><img src="${ROOT}coach/achievement-victory.svg" alt="" width="150" height="129"><div><h1 id="title" tabindex="-1">That’s a full workout!</h1><p>You finished every step. One thing left: turn it in on Canvas, or I won’t see it.</p></div></div>
    <div class="noprint"><h2>Turn it in</h2><ol><li>Choose <strong>Copy my response</strong>.</li><li>Open the <strong>Close Reading Workshop: “${STORY.title}”</strong> assignment in Canvas and start your submission.</li><li>Paste your response into the text box, check that it’s all there, and submit.</li></ol>
    <div class="row"><button type="button" class="btn main" id="copy">Copy my response</button><button type="button" class="btn" id="print">Print or save as a PDF</button></div><p class="count" id="copied" role="status"></p>
    <p>If you’d rather upload a file, save the PDF and submit that instead.</p></div>
    <h2 class="noprint">Your response</h2><div class="paper" id="paper" tabindex="0" role="region" aria-label="Your finished response">${response()}</div>
    <div class="noprint"><p class="count">See something to fix? Choose any step at the top of the page. Your response updates when you come back.</p>
    ${more('How I’ll grade it (50 points)', `<table class="rub"><caption class="sr">Close Reading Workshop rubric, 50 points</caption><thead><tr><th scope="col">Step</th><th scope="col">What I’m looking for</th><th scope="col">Points</th></tr></thead><tbody>${RUBRIC.map(r => `<tr><th scope="row">${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table>`)}
    <h2>Take it further</h2>${STORY.further}
    ${more('Start this workshop over', '<p>This erases every answer saved in this browser. Copy your response first if you want to keep it.</p><button type="button" class="btn" id="reset">Erase my answers and start over</button>')}</div>
    ${foot('')}`; }
];
const RUBRIC = [
  ['Retell', 'An accurate, in-order account of the passage in your own words', 5],
  ['Observe', 'Four or more specific details, quoted exactly', 10],
  ['Context', 'Two facts connected to specific lines', 5],
  ['Pattern', 'Three details explained and then connected', 10],
  ['Claim', 'A claim someone could dispute, proven in a paragraph of at least five sentences, with two or more cited quotations and your explanation', 15],
  ['Spotter', 'Honest, specific answers to all three questions', 5]
];
const whichPar = o => { const all = findPars(o.q); return all.length < 2 ? '' : `<label class="fld" for="v-${o.id}">These words appear more than once. Which paragraph do you mean?</label><select id="v-${o.id}" data-obs="p">${all.map(n => `<option value="${n}" ${n === obsPar(o) ? 'selected' : ''}>Paragraph ${n}</option>`).join('')}</select>`; };
function obsCard(o) {
  const p = obsPar(o);
  return `<div class="box" id="o-${o.id}"><label class="fld" style="margin-top:0" for="q-${o.id}">Words from the passage</label><input type="text" id="q-${o.id}" data-obs="q" value="${esc(o.q)}" aria-describedby="w-${o.id}"><p class="count" id="w-${o.id}">${o.q.trim() ? where(p) : 'Type the words exactly as they appear.'}</p><div id="r-${o.id}">${whichPar(o)}</div>
  <label class="fld" for="k-${o.id}">What kind of detail is it?</label><select id="k-${o.id}" data-obs="kind"><option value="">Choose one</option>${KINDS.map(k => `<option ${k === o.kind ? 'selected' : ''}>${k}</option>`).join('')}</select>
  <label class="fld" for="n-${o.id}">What do you notice about it? One short sentence is enough.</label><textarea id="n-${o.id}" data-obs="note" style="min-height:76px">${esc(o.note)}</textarea>
  <p style="margin:10px 0 0"><button type="button" class="btn small" data-drop="${o.id}" aria-label="Remove this detail${o.q ? ': ' + esc(o.q) : ''}">Remove</button></p></div>`;
}
const where = p => p ? `Found in paragraph ${p}.` : 'I can’t find those exact words in the passage yet.';
const paras = s => s.trim().split(/\n+/).map(x => `<p>${esc(x.trim())}</p>`).join('');
function response() {
  const list = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const one = s => esc(s.trim()).replace(/\s*\n+\s*/g, '<br>');
  return `<h2>Close Reading Workshop: “${STORY.title}”</h2><p>Passage: ${STORY.author_name}, “${STORY.title},” paragraphs ${STORY.passage[0].n} to ${STORY.passage.at(-1).n}</p>
  <h3>Retell</h3>${paras(S.retell)}
  <h3>Observe</h3>${list(S.obs.map(o => `${show(o.q)} (${STORY.last}, par. ${obsPar(o)}). <strong>${esc(o.kind)}:</strong> ${one(o.note)}`))}
  <h3>Context</h3>${list(STORY.contexts.filter(c => c.id in S.ctx).map(c => `<strong>${c.title}:</strong> ${one(S.ctx[c.id])}`))}
  <h3>Pattern</h3>${list(S.obs.filter(o => o.id in S.pat).map(o => `<strong>${show(o.q)}</strong> matters because: ${one(S.pat[o.id])}`))}<p><strong>How they connect:</strong> ${one(S.common)}</p>
  <h3>Claim</h3><p><strong>${one(S.thesis)}</strong></p>${paras(S.para)}
  <h3>Spotter</h3>${SPOT.map(([q], i) => `<p><strong>${q}</strong><br>${one(S.spot[i])}</p>`).join('')}`;
}

/* ---------- drawing ---------- */
function drawPassage() {
  $('pars').innerHTML = STORY.passage.map(p => {
    const marks = [];
    const low = p.text.replace(/\n/g, ' ').toLowerCase();
    for (const o of S.obs) { const q = trimQuote(o.q).replace(/[.,;:!?]+$/, '').replace(/\s*\/\s*/g, ' ').toLowerCase(); if (!q || obsPar(o) !== p.n) continue; const i = low.indexOf(q); if (i >= 0) marks.push([i, i + q.length]); }
    marks.sort((a, b) => a[0] - b[0]);
    let out = '', at = 0;
    const bit = (a, b) => { let h = '', k = a; for (const [x, y] of p.em || []) { const s = Math.max(x, k), e = Math.min(y, b); if (s >= e) continue; h += esc(p.text.slice(k, s)) + '<em>' + esc(p.text.slice(s, e)) + '</em>'; k = e; } return h + esc(p.text.slice(k, b)); };
    for (const [a, b] of marks) { if (b <= at) continue; const s = Math.max(a, at); out += bit(at, s) + '<mark>' + bit(s, b) + '</mark>'; at = b; }
    return `<p class="par"><span class="n"><span class="sr">Paragraph </span>${p.n}</span><span class="txt" data-n="${p.n}">${out + bit(at, p.text.length)}</span></p>`;
  }).join('');
}
function drawSteps() {
  $('steps').innerHTML = STEPS.map((n, i) => {
    const now = i === S.step, done = !now && i < S.max && i !== LAST && !problem(i), open = i <= S.max;
    const dot = `<span class="dot" aria-hidden="true">${done ? '✓' : i + 1}</span><span class="name">${n}</span>`;
    return `<li class="${now ? 'now' : done ? 'done' : ''}">${open ? `<button type="button" data-jump="${i}" ${now ? 'aria-current="step"' : ''}>${dot}${done ? '<span class="sr">, done</span>' : ''}</button>` : `<span class="off">${dot}<span class="sr">, opens after the steps before it</span></span>`}</li>`;
  }).join('');
}
function draw(focus = true) {
  $('work').innerHTML = views[S.step]();
  $('grid').classList.toggle('solo', S.step === 0 || S.step === LAST);
  $('grid').classList.toggle('picking', S.step === 2);
  hidePick(); drawPassage(); drawSteps(); counts();
  if (!stored) $('store').hidden = false;
  document.title = `${STEPS[S.step]} | Close Reading: ${STORY.title} | ENGL C1003`;
  if (focus) { ($('title') || $('work')).focus({preventScroll: true}); $('grid').scrollIntoView({block: 'start'}); if (S.step === 0 || S.step === LAST) scrollTo(0, 0); }
}
function counts() {
  if ($('retell-c')) { const n = sentences(S.retell); $('retell-c').textContent = plural(words(S.retell), 'word') + (n > 3 ? `. You’re at ${n} sentences, so see what you can trim to get to three.` : ''); }
  if ($('obs-c')) $('obs-c').textContent = `You have ${S.obs.length} of ${NEED_OBS} details${S.obs.length >= NEED_OBS ? '. Add more if you like.' : '.'}`;
  if ($('para-c')) {
    if (!S.para.trim()) { $('para-c').innerHTML = ''; return; }
    const q = readQuotes(S.para), n = sentences(S.para), L = [];
    L.push([n >= 5, n >= 5 ? `${n} sentences.` : `${plural(n, 'sentence')} so far. Aim for at least five.`]);
    L.push([q.length >= 2, q.length >= 2 ? `${q.length} quotations.` : `${plural(q.length, 'quotation')} so far. Aim for at least two, inside quotation marks.`]);
    for (const x of q) {
      const t = esc(x.q.length > 46 ? x.q.slice(0, 44).trim() + '…' : x.q);
      if (!x.ok) L.push([false, `“${t}” doesn’t match the passage. Check the wording. If you quoted another part of the story, check it against the full text.`]);
      else if (!x.cited) L.push([false, `“${t}” needs a citation after it: (${STORY.last}, par. ${x.par}).`]);
      else if (!x.form) L.push([false, `The citation for “${t}” should look like this: (${STORY.last}, par. ${x.par}).`]);
      else if (!x.fits) L.push([false, `“${t}” is in paragraph ${x.par}. Check your citation.`]);
      else L.push([true, `“${t}” matches the passage and has a citation.`]);
    }
    $('para-c').innerHTML = `<h3 style="margin-top:14px">Form check</h3><p class="count">This checks your form, not your ideas. You can continue either way.</p><ul class="checks">${L.map(([ok, t]) => `<li class="${ok ? 'good' : ''}"><span class="${ok ? 'ok' : 'no'}">${ok ? 'Good: ' : 'Look again: '}</span>${t}</li>`).join('')}</ul>`;
  }
}
function go(i) { S.step = i; if (narrow.matches) $('passage').open = i === 1 || i === 2; S.max = Math.max(S.max, i); save(); draw(); }

/* ---------- picking words out of the passage ---------- */
function hidePick() { pending = null; $('pickbar').hidden = true; }
function readSelection() {
  if (S.step !== 2) return;
  const sel = getSelection();
  if (!sel.rangeCount || sel.isCollapsed) return hidePick();
  const r = sel.getRangeAt(0), hits = [];
  if (!r.intersectsNode($('pars'))) return hidePick();
  for (const el of document.querySelectorAll('#pars .txt')) {
    if (!r.intersectsNode(el)) continue;
    const full = el.textContent, c = document.createRange(); c.selectNodeContents(el);
    const at = (node, off) => { const k = document.createRange(); k.selectNodeContents(el); k.setEnd(node, off); return k.toString().length; };
    let a = r.compareBoundaryPoints(Range.START_TO_START, c) > 0 ? at(r.startContainer, r.startOffset) : 0;
    let b = r.compareBoundaryPoints(Range.END_TO_END, c) < 0 ? at(r.endContainer, r.endOffset) : full.length;
    const w = ch => ch && /[\p{L}\p{N}’'-]/u.test(ch);
    while (a < b && !w(full[a])) a++; while (b > a && !w(full[b - 1])) b--;
    if (b <= a) continue;
    while (w(full[a - 1])) a--; while (w(full[b])) b++;
    const has = (c, x, y) => full.slice(x, y).split(c).length - 1;
    if (full[a - 1] === '“' && has('”', a, b) > has('“', a, b)) a--;      // keep dialogue marks in pairs
    if (/^[.,!?]?”/.test(full.slice(b)) && has('“', a, b) > has('”', a, b)) b = full.indexOf('”', b) + 1;
    hits.push({q: full.slice(a, b).replace(/\n/g, ' / '), p: +el.dataset.n});   // a slash marks a line break in verse
  }
  if (!hits.length) return hidePick();
  pending = hits.length === 1 && words(hits[0].q) <= 30 ? hits[0] : null;
  $('pickbar').hidden = false;
  $('pickmsg').textContent = pending ? `“${pending.q}”` : hits.length > 1 ? 'Stay inside one paragraph.' : 'That’s a long one. Pick the words that matter most, 30 or fewer.';
  $('pickadd').hidden = !pending;
}
function addObs(q, p = 0) {
  const o = {id: S.nextId++, q, kind: '', note: '', p};
  S.obs.push(o); save();
  if ($('none')) $('none').remove();
  $('obs').insertAdjacentHTML('beforeend', obsCard(o));
  getSelection().removeAllRanges(); hidePick(); drawPassage(); counts();
  if (matchMedia('(max-width:900px)').matches) $('passage').open = false;
  const t = $((q ? 'k-' : 'q-') + o.id); t.focus({preventScroll: true}); $('o-' + o.id).scrollIntoView({block: 'center'});
  if (q) say('Detail added. Now choose what kind of detail it is.');
}

/* ---------- events ---------- */
let timer;
document.addEventListener('selectionchange', () => { clearTimeout(timer); timer = setTimeout(readSelection, 180); });
document.addEventListener('input', e => {
  const id = e.target.id, v = e.target.value, n = id.slice(2);
  if (['retell', 'common', 'thesis', 'para'].includes(id)) S[id] = v;
  else if (e.target.dataset.obs) { const o = S.obs.find(x => x.id === +n); o[e.target.dataset.obs] = id[0] === 'v' ? +v : v; if (id[0] === 'v') { $('w-' + n).textContent = where(obsPar(o)); drawPassage(); } if (id[0] === 'q') { $('r-' + n).innerHTML = whichPar(o); $('w-' + n).textContent = v.trim() ? where(obsPar(o)) : 'Type the words exactly as they appear.'; drawPassage(); } }
  else if (id.startsWith('c-')) S.ctx[n] = v;
  else if (id.startsWith('p-')) S.pat[n] = v;
  else if (id.startsWith('s-')) S.spot[+n] = v;
  else return;
  save(); if ($('problem')) $('problem').textContent = ''; if (!stored) $('store').hidden = false; counts();
});
const shelf = {};                            // keeps text if a student unchecks a box by accident
document.addEventListener('change', e => {
  const {ctx, pat} = e.target.dataset, key = ctx ?? pat;
  if (key === undefined) return;
  const box = ctx ? S.ctx : S.pat, name = (ctx ? 'c-' : 'p-') + key;
  if (e.target.checked) box[key] = shelf[name] || ''; else { shelf[name] = box[key]; delete box[key]; }
  save(); const y = scrollY; draw(false); scrollTo(0, y);
  $(e.target.checked ? name : e.target.id)?.focus({preventScroll: true});
});
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.jump) return go(+b.dataset.jump);
  if (b.dataset.go === 'back') return go(S.step - 1);
  if (b.dataset.go === 'next') {
    const p = problem(S.step);
    if (p) { $('problem').textContent = p[0]; const c = $(p[1]); if (c) { c.focus({preventScroll: true}); c.scrollIntoView({block: 'center'}); c.setAttribute('aria-invalid', 'true'); c.addEventListener('input', () => c.removeAttribute('aria-invalid'), {once: true}); say(p[0]); } return; }
    return go(S.step + 1);
  }
  if (b.id === 'pickadd' && pending) return addObs(pending.q, pending.p);
  if (b.id === 'add') return addObs('');
  if (b.dataset.drop) { const id = +b.dataset.drop; S.obs = S.obs.filter(o => o.id !== id); delete S.pat[id]; save(); $('o-' + id).remove(); drawPassage(); counts(); $('add').focus(); say('Detail removed.'); return; }
  if (b.dataset.check) return check(b.dataset.check);
  if (b.id === 'copy') return copy();
  if (b.id === 'print') return print();
  if (b.id === 'reset') { try { localStorage.removeItem(KEY); } catch {} S = blank(); return draw(); }
});
function check(key) {
  const d = STORY.sorts[key]; let right = 0, left = 0;
  d.items.forEach((x, i) => { const v = $(`so-${key}-${i}`).value, f = $(`fb-${key}-${i}`); if (v === '') { left++; f.textContent = ''; return; } const ok = +v === x.a; if (ok) right++; f.innerHTML = `<span class="${ok ? 'ok' : 'no'}">${ok ? 'Yes.' : 'Try again.'}</span> ${ok ? x.why : x.hint}`; });
  $('res-' + key).textContent = `${right} of ${d.items.length} correct${left ? `, ${left} not answered yet` : ''}.`;
}
async function copy() {
  const el = $('paper'), html = `<div>${response()}</div>`, plain = el.innerText;
  let ok = false;
  try { await navigator.clipboard.write([new ClipboardItem({'text/html': new Blob([html], {type: 'text/html'}), 'text/plain': new Blob([plain], {type: 'text/plain'})})]); ok = true; } catch {}
  if (!ok) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s.removeAllRanges(); s.addRange(r); try { ok = document.execCommand('copy'); } catch {} if (ok) s.removeAllRanges(); }
  $('copied').textContent = ok ? 'Copied! Now paste it into your Canvas assignment.' : 'Your browser blocked the copy. Your response is selected, so press Ctrl+C (or Command+C on a Mac).';
}
const narrow = matchMedia('(max-width:900px)');
$('passage').addEventListener('click', e => { if (e.target.closest('summary') === $('passage').firstElementChild && !narrow.matches) e.preventDefault(); });
narrow.addEventListener('change', () => { if (!narrow.matches) $('passage').open = true; });
$('gloss').innerHTML = STORY.glossary.map(([w, d]) => `<dt>${w}</dt><dd>${d}</dd>`).join(''); $('src').innerHTML = STORY.source;
if (narrow.matches) $('passage').open = false;
load(); save(); draw(false);
