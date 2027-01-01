/* Pure progress rules also used by the verification suite. */
const LabLogic = {
 fresh(){return {version:1,reviewed:Array(6).fill(false),guided:Array.from({length:4},()=>({attempts:0,done:false,model:false,answer:null,feedback:''})),assessment:Array.from({length:12},()=>({wrong:[],done:false,points:0,chosen:null,feedback:''})),question:0,trial:0};},
 assess(item,choice,correct){
  if(item.done||item.wrong.includes(choice))return {...item};
  if(choice===correct)return {...item,chosen:choice,done:true,points:2-item.wrong.length,feedback:'Correct.'};
  const wrong=[...item.wrong,choice];
  return {...item,chosen:choice,wrong,done:wrong.length===2,points:0,feedback:wrong.length===2?'That’s two tries, so here’s the answer. Read why it works.':'Not quite. Read the feedback, then try another option.'};
 },
 score(state){return state.assessment.reduce((n,a)=>n+a.points,0);},
 resetAssessment(state){return {...state,assessment:this.fresh().assessment,question:0};},

};
if(typeof module!=='undefined')module.exports=LabLogic;
