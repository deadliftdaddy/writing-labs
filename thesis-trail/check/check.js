'use strict';
const questions = [
  ["Which thesis takes an arguable position?",
   ["This essay discusses school gardens.", "Our district should fund school gardens because they provide hands-on science practice and create a shared place for students to work.", "Some schools have gardens, while others do not."], 1,
   "An arguable thesis makes a claim someone could reasonably disagree with."],
  ["Which revision makes “Schools should improve technology” more specific?",
   ["Technology can be helpful or harmful.", "Schools should use more modern things.", "Our district should lend Wi-Fi hotspots to students who lack home internet so they can complete online assignments."], 2,
   "Naming the decision-maker, action, and affected students makes the claim specific."],
  ["Which reason best supports a proposal to extend campus tutoring hours into the evening?",
   ["Evening hours would give students who work daytime shifts a chance to attend.", "The campus bookstore sells notebooks.", "Tutoring rooms are located near the gym."], 0,
   "A useful reason addresses why the proposed action would help the students it is meant to serve."],
  ["Which pair offers two distinct reasons for adding a protected bike lane?",
   ["It makes cycling safer; it reduces danger for cyclists.", "It can separate cyclists from traffic; it can give commuters a lower-cost way to get to work.", "It improves rider safety; it makes riding less risky."], 1,
   "The stronger roadmap previews two different lines of reasoning: crash prevention and affordable transportation."],
  ["A thesis calls for more campus water refill stations to reduce plastic waste. Which evidence would most directly help test that reason?",
   ["A map showing where the writing center is located.", "The bookstore’s list of reusable bottle brands.", "A comparison of disposable bottle use before and after refill stations were installed at similar campuses."], 2,
   "The comparison measures the outcome named in the reason: disposable bottle use."],
  ["Which statement is a topic rather than a thesis?",
   ["The impact of later school start times.", "The district should pilot a later start time at one high school because it would give students more opportunity to sleep.", "Our school should retain its existing start time until it can arrange reliable afternoon transportation."], 0,
   "A topic identifies a subject; a thesis takes a position on it."],
  ["Which thesis sets up a clear three-part roadmap?",
   ["The city should improve parks for several important reasons.", "Parks can be good for many people.", "The city should extend weekend hours at neighborhood recreation centers to give teens a safe gathering place, make family activities easier to schedule, and offer more time for low-cost exercise."], 2,
   "A roadmap names the three arguments that the body paragraphs can develop."],
  ["Which revision narrows “Everyone should have better public transportation” into a workable essay claim?",
   ["The city transit agency should add a later weekday bus on the route between campus and downtown so students can get home after evening classes.", "Public transportation matters all over the world.", "All transportation systems should be made as good as possible."], 0,
   "The revision limits the claim to one route, one change, and a clear reason."],
  ["A thesis argues for extended library hours because they would help commuters, provide quiet study space, and make library equipment available longer. Which paragraph belongs in that roadmap?",
   ["A paragraph about the history of library architecture.", "A paragraph explaining how students in crowded households could use quiet study space after work.", "A paragraph comparing campus cafeteria menus."], 1,
   "The paragraph elaborates one of the thesis’s stated reasons and connects it with a group affected by the proposal."],
  ["Which revision matches the evidence more responsibly if only one small pilot showed improved attendance?",
   ["The policy always improves attendance everywhere.", "Attendance will definitely double if every campus adopts the policy.", "The college should test the policy in a limited pilot because early evidence suggests it may improve attendance."], 2,
   "A defensible claim matches the strength and scope of its evidence."]
];
const key='engl-c1000-thesis-check-v1';
const form=document.getElementById('assessment'), list=document.getElementById('questions'), error=document.getElementById('error'), results=document.getElementById('results');
const make=(tag,text)=>{const el=document.createElement(tag);if(text)el.textContent=text;return el};
for(const [i,[question,answers]] of questions.entries()){
 const field=make('fieldset');field.id='question-'+i;field.append(make('legend',(i+1)+'. '+question));
 for(const [j,answer] of answers.entries()){const label=make('label'),radio=make('input');radio.type='radio';radio.name='q'+i;radio.value=j;label.append(radio,make('span',answer));field.append(label)}
 const feedback=make('p');feedback.className='quiz-feedback';feedback.id='feedback-'+i;field.append(feedback);list.append(field);
}
function show(values,focus){
 const score=values.reduce((n,value,i)=>n+(value===questions[i][2]?10:0),0);
 form.querySelectorAll('input').forEach(input=>{input.checked=values[Number(input.name.slice(1))]===Number(input.value);input.disabled=true});
 form.querySelector('button').hidden=true;error.textContent='';
 const receipt=make('section');receipt.className='hub-result';receipt.tabIndex=-1;receipt.setAttribute('aria-label','Final assessment result');
 const value=make('strong',(score/5)+' / 20');value.className='hub-score';
 receipt.append(make('h2','Thesis Trail'),make('p','Assessment complete · 10 of 10 questions'),value);
 const note=make('p','Take a screenshot of the result above. Upload it to the matching assignment in Canvas and submit it.');note.className='hub-submit';
 const review=make('a','Review my answers');review.href='#question-0';list.querySelector('fieldset').tabIndex=-1;
 const reset=make('button','Start a new attempt');reset.type='button';reset.className='action';reset.addEventListener('click',()=>{if(reset.dataset.armed!=='1'){reset.dataset.armed='1';reset.textContent='Click again to clear this result and start over';return;}{try{localStorage.removeItem(key)}catch{}location.reload()}});
 const achievement=make('coach-achievement');achievement.setAttribute('score',String(score/5));
 const top=make('div');top.append(receipt,note,achievement,review,make('p'),reset);results.replaceChildren(top);form.before(results);
 questions.forEach((q,i)=>{document.getElementById('feedback-'+i).textContent=(values[i]===q[2]?'Correct · 10 / 10. ':'Incorrect · 0 / 10. Correct answer: '+q[1][q[2]]+' ') + q[3]});
 if(focus)receipt.focus();
}
form.addEventListener('submit',event=>{event.preventDefault();const data=new FormData(form);const missing=questions.findIndex((_,i)=>!data.has('q'+i));if(missing!==-1){error.textContent='Choose an answer for question '+(missing+1)+' before scoring. No points have been deducted.';const input=list.querySelector('[name="q'+missing+'"]');input.setAttribute('aria-describedby','error');input.focus();return}const values=questions.map((_,i)=>Number(data.get('q'+i)));try{localStorage.setItem(key,JSON.stringify(values))}catch{}show(values,true)});
try{const saved=JSON.parse(localStorage.getItem(key));if(saved?.length===10&&saved.every(v=>Number.isInteger(v)&&v>=0&&v<=2))show(saved,false)}catch{}
