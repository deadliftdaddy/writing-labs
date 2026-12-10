const $=id=>document.getElementById(id);
const chapterStart=chapters.map((_,i)=>frames.findIndex(f=>f.chapterIndex===i));
const parameters=new URLSearchParams(location.search||location.hash.slice(1));
const requestedCase=Number(parameters.get('case'));
const embedded=parameters.get('embed')==='1';
const validCase=Number.isInteger(requestedCase)&&requestedCase>=1&&requestedCase<=9;
const embedCase=validCase?requestedCase-1:0;
const firstFrame=embedded?chapterStart[embedCase]:0;
const lastFrame=embedded?(chapterStart[embedCase+1]??frames.length)-1:frames.length-1;
const totalSeconds=frames.slice(firstFrame,lastFrame+1).reduce((s,f)=>s+f.duration,0);
if(embedded){document.body.classList.add('embedded');$('play').textContent='Play animation';document.querySelector('.transcript summary').textContent='Text version of this case';document.querySelector('.guide').textContent='Use Play or Next step to follow this case. Pause or replay whenever you need. The text version below contains the same examples and explanations.'}

let index=validCase?chapterStart[requestedCase-1]:firstFrame,playing=false,elapsed=0,last=0,stopAt=null,finished=false;
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
$('motion').checked=reduced.matches;
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
$('chapter').innerHTML=chapters.map((c,i)=>`<option value="${i}">${i+1}. ${esc(c.short)}</option>`).join('');
$('seek').min=firstFrame;$('seek').max=lastFrame;
$('transcript').innerHTML=chapters.map((c,i)=>embedded&&i!==embedCase?'':`<article><h3>${i+1}. ${esc(c.title)}</h3>${c.frames.map(f=>`<section><h4>${esc(f.label)}</h4><p>${esc(f.caption)}</p><div class="text-example">${f.html}</div></section>`).join('')}</article>`).join('');
const clock=s=>`${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
function time(){const before=frames.slice(firstFrame,index).reduce((s,f)=>s+f.duration,0);$('time').textContent=`${clock(before+elapsed)} / ${clock(totalSeconds)}`}
function pause(){playing=false;last=0;$('play').textContent=finished?'Play again':embedded?'Play animation':'Play walkthrough';$('play').setAttribute('aria-label',finished?'Play animation again':embedded?'Play animation':'Play walkthrough');$('status').setAttribute('aria-live','polite')}
function start(){if(finished){index=firstFrame;elapsed=0;finished=false;show(false)}playing=true;last=0;$('play').textContent='Pause';$('play').setAttribute('aria-label',embedded?'Pause animation':'Pause walkthrough');$('status').setAttribute('aria-live','off');$('play').scrollIntoView({block:'start',behavior:'auto'})}
function show(manual=false){const f=frames[index],c=chapters[f.chapterIndex];$('chapter').value=f.chapterIndex;$('chapter-label').textContent=`CASE ${f.chapterIndex+1} OF 9 · ${c.title}`;$('step-title').textContent=f.label;$('caption').textContent=f.caption;$('count').textContent=`Step ${f.localIndex+1} of ${c.frames.length}`;$('stage').classList.remove('animate');$('stage').innerHTML=f.html;void $('stage').offsetWidth;$('stage').classList.add('animate');$('previous').disabled=index===firstFrame;$('next').disabled=index===lastFrame;$('seek').value=index;$('seek').setAttribute('aria-valuetext',`Case ${f.chapterIndex+1}: ${c.title}. Step ${f.localIndex+1}: ${f.label}`);time();if(manual){$('status').textContent=`${c.title}. ${f.label}. ${f.caption}`;/* Keep focus on the transport or chapter control while announcing the update. */}document.title=`${c.title} · MLA Animated Walkthrough`}
function jump(n,manual=true){pause();index=Math.max(firstFrame,Math.min(lastFrame,n));elapsed=0;finished=false;stopAt=null;show(manual)}
$('play').onclick=()=>{if(playing)pause();else{stopAt=null;start()}};
$('previous').onclick=()=>jump(index-1);
$('next').onclick=()=>jump(index+1);
$('chapter').onchange=()=>jump(chapterStart[+$('chapter').value]);
$('replay').onclick=()=>{const c=frames[index].chapterIndex;jump(chapterStart[c]);stopAt=chapterStart[c+1]??frames.length;start()};
$('seek').oninput=()=>jump(+$('seek').value,false);
$('motion').onchange=()=>document.body.classList.toggle('reduce',$('motion').checked);
reduced.addEventListener('change',e=>{if(e.matches){$('motion').checked=true;document.body.classList.add('reduce')}});
document.body.classList.toggle('reduce',$('motion').checked);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)pause()});
function tick(t){if(playing){if(last)elapsed+=(t-last)/1000*+$('speed').value;last=t;if(elapsed>=frames[index].duration){if(index===lastFrame||(stopAt!==null&&index+1>=stopAt)){elapsed=frames[index].duration;finished=index===lastFrame;pause();$('status').textContent=embedded?'This case is complete. Continue with the worked model and guided practice on this lesson page.':finished?'Walkthrough complete. Continue to the lab when ready.':'This case is complete. Choose another case or continue the walkthrough.'}else{index++;elapsed=0;show(false)}}time()}requestAnimationFrame(tick)}
show();requestAnimationFrame(tick);

if(embedded&&window.parent!==window){
  let previousHeight=0;
  const reportHeight=()=>{const height=Math.ceil(document.querySelector('main').getBoundingClientRect().height)+8;if(height!==previousHeight){previousHeight=height;window.parent.postMessage({type:'mla-animation-height',height},'*')}};
  new ResizeObserver(reportHeight).observe(document.querySelector('main'));
  window.addEventListener('load',reportHeight);reportHeight();
}
