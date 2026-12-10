const roles=['Hook','Bridge','Thesis'];
const techniques=['Personal story','Memorable anecdote','Metaphor or analogy','Unexpected claim','Vivid description','Humor'];
const item=(prompt,example,choices,answer,why)=>({prompt,example,choices,answer,why});
const role=(n,answer,why)=>item('What job does part '+n+' do?',null,roles,answer,why);
const hook=(example,answer,why)=>item('Which hook technique does this opening mainly use?',example,techniques,answer,why);
export const practice=[
 {title:'Practice 1: Label the parts', passage:[
  'Inside the gym, sneakers squeaked on the varnished floor and the bleachers shook with each stomp.',
  'For students who learn best by moving, the school day can feel very different. Most class periods give them few chances to move before the next bell.',
  'The school should build brief movement breaks into longer classes to give students a chance to reset without cutting into lunch or recess.'
 ], questions:[
  role(1,0,'The sounds and movement draw readers into a scene before introducing the policy.'),
  role(2,1,'This part connects physical activity to what students experience during regular classes. It sets up the issue without proposing a policy.'),
  role(3,2,'The writer takes a position on what the school should do and gives a reason the essay can support.')
 ]},
 {title:'Practice 2: Name the hook technique', questions:[
  hook('I used to leave my bus pass on the kitchen counter each night. The morning I forgot to put it there, I missed the first half of my math exam.',0,'The writer recounts a specific event from their own life.'),
  hook('On the day his neighborhood branch closed early, Malik walked two miles to another library so he could send in a job application.',1,'A short event involving someone other than the writer is an anecdote in this lesson.'),
  hook('A city bus route is a thread that stitches together places that otherwise feel far apart.',2,'The comparison to a thread helps explain how transportation connects neighborhoods.'),
  hook('A shorter homework assignment can ask more of a student than a longer one.',3,'The statement challenges the assumption that more pages necessarily mean more thinking.'),
  hook('Rain tapped against the bus shelter, and cold water seeped through the seams of three pairs of sneakers.',4,'Sound, temperature, and texture place the reader in the scene.'),
  hook('The student parking lot has a one-space-per-student policy. The students understand it. The parking lot has not been informed.',5,'The punch line is the main attention-getter. It uses a light joke to introduce a real shortage.')
 ]}];
export const independent=[
 {title:'Part 1: Identify the hook, bridge, and thesis',passage:[
  'Beneath the empty benches on the school courtyard, the pavement shimmered in the afternoon heat.',
  'The courtyard is the only outdoor seating area open during lunch. When the benches sit in full sun, many students have to eat indoors instead.',
  'The district should install shade structures over the courtyard benches to make outdoor seating usable throughout the school year.'
 ],questions:[
  role(1,0,'The first part draws the reader into the courtyard with a visual detail.'),
  role(2,1,'The second part connects the hot courtyard to the availability of lunchtime seating, setting up the need for a decision.'),
  role(3,2,'The third part makes the arguable recommendation the essay will support: the district should install shade structures.')
 ]},
 {title:'Part 2: Recognize the hook techniques',questions:[
  hook('A class discussion board is a rehearsal room: you can try an idea there before you bring it in front of a larger audience.',2,'The writer compares a discussion board with a rehearsal room to explain what practice makes possible.'),
  hook('The line at the campus food pantry gave us an unexpected chance to start a study group. I met my lab partner there on a rainy Thursday.',0,'The writer tells a brief event they experienced and describes their own role in it.'),
  hook('At the unused community pool, flakes of blue paint curled from the walls and the wind scraped a loose sign against the gate.',4,'Sight and sound create a scene. There is no story of what someone did or what happened next.'),
  hook('Giving students fewer choices may help them make better choices.',3,'The opening challenges the usual assumption that more options must be better.'),
  hook('My autocorrect changed “thesis” to “this is.” For once, my phone accurately diagnosed the beginning of my essay.',5,'The main effect is the punch line. The quick incident sets up the joke rather than developing a story.'),
  hook('When Tessa’s interview shifted online, she borrowed a laptop from the college and finished the call from an empty study room.',1,'The hook tells a short event about someone other than the writer.')
 ]},
 {title:'Part 3: Choose a bridge that makes the connection',questions:[
   item('Which passage best bridges the opening and thesis below?',[
    'Opening: Before dawn, bikes rattled over the same narrow bridge as delivery trucks.',
    'Thesis: The city should add a protected bike lane to the bridge to keep cyclists and drivers out of each other’s paths.'
   ],[
    'Several nearby buildings were constructed before the bridge opened.',
    'The bridge is the most direct route between two neighborhoods. Riders and drivers have to share a single lane, even at the busiest hour.',
    'The city should add a protected bike lane as soon as possible.'
   ],1,'The middle option explains why the scene matters: two groups need the same route, but the current design puts them in the same lane.')
 ]}
];
export const assessment=independent.flatMap(s=>s.questions);
export function grade(values){
 if(!Array.isArray(values)||values.length!==assessment.length||values.some((v,i)=>!Number.isInteger(v)||v<0||v>=assessment[i].choices.length))return null;
 return values.reduce((score,v,i)=>score+(v===assessment[i].answer?10:0),0);
}

function initialize(){
 const $=id=>document.getElementById(id), key='engl-c1000-introduction-result-v1';
 const make=(tag,text,className)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(className)e.className=className;return e;};
 let serial=0, regionCount=0;
 function region(){
  const s=make('p','','intro-summary');s.id='intro-announcement-'+(++regionCount);s.setAttribute('role','status');s.tabIndex=-1;return s;
 }
 function renderSet(form,set,start,id){
  const section=make('section','','intro-set'); const title=make('h3',set.title);title.id=id;section.setAttribute('aria-labelledby',id);
  if(id.startsWith('practice-set-')){
   const header=make('div',null,'station-coach-heading'), coach=make('img',null,'station-coach-art');
   coach.src='../coach/stations/intro-practice-'+(Number(id.slice(-1))+1)+'.svg';
   coach.alt='';coach.width=152;coach.height=112;coach.loading='lazy';coach.decoding='async';
   header.append(coach,title);section.append(header);
  }else section.append(title);
  let passageId;
  if(set.passage){
   const passage=make('div','','intro-passage');passage.id=id+'-passage';passageId=passage.id;
   const h=make('h4','Sample introduction');const ol=make('ol');set.passage.forEach(t=>ol.append(make('li',t)));passage.append(h,ol);section.append(passage);
  }
  const controls=set.questions.map((q,i)=>{
   const g=make('fieldset');const base='intro-q-'+(++serial);const question=make('legend',(start+i+1)+'. '+q.prompt);g.append(question);
   const desc=[];
   if(passageId)desc.push(passageId);
   if(q.example){
    const p=make('div',null,'intro-passage');p.id=base+'-example';for(const line of [].concat(q.example))p.append(make('p',line));g.append(p);desc.push(p.id);
   }
   const feed=make('p','','intro-feedback');feed.id=base+'-feedback';desc.push(feed.id);
   g.setAttribute('aria-describedby',desc.join(' '));
   const label=make('label','Choose one answer','intro-select-label');label.htmlFor=base;
   const control=make('select');control.id=base;control.name=base;control.required=true;control.setAttribute('aria-describedby',desc.join(' '));
   const empty=make('option','Choose an answer');empty.value='';control.append(empty);
   q.choices.forEach((answer,j)=>{const opt=make('option',answer);opt.value=String(j);control.append(opt);});
   g.append(label,control,feed);section.append(g);
   control.addEventListener('change',()=>{control.removeAttribute('aria-invalid');control.setAttribute('aria-describedby',desc.join(' '));if(!control.disabled)feed.textContent='';});
   return {q,control,feed,n:start+i+1};
  });
  form.append(section);return controls;
 }
 function read(controls,status){
  const missing=controls.find(x=>x.control.value==='');
  if(missing){missing.control.setAttribute('aria-invalid','true');const ids=new Set(missing.control.getAttribute('aria-describedby').split(' '));ids.add(status.id);missing.control.setAttribute('aria-describedby',[...ids].join(' '));status.textContent='Choose an answer for question '+missing.n+' before checking.';missing.control.focus();return null;}
  return controls.map(x=>Number(x.control.value));
 }
 function feedback(c,value,locked){
  const {q,control,feed}=c; const correct=value===q.answer;
  control.value=String(value);
  if(locked)control.disabled=true;
  feed.textContent=(correct?'Correct. ':'Not quite. Best answer: '+q.choices[q.answer]+'. ')+q.why;
  return correct;
 }
 practice.forEach((set,i)=>{
  const form=make('form','','quiz-form');form.noValidate=true;form.setAttribute('aria-labelledby','practice-set-'+i);
  const controls=renderSet(form,set,0,'practice-set-'+i);
  const status=region(),submit=make('button','Check practice '+(i+1));submit.type='submit';
  form.append(status,submit);$('practice-sets').append(form);
  form.addEventListener('submit',event=>{event.preventDefault();const values=read(controls,status);if(!values)return;const correct=controls.reduce((sum,c,j)=>sum+Number(feedback(c,values[j],false)),0);status.textContent=correct+' out of '+controls.length+' correct. Read the explanations below each answer. You can practice again.';status.focus();});
 });
 const begin=$('begin'), area=$('assessment-contents');begin.hidden=false;
 function build(saved){
  begin.hidden=true;area.hidden=false;area.replaceChildren();const form=make('form','','quiz-form');form.noValidate=true;form.setAttribute('aria-labelledby','assessment-title');
  let n=0;const controls=independent.flatMap((set,i)=>{const c=renderSet(form,set,n,'independent-part-'+i);n+=c.length;return c;});
  const status=region(), submit=make('button','Score my assessment');submit.type='submit';form.append(status,submit);area.append(form);
  function complete(values,focus){
   const score=grade(values);if(score===null)return;
   controls.forEach((c,i)=>feedback(c,values[i],true));
   submit.hidden=true;status.textContent='';
   const result=make('section',null,'hub-result');result.id='score-receipt';result.tabIndex=-1;result.setAttribute('aria-labelledby','receipt-title');
   const title=make('h3','Introduction Lab');title.id='receipt-title';title.style.color='white';
   result.append(title,make('p','Assessment complete · 10 of 10 questions'),make('strong',(score/5)+' / 20','hub-score'));
   const note=make('p','If this lab is assigned for credit, screenshot the result above and submit it to the matching Canvas assignment.','hub-submit');
   const reset=make('details','','intro-reset'),summary=make('summary','Start a new assessment attempt');
   const explain=make('p','Starting a new attempt clears this score and your answers on this device. Save your screenshot first if you still need it.');
   const button=make('button','Clear my score and start over','action');button.type='button';reset.append(summary,explain,button);
   button.addEventListener('click',()=>{try{localStorage.removeItem(key)}catch{}build(null);});
   const achievement=make('coach-achievement');achievement.setAttribute('score',String(score/5));
   area.prepend(result,note,achievement,reset);if(focus)result.focus();
  }
  form.addEventListener('submit',event=>{event.preventDefault();const values=read(controls,status);if(!values)return;try{localStorage.setItem(key,JSON.stringify(values))}catch{}complete(values,true);});
  if(saved)complete(saved,false);else controls[0].control.focus();
 }
 begin.addEventListener('click',()=>build(null));
 try{const saved=JSON.parse(localStorage.getItem(key));if(grade(saved)!==null)build(saved);}catch{}
}
if(typeof document!=='undefined')initialize();
