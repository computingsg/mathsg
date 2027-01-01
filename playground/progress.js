// A topic is one MathSG page. Each scored question contributes at most once.
import {SUMMARY} from '../js/content/summary.js';
export const days=[7,30,60,90];
export const day=86400000;
export const questions=id=>SUMMARY[id][0].split(' ').filter(Boolean);
export const solved=r=>r?.status==='first'||r?.status==='later';
export const unitsOf=units=>{
 const groups=new Map();
 for(const u of units){
  const key=u.chapter||u.title;
  if(!groups.has(key))groups.set(key,[]);
  groups.get(key).push(...u.topics);
 }
 return [...groups].map(([name,topics])=>({name,topics}))
};
export function stats(id,data){
 const ids=questions(id),out={id,total:ids.length,first:0,later:0,tried:0,shown:0,done:0};
 for(const q of ids){
  const s=data[id]?.[q]?.status;
  if(['first','later','tried','shown'].includes(s))out[s]++
 }
 out.done=out.first+out.later;
 return out
}
// Record only categories and times, never a child's input or working.
// The first marked encounter after a due date is the check. Missed windows
// stay empty, so a single late attempt cannot satisfy several intervals.
export function observe(log,id,q,result,reason,fresh,now=Date.now()){
 if(!questions(id).includes(q))return;
 const h=(log.history??={})[id]??={checks:{},items:{}};
 const item=h.items[q]??={};
 const clean=result==='right'&&fresh;
 if(h.start){
  const due=days.filter(d=>now-h.start>=d*day).at(-1);
  if(due&&!h.checks[due])h.checks[due]={at:now,q,result:clean?'fresh':result==='right'?'repeat':result}
 }
 if(clean&&!h.start)h.start=now;
 if(reason)item.reason=reason;
 item.last=result;item.at=now;item.visits=(item.visits||0)+1;
 log.dates??={};log.dates[id]=now
}
export function dueCheck(h,now=Date.now()){
 if(!h?.start)return 0;
 const d=days.filter(x=>now-h.start>=x*day).at(-1);
 return d&&!h.checks[d]?d:0
}
export function overview(units,route,records,log,now=Date.now()){
 const groups=unitsOf(units);
 const islands=route.map(()=>({trees:0,flowers:0,crystals:0,cups:0,total:0,solves:0}));
 let index=0;
 const rows=groups.flatMap(g=>g.topics.map(t=>{
  const id=t.id,s=stats(id,records),h=log.history?.[id];
  const place=route.includes(id)?route.indexOf(id):index++%route.length;
  const a=islands[place];a.total++;
  const started=!!(s.done+s.tried+s.shown),complete=s.done===s.total&&!!s.total;
  const cup=s.first>=3;
  a.trees+=+started;a.flowers+=+complete;a.crystals+=s.first;a.cups+=+cup;a.solves+=s.done;
  return {...s,place,started,complete,cup,title:t.title,group:g.name,due:started?dueCheck(h,now):0,last:log.dates?.[id]||0}
 }));
 const sum=k=>rows.reduce((n,r)=>n+Number(r[k]),0);
 const started=sum('started'),flowers=sum('complete'),crystals=sum('first'),cups=sum('cup'),solves=sum('done');
 const stamps=rows.filter(s=>s.done>0).length;
 const best=groups.map(g=>({name:g.name,number:rows.filter(r=>r.group===g.name).reduce((n,r)=>n+r.done,0)})).sort((a,b)=>b.number-a.number)[0];
 const pending=rows.filter(r=>!r.complete&&r.started).sort((a,b)=>b.last-a.last);
 const next=rows.find(r=>r.due)||pending.find(r=>r.tried||r.shown)||pending[0]||rows.find(r=>!r.started)||null;
 return {rows,groups,islands,started,flowers,crystals,cups,solves,stamps,best,next,
  gear:[solves>=1,stamps>=3,flowers>=1,cups>=3],total:rows.length,questions:sum('total')}
}
export const checkNames={fresh:'First try on a new question',repeat:'Solved a familiar question',miss:'Needed another try',shown:'Opened a solution',nearly:'Needed a correction'};
export const reasons={
 value:'Check the value or choice',nearly:'Check the form of the answer',unit:'Check the unit',form:'Simplify or change the form',entry:'Check number entry',shown:'Solution viewed',choice:'Review the choices',comparison:'Check the comparison sign',fraction:'Check the fraction',exact:'Keep the exact value'
};
// No storage event is guaranteed when a repeated answer leaves a record
// unchanged. Listen to the lesson's actual marking feedback instead.
export function watchLesson(doc,id,onMark){
 const seen=new WeakSet();
 const observer=new MutationObserver(changes=>{
  for(const change of changes){
   const el=change.target.closest?.('.feedback.show');
   if(!el)continue;
   const heading=el.querySelector('h4'),card=el.closest('.q');
   if(!heading||!card||seen.has(heading))continue;
   seen.add(heading);
   const q=card.id.slice(2);
   if(!questions(id).includes(q))continue;
   const title=heading.textContent;
   if(title==='Finish first!'||title==='Check what you typed'||title==='Have another go'||/same answer/i.test(title))continue;
   const result=el.classList.contains('good')?'right':el.classList.contains('sol')?'shown':title==='Nearly there!'?'nearly':'miss';
   const hint=el.textContent;
   const reason=result==='right'?'':result==='shown'?'shown':card.querySelector('.opts')?'choice':card.querySelector('.cmp-row')?'comparison':
    /unit\b/i.test(hint)?'unit':/simplest|another form|brackets|factorised/i.test(hint)?'form':
    /exact value/i.test(hint)?'exact':/fraction/i.test(hint)?'fraction':result==='nearly'?'nearly':'value';
   onMark(q,result,reason)
  }
 });
 observer.observe(doc.body,{childList:true,subtree:true});
 return observer
}
