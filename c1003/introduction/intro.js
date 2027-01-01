const roles=['Opening','Bridge','Thesis'];
const techniques=['Puzzle or contradiction','Question the text raises','Vivid moment','Striking line','Piece of context','Unexpected claim'];
const item=(prompt,example,choices,answer,why)=>({prompt,example,choices,answer,why});
const role=(n,answer,why)=>item('What job does part '+n+' do?',null,roles,answer,why);
const hook=(example,answer,why)=>item('How does this opening mainly work?',example,techniques,answer,why);
export const practice=[
 {title:'Practice 1: Label the scrambled parts', passage:[
  'W. E. B. Du Bois published “The Comet” in 1920, when segregation shaped daily life across the United States. In the story, a comet’s tail seems to kill everyone in New York except Jim, who is Black, and Julia, a wealthy white woman. For a few hours, the rules that kept them apart have no one left to enforce them.',
  'Through an emptied city and an abrupt ending, Du Bois suggests that racism isn’t natural at all. It lasts because people show up each day to rebuild it.',
  'At lunchtime, Jim Davis is a messenger sent to a basement too dangerous for “more valuable men” (Du Bois, par. 9). By nightfall, he may be the last man on earth.'
 ], questions:[
  role(1,1,'This part names the author, title, and date, and it gives only the summary the claim depends on.'),
  role(2,2,'It states an interpretation someone could dispute and names two elements: setting and plot.'),
  role(3,0,'The contrast between lunchtime and nightfall raises a tension that pulls the reader in.')
 ]},
 {title:'Practice 2: Name the opening', questions:[
  hook('“Yesterday, they would not have served me,” Jim whispers as he forces down a meal from a famous restaurant (Du Bois, par. 21).',3,'The quotation does the work. The next sentences would need to explain why “yesterday” matters so much.'),
  hook('The world has to end before anyone in Manhattan will talk to Jim Davis as an equal.',0,'It sets two things side by side that shouldn’t belong together. The contradiction makes us want an explanation.'),
  hook('The saddest moment in “The Comet” isn’t the disaster. It’s the rescue.',5,'It challenges the reading most people would expect, and the writer now has to prove it.'),
  hook('Jim steps out of the bank at noon, and Broadway is silent. Nobody is walking. Nobody is shouting. Nobody is moving at all.',2,'It puts us inside one scene before making any claim about it.'),
  hook('Du Bois spent years documenting American racism as a scholar before he put it into a science fiction story.',4,'A fact about the author changes what we expect from the story.'),
  hook('If the people who made the rules are gone, do the rules go with them?',1,'The story makes us ask this, and the essay can answer it.')
 ]}];
export const independent=[
 {title:'Part 1: Identify the scrambled opening, bridge, and thesis',passage:[
  'By keeping the narration close to Louise’s private thoughts while everyone else misreads her, Chopin uses point of view and character to suggest that people can be surrounded by concern and still not be known.',
  'What kind of good news could kill someone?',
  'In Kate Chopin’s “The Story of an Hour,” published in 1894, Louise Mallard is told that her husband has died in a railroad disaster. Alone in her room, she feels grief give way to something she hardly dares to name. Then the front door opens.'
 ],questions:[
  role(1,2,'It interprets the story and names the elements that build the interpretation: point of view and character.'),
  role(2,0,'A short question points at the puzzle in the story’s ending.'),
  role(3,1,'It names the author, title, and date, then gives a short summary that leads to the claim.')
 ]},
 {title:'Part 2: Recognize the openings',note:'You might use an answer more than once, or not at all.',questions:[
  hook('Grief isn’t what overwhelms Louise Mallard. Hope is.',5,'It pushes against the expected reading of a widow’s story and makes a claim the essay must support.'),
  hook('If everyone in the house means well, why does the story feel like a warning?',1,'It asks something the story makes us wonder about, and the essay can answer it.'),
  hook('Louise whispers one word over and over: “free, free, free!” (Chopin, par. 9).',3,'The opening depends on the story’s own words, and it cites them.'),
  hook('How well can you know a person you live with every day?',1,'It’s a question the story raises and the essay can answer.'),
  hook('Everyone in “The Story of an Hour” tries to protect Louise’s heart, and no one asks what’s in it.',0,'The gap between all that care and what nobody notices is a contradiction worth explaining.'),
  hook('Clouds part over the rooftops. Rain is on its way out, a song drifts up from the street, and a woman in an armchair stares at a patch of blue sky.',2,'Sights and sounds place us in a scene from the story.')
 ]},
 {title:'Part 3: Choose a bridge that makes the connection',questions:[
   item('Which passage best bridges the opening and thesis below?',[
    'Opening: Everyone in the house is worried about Louise Mallard’s heart. They’re right to worry, for the wrong reason.',
    'Thesis: Chopin uses irony in the plot and the symbol of the open window to suggest that losing freedom can hurt more than never having it.'
   ],[
    'Kate Chopin was born in St. Louis. She wrote many stories, and some of them are still read in college classes today.',
    'In “The Story of an Hour” (1894), Kate Chopin follows Louise from the news of her husband’s death to a room where she begins to imagine a life of her own. An hour later, that life is gone.',
    'First Josephine tells her the news. Then she cries. Then she goes upstairs and sits down. Then she looks out the window. Then Josephine knocks on the door. Then they go downstairs.'
   ],1,'It names the author, title, and date, and its short summary follows the gain and loss that the thesis explains. The first choice gives facts that don’t lead anywhere, and the last one retells the plot.')
 ]}
];
export const assessment=independent.flatMap(s=>s.questions);
export function grade(values){
 if(!Array.isArray(values)||values.length!==assessment.length||values.some((v,i)=>!Number.isInteger(v)||v<0||v>=assessment[i].choices.length))return null;
 return values.reduce((score,v,i)=>score+Number(v===assessment[i].answer),0);
}

function initialize(){
 const $=id=>document.getElementById(id), key='engl-c1003-introduction-check-v2';
 const make=(tag,text,className)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(className)e.className=className;return e;};
 let serial=0, regionCount=0;
 function region(){
  const s=make('p','','intro-summary');s.id='intro-announcement-'+(++regionCount);s.setAttribute('role','status');s.tabIndex=-1;return s;
 }
 function renderSet(form,set,start,id){
  const section=make('section','','intro-set'); const title=make('h3',set.title);title.id=id;section.setAttribute('aria-labelledby',id);
  if(id.startsWith('practice-set-')){
   const header=make('div',null,'station-coach-heading'), coach=make('img',null,'station-coach-art');
   coach.src='../../coach/stations/intro-practice-'+(Number(id.slice(-1))+1)+'.svg';
   coach.alt='';coach.width=152;coach.height=112;coach.loading='lazy';coach.decoding='async';
   header.append(coach,title);section.append(header);
  }else section.append(title);
  let passageId;
  if(set.note)section.append(make('p',set.note));
  if(set.passage){
   const passage=make('div','','intro-passage');passage.id=id+'-passage';passageId=passage.id;
   const h=make('h4','Sample introduction, out of order');const ol=make('ol');set.passage.forEach(t=>ol.append(make('li',t)));passage.append(h,ol);section.append(passage);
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
  feed.textContent=(correct?'Correct. ':'Not quite. Best answer: '+q.choices[q.answer].replace(/[.]$/,'')+'. ')+q.why;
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
  const status=region(), submit=make('button','Check my answers');submit.type='submit';form.append(status,submit);area.append(form);
  function complete(values,focus){
   const score=grade(values);if(score===null)return;
   controls.forEach((c,i)=>feedback(c,values[i],true));
   submit.hidden=true;status.textContent='';
   const result=make('section',null,'hub-result');result.id='score-receipt';result.tabIndex=-1;result.setAttribute('aria-labelledby','receipt-title');
   const title=make('h3','Introduction Lab');title.id='receipt-title';title.style.color='white';
   result.append(title,make('p','Self-check complete'),make('strong',score+' of 10 correct','hub-score'));
   const note=make('p','This one’s just for you. There’s nothing to submit. Read the feedback below, then try the moves in your own draft.','hub-submit');
   const reset=make('details','','intro-reset'),summary=make('summary','Start over');
   const explain=make('p','This clears your answers on this device so you can try again.');
   const button=make('button','Clear my answers','action');button.type='button';reset.append(summary,explain,button);
   button.addEventListener('click',()=>{try{localStorage.removeItem(key)}catch{}build(null);});
   const achievement=make('coach-achievement');achievement.setAttribute('score',String(score*2));
   area.prepend(result,note,achievement,reset);if(focus)result.focus();
  }
  form.addEventListener('submit',event=>{event.preventDefault();const values=read(controls,status);if(!values)return;try{localStorage.setItem(key,JSON.stringify(values))}catch{}complete(values,true);});
  if(saved)complete(saved,false);else controls[0].control.focus();
 }
 begin.addEventListener('click',()=>build(null));
 try{const saved=JSON.parse(localStorage.getItem(key));if(grade(saved)!==null)build(saved);}catch{}
}
if(typeof document!=='undefined')initialize();
