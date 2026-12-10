const levels=[
 {min:100,level:5,key:'victory',name:'Victory Dance',detail:'Perfect score! Take a victory lap, then bring those moves to your own writing.'},
 {min:90,level:4,key:'powerhouse',name:'Writing Powerhouse',detail:'You’ve got the moves. Take one last look at the feedback before you use them in your draft.'},
 {min:80,level:3,key:'draft',name:'Strong Draft',detail:'You’re on solid ground. Pick one piece of feedback to apply the next time you write.'},
 {min:70,level:2,key:'building',name:'Building Strength',detail:'You’ve made progress. Use the explanations to find the move you want to practice next.'},
 {min:0,level:1,key:'revision',name:'Revision Ready',detail:'Even giants revise. Start with one missed question and see what the feedback tells you.'}
];
export function achievementFor(score){
 if(typeof score!=='number'||!Number.isFinite(score)||score<0||score>20)return null;
 score=Math.round(score*5*10)/10;
 return levels.find(level=>score>=level.min)??null;
}
const make=(tag,className,text)=>{const e=document.createElement(tag);if(className)e.className=className;if(text)e.textContent=text;return e;};
if(typeof customElements!=='undefined'&&!customElements.get('coach-achievement')){
 customElements.define('coach-achievement',class extends HTMLElement{
  static observedAttributes=['score'];
  #playing=null;
  #pausePlaying=null;
  #rendered=null;
  #timer=0;
  connectedCallback(){this.#render();}
  disconnectedCallback(){this.#stop(true);clearTimeout(this.#timer);}
  attributeChangedCallback(){if(this.isConnected)this.#render();}
  #stop(restore){
   const player=this.#playing;this.#playing=null;
   if(player){for(const tone of player.tones){try{tone.stop();}catch{}}player.context.close().catch(()=>{});}
   clearTimeout(this.#timer);
   if(restore&&this.#pausePlaying){this.#pausePlaying.textContent='Play fanfare';this.#pausePlaying.setAttribute('aria-label','Play the victory fanfare');}
  }
  async #fanfare(button,status){
   if(this.#playing){this.#stop(true);status.textContent='Fanfare stopped.';return;}
   const Ctx=window.AudioContext??window.webkitAudioContext;
   if(!Ctx){status.textContent='Sound isn’t available in this browser. Your achievement is unchanged.';return;}
   let player;
   try{
    const context=new Ctx();
    player={context,tones:[]};this.#playing=player;
    button.textContent='Stop fanfare';button.setAttribute('aria-label','Stop the victory fanfare');
    await context.resume();
    if(this.#playing!==player)return;
    status.textContent='Playing fanfare.';
    const start=context.currentTime+.02, output=context.createGain();output.gain.value=.065;output.connect(context.destination);
    const notes=[[523.25,0,.14],[659.25,.15,.14],[783.99,.30,.17],[1046.50,.48,.36],[783.99,.48,.36]];
    for(const [pitch,offset,length] of notes){
     const at=start+offset,osc=context.createOscillator(),envelope=context.createGain();osc.type='triangle';osc.frequency.value=pitch;osc.connect(envelope);envelope.connect(output);
     envelope.gain.setValueAtTime(0,at);envelope.gain.linearRampToValueAtTime(.55,at+.022);envelope.gain.exponentialRampToValueAtTime(.001,at+length);osc.start(at);osc.stop(at+length+.015);player.tones.push(osc);
    }
    this.#timer=setTimeout(()=>{if(this.#playing===player){this.#stop(true);status.textContent='Fanfare finished.';}},900);
   }catch{
    if(this.#playing===player)this.#stop(true);
    status.textContent='The fanfare couldn’t play. Your achievement is unchanged.';
   }
  }
  #render(){
   const raw=this.getAttribute('score');
   const band=raw!==null&&raw.trim()!==''?achievementFor(Number(raw)):null;
   const next=band?.key??null;
   if(next===this.#rendered&&this.childElementCount)return;
   this.#stop(false);this.#pausePlaying=null;this.#rendered=next;
   this.replaceChildren();
   if(!band){this.hidden=true;return;}
   this.hidden=false;this.dataset.level=String(band.level);
   const card=make('div','coach-achievement-card');card.setAttribute('role','group');card.setAttribute('aria-label','Writing Labs achievement');
   const stage=make('div','coach-achievement-stage');stage.setAttribute('aria-hidden','true');
   const img=make('img','coach-achievement-mascot');img.src=new URL('achievement-'+band.key+'.svg',import.meta.url).href;img.alt='';img.width=200;img.height=172;img.decoding='async';stage.append(img);
   if(band.key==='victory'){
    for(const [i,mark] of ['✦','♪','✧','♫','✦','✧'].entries()){
     const part=make('span','coach-achievement-confetti',mark);part.style.setProperty('--piece',i);stage.append(part);
    }
    stage.classList.add('coach-achievement-dance');
   }
   const copy=make('div','coach-achievement-copy');
   copy.append(make('p','coach-achievement-level','Level '+band.level+' · Achievement'),make('p','coach-achievement-name',band.name),make('p','coach-achievement-detail',band.detail));
   if(band.key==='victory'){
    const controls=make('div','coach-achievement-controls');
    const status=make('p','coach-achievement-status');status.setAttribute('role','status');
    const replay=make('button','coach-replay','Replay dance');replay.type='button';
    replay.addEventListener('click',()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;stage.classList.remove('coach-achievement-dance');requestAnimationFrame(()=>requestAnimationFrame(()=>{if(stage.isConnected)stage.classList.add('coach-achievement-dance');}));});
    controls.append(replay);
    if(window.AudioContext||window.webkitAudioContext){
     const sound=make('button','coach-fanfare','Play fanfare');sound.type='button';sound.setAttribute('aria-label','Play the victory fanfare');this.#pausePlaying=sound;
     sound.addEventListener('click',()=>this.#fanfare(sound,status));controls.append(sound);
    }
    copy.append(controls,status);
   }
   card.append(stage,copy);this.append(card);
  }
 });
}
