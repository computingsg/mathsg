import {years} from './years.js?v=5';
import {days,day,dueCheck,questions,reasons,checkNames} from './progress.js?v=2';

const $=id=>document.getElementById(id);
const fmt=d=>new Date(d).toLocaleDateString('en-SG',{day:'numeric',month:'short',year:'numeric'});
const codes=['first','later','shown','tried'];
const lockKey='mathsg:adultLock:1';
const title={first:'First try',later:'After help or retry',tried:'Still trying',shown:'Solution only'};
function button(text,run,cls=''){
 const b=document.createElement('button');b.textContent=text;b.onclick=run;b.className=cls;return b
}
function table(parent,headers,entries){
 const wrap=document.createElement('div');wrap.className='scroll';const t=document.createElement('table');t.className='scores';
 const h=t.createTHead().insertRow();for(const v of headers){const th=document.createElement('th');th.textContent=v;h.append(th)}
 const b=t.createTBody();for(const row of entries){const tr=b.insertRow();for(const v of row){const td=tr.insertCell();if(v instanceof Node)td.append(v);else td.textContent=v}}
 wrap.append(t);parent.append(wrap)
}
async function derive(pin,salt){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
 return Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new Uint8Array(salt),iterations:600000},key,256))).join('-')
}
const advice=s=>s.shown?'Model the first step, then cover the solution and try a different example.':s.tried?'Ask the learner to draw the quantities and explain what the question asks.':s.later?'Change the numbers and ask the learner to explain the method without a hint.':'Ask the learner to teach the method back to you.';
const total=(r,k)=>r.rows.reduce((n,v)=>n+v[k],0);
const needs=r=>r.shown+r.tried+r.later;
const sum=r=>r.first+r.later;
const priorities=rows=>[...rows].sort((a,b)=>b.shown+b.tried-a.shown-a.tried||b.later-a.later);
const nextReview=h=>days.find(d=>h.start+d*day>Date.now());
function describeChecks(parent,rows,titles,when){
 const tracked=rows.filter(r=>r.start);
 if(!tracked.length){parent.textContent='A first-try solve in the playground starts a review schedule. Earlier results have no dated checks.';return}
 table(parent,['Page',...days.map(d=>d+' days')],tracked.map(r=>[titles.get(r.id),...days.map(d=>{
  const c=r.checks?.[d];
  if(c)return checkNames[c.result]+' · '+fmt(c.at);
  if(when<r.start+d*day)return fmt(r.start+d*day);
  return dueCheck(r,when)===d?'Due':'No check'
 })]))
}
const fields=['wins','runs','hints','retries'];
function missionTable(parent,level,missions){
 const note=document.createElement('p');
 note.className='note';note.textContent='A run starts on the first move. Wins include replays. Retries count unsuccessful checks or moves. Mission activity and maths practice are tracked separately.';
 table(parent,['Mission','Wins','Runs','Hints','Retries'],missions.map((m,i)=>[years[level].places[i],...fields.map(k=>m[k])]));
 parent.append(note)
}
function detail(parent,report,titles){
 const rows=report.rows;
 parent.replaceChildren();
 const h=document.createElement('h3');h.textContent=report.code+' · '+report.level.toUpperCase()+' · '+fmt(report.date);parent.append(h);
 if(report.missions)missionTable(parent,report.level,report.missions);
 if(!rows.length){parent.append('No practice recorded.');return}
 table(parent,['Page','First','Help','Shown','Trying'],rows.map(r=>[titles.get(r.id),r.first,r.later,r.shown,r.tried]));
 const tip=document.createElement('p');const priority=priorities(rows)[0];tip.textContent=titles.get(priority.id)+' — '+advice(priority);parent.append(tip);
 describeChecks(parent,rows,titles,Date.parse(report.date))
}
function sanitise(r,levels){
 if(!['Lionlight 1','Lionlight 2'].includes(r.format)||typeof r.code!=='string'||!r.code.trim()||r.code.length>24||!Object.hasOwn(levels,r.level)||typeof r.date!=='string'||!Number.isFinite(Date.parse(r.date))||!Number.isInteger(r.beacons)||r.beacons<0||r.beacons>5||!Array.isArray(r.rows))throw Error();
 const valid=new Set(levels[r.level].flatMap(u=>u.topics.map(t=>t.id)));
 const rows=r.rows.map(s=>{
  if(!valid.delete(s.id)||!codes.every(k=>Number.isInteger(s[k])&&s[k]>=0)||sum(s)+s.shown+s.tried>questions(s.id).length)throw Error();
  const clean={id:s.id,first:s.first,later:s.later,shown:s.shown,tried:s.tried};
  if(s.start){
   if(!Number.isSafeInteger(s.start)||s.start<0||s.start>Date.parse(r.date))throw Error();
   clean.start=s.start;clean.checks={};
   for(const d of days){
    const c=s.checks?.[d];if(!c)continue;
    if(!Number.isSafeInteger(c.at)||c.at<s.start+d*day||c.at>Date.parse(r.date)||!Object.hasOwn(checkNames,c.result))throw Error();
    clean.checks[d]={at:c.at,result:c.result}
   }
  }
  return clean
 });
 let missions;
 if(r.missions!==undefined){
  if(!Array.isArray(r.missions)||r.missions.length!==5)throw Error();
  missions=r.missions.map(m=>{
   if(!fields.every(k=>Number.isSafeInteger(m[k])&&m[k]>=0)||m.wins>m.runs)throw Error();
   return Object.fromEntries(fields.map(k=>[k,m[k]]))
  })
 }
 return {code:r.code.trim(),level:r.level,date:r.date,beacons:r.beacons,rows,missions}
}
function classroom(levels,titles){
 const input=$('files'),host=$('classroom');
 $('import').onclick=()=>input.click();
 input.onchange=async()=>{
 const data=[];let bad=0;
 for(const file of input.files){try{
  if(file.size>100000)throw Error();
  data.push(sanitise(JSON.parse(await file.text()),levels))
 }catch{bad++}}
 input.value='';host.replaceChildren();
 host.append(data.length+' snapshots loaded. '+(bad?bad+' invalid files skipped. ':''));
 if(!data.length)return;
 const picker=document.createElement('select');picker.ariaLabel='Class level';
 for(const l of new Set(data.map(r=>r.level)))picker.add(new Option(l.toUpperCase(),l));
 const board=document.createElement('div');host.append(picker,board);
 function show(){
  const all=data.filter(r=>r.level===picker.value).sort((a,b)=>a.code.localeCompare(b.code)||Date.parse(a.date)-Date.parse(b.date));
  const latest=[...new Map(all.map(r=>[r.code,r])).values()];
  board.innerHTML='<h3 class="over">Class support groups</h3><p class="note">One latest snapshot per code. Codes must be unique within this class. Changes show extra questions solved since the previous report.</p>';
  const groups=new Map();
  for(const r of latest)for(const s of r.rows)if(needs(s)){
   if(!groups.has(s.id))groups.set(s.id,[]);
   groups.get(s.id).push({code:r.code,row:s})
  }
  if(groups.size)table(board,['Review together','Learner codes','Try next'],[...groups.entries()].sort((a,b)=>b[1].length-a[1].length).map(([id,list])=>[titles.get(id),list.map(x=>x.code).join(', '),advice(priorities(list.map(x=>x.row))[0])]));
  else board.append('No open questions or assisted solves in these reports.');
  const head=document.createElement('h3');head.className='over';head.textContent='Compare snapshots · select a code for detail';board.append(head);
  const sub=document.createElement('div'),previous=new Map();
  table(board,['Code','Date','First','Help','Open','Change','Missions','Lit'],all.map(r=>{
   const prior=previous.get(r.code),n=total(r,'first')+total(r,'later');previous.set(r.code,n);
   const change=prior===undefined?'—':(n>=prior?'+':'')+(n-prior);
   return [button(r.code,()=>{detail(sub,r,titles);sub.scrollIntoView({block:'nearest'})}),fmt(r.date),total(r,'first'),total(r,'later'),total(r,'shown')+total(r,'tried'),change,r.missions?r.missions.filter(m=>m.wins).length+'/5':'—',r.beacons+'/5']
  }));
  board.append(sub)
 }
 picker.onchange=show;show()
 }
}

export function adults({modal,levels,titles,level,label,log,records,save,lesson,route,lit,places,score,read}){
 const lock=read(lockKey);
 const locked=!!lock.hash;
 const pin='<input type="password" inputmode="numeric" autocomplete="off" maxlength="8" aria-label="Adult PIN" id="pin" placeholder="4–8 digits">';
 modal('For grown-ups','Parents & teachers','<div class="adultGate"><h3>Review learning together</h3><p>Children can see their trees, stamps and next activity in My Maths Passport.</p>'+
 (locked?'<p>Enter your adult PIN to view reports.</p>'+pin:'<p>Continue if you are a parent or teacher. You can set a PIN inside to prevent casual access on this browser.</p>')+
 '<div class="actions"><button class="act" id="parent">Parent view</button><button class="act" id="teacher">Teacher view</button><button class="act alt" id="cancel">Back to play</button></div><div id="warn" role="status"></div></div>');
 $('cancel').onclick=()=>$('sheet').close();
 for(const role of ['parent','teacher']){
  const b=$(role);b.onclick=async()=>{
   if(locked){
    const notice=$('warn');notice.textContent='Checking…';
    try{if(await derive($('pin').value,lock.salt)!==lock.hash){notice.textContent='That PIN did not match.';return}}
    catch{notice.textContent='PIN checking is unavailable on this browser.';return}
   }
   if(b.isConnected&&$('sheet').open)report(role);
  }
 }
 if(locked)$('pin').focus();
 function report(role){
  const teacher=role==='teacher';
  const ids=levels[level].flatMap(u=>u.topics.map(t=>t.id));
  const rows=ids.map(id=>score(id)).filter(s=>s.done+s.tried+s.shown).map(s=>{
   const h=log.history?.[s.id];
   if(h?.start){s.start=h.start;s.checks=h.checks}
   return s
  });
  const beacons=route.filter(lit).length;
  const missions=route.map(id=>Object.fromEntries(fields.map(k=>[k,log.gates?.[id]?.adventure?.[k]||0])));
  const priority=priorities(rows)[0];
  const classHtml='<h3 class="over">Class reports</h3><p>Open saved reports from one class together. Select different dates to follow a learner over time. Files stay in this view until you leave it.</p><div class="actions"><button class="act" id="import">Open reports</button><input hidden id="files" type="file" multiple accept=".json"></div><div id="classroom"></div>';
  modal(teacher?'Teacher dashboard':'Parent dashboard','Grown-ups · '+label,
   '<div class="actions"><button class="act alt" id="swap">'+(teacher?'Parent':'Teacher')+' view</button><button class="act alt" id="configure">'+(locked?'Remove PIN':'Set adult PIN')+'</button><button id="exitAdult" class="act">Back to play</button></div><div id="settings"></div>'+
   (teacher?classHtml:'')+
   '<h3 class="over">On this browser · '+label+'</h3><p class="note">Shared profiles combine learners. Use one browser profile per child. These counts include practice on the main MathSG site.</p>'+
   '<div class="stats">'+codes.map(k=>'<div><b>'+total({rows},k)+'</b>'+title[k]+'</div>').join('')+'</div>'+
   '<div class="tip" id="tip"></div><div class="actions" id="try"></div>'+
   '<h3 class="over">Practice by page</h3><div id="results"></div><div id="questions"></div>'+
   '<h3 class="over">Remembering over time</h3><p>Each check uses the first marked response on that page after the interval. Only a new question solved at the first attempt counts as fresh evidence. One check cannot establish mastery.</p><div id="retention"></div>'+
   '<h3 class="over">Missions · '+missions.filter(m=>m.wins).length+' / 5 won</h3><div id="activityLog"></div><h3 class="over">Island trail · '+beacons+' / 5 lit</h3><div id="trail"></div>'+
   '<p class="note">One stamp for solving a question on a page, a flower for finishing all its marked questions and a cup for three first-try solves there. Self-checks are separate. Adventure rewards are for encouragement.</p>'+
   '<h3 class="over">Share this browser’s report</h3><p>Use a unique nickname or class code. The file contains this level’s mission activity, topic counts, dated checks and beacon total. Share it privately.</p>'+
   '<div class="actions"><input id="alias" maxlength="24" placeholder="Learner code" aria-label="Learner code"><button class="act" id="export">Save report</button><button class="act alt" id="print">Print</button></div>');
  $('exitAdult').onclick=()=>$('sheet').close();
  $('swap').onclick=()=>report(teacher?'parent':'teacher');
  $('configure').onclick=()=>{
   const host=$('settings');
   host.innerHTML='<p class="note">This optional PIN only discourages casual access in this browser. It does not encrypt results or verify who is using the device. Keep it safe. There is no account recovery.</p>'+
    (locked?'':pin+' <input type="password" maxlength="8" inputmode="numeric" autocomplete="off" id="repeat" placeholder="Repeat PIN" aria-label="Repeat PIN">')+
    '<button class="act" id="confirmPin">'+(locked?'Confirm removal':'Save PIN')+'</button><div id="pinStatus" role="status"></div>';
   $('confirmPin').onclick=async()=>{
    const note=$('pinStatus');
    try{
     if(locked)localStorage.removeItem(lockKey);
     else{
      const code=$('pin').value;
      if(!/^\d{4,8}$/.test(code)||code!==$('repeat').value){note.textContent='Enter the same 4 to 8 digits twice.';return}
      const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)));
      const hash=await derive(code,salt);
      if(!note.isConnected||!$('sheet').open)return;
      localStorage.setItem(lockKey,JSON.stringify({salt,hash}))
     }
     $('sheet').close()
    }catch{note.textContent='This browser could not change the PIN.'}
   }
  };
  if(teacher)classroom(levels,titles);
  const due=rows.filter(r=>dueCheck(r));
  const target=due[0]||priority;
  $('tip').textContent=target?(due.length?'Due for a memory check. Pick a fresh question from '+titles.get(target.id)+'.':titles.get(target.id)+' — '+advice(target)):'Choose an island or a topic to begin. Results appear after a marked response.';
  if(target)$('try').append(button('Practise together',()=>lesson(target.id),'act'));
  missionTable($('activityLog'),level,missions);
  table($('trail'),['Island','Practice solved','Beacon'],route.map((id,i)=>[places[i],score(id).done,lit(id)?'Lit':'Pending']));
  describeChecks($('retention'),rows,titles,Date.now());
  function drill(r){
   const parent=$('questions');parent.replaceChildren();
   const h=document.createElement('h4');h.textContent=titles.get(r.id);parent.append(h);
   const items=questions(r.id).flatMap((q,i)=>{
    const rec=records[r.id]?.[q];if(!rec)return [];
    const item=log.history?.[r.id]?.items?.[q];
    const reason=reasons[item?.reason]||({wrong:'Review the response',nearly:'Check the form',shown:'Opened solution'}[rec.first])||'—';
    return [[i+1,title[rec.status],rec.tries||0,reason,item?.at?fmt(item.at):'—']]
   });
   table(parent,['Item','Result','Wrong tries','Review cue','Last seen here'],items);
   parent.append(button('Open page',()=>lesson(r.id),'act alt'));
   parent.scrollIntoView({block:'nearest'})
  }
  if(rows.length){
   $('results').append('Select a page to inspect individual questions.');
   table($('results'),['Page','First','Retry / help','Shown only','Trying'],rows.map(r=>[button(titles.get(r.id),()=>drill(r)),r.first,r.later,r.shown,r.tried]))
  }else $('results').textContent='No marked practice yet.';
  $('alias').value=log.alias||'';
  $('export').onclick=()=>{
   const code=$('alias').value.trim();if(!code){$('alias').focus();$('alias').placeholder='Enter a code first';return}
   log.alias=code;save();
   const now=new Date(),obj={format:'Lionlight 2',code,date:now.toISOString(),level,beacons,rows,missions};
   const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:'application/json'}));a.download='MathSG-'+code.replace(/[^a-z0-9_-]/gi,'_')+'-'+level+'-'+now.toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
  };
  $('print').onclick=()=>window.print()
 }
}
