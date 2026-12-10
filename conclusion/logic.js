/* Pure progress rules also used by the verification suite. */
const LabLogic = {
 fresh(){return {version:1,reviewed:Array(6).fill(false),guided:Array.from({length:4},()=>({attempts:0,done:false,model:false,answer:null,feedback:''})),assessment:Array.from({length:12},()=>({wrong:[],done:false,points:0,chosen:null,feedback:''})),question:0,trial:0};},
 assess(item,choice,correct){
  if(item.done||item.wrong.includes(choice))return {...item};
  if(choice===correct)return {...item,chosen:choice,done:true,points:2-item.wrong.length,feedback:`Correct. You earned ${2-item.wrong.length} point${item.wrong.length===1?'':'s'}.`};
  const wrong=[...item.wrong,choice];
  return {...item,chosen:choice,wrong,done:wrong.length===2,points:0,feedback:wrong.length===2?'Two unsuccessful attempts. The answer is now revealed; this question earns 0 points.':'That option falls short. Read the specific feedback, then try another option for 1 point.'};
 },
 score(state){return state.assessment.reduce((n,a)=>n+a.points,0);},
 resetAssessment(state){return {...state,assessment:this.fresh().assessment,question:0};},

};
if(typeof module!=='undefined')module.exports=LabLogic;
