import {leoFace} from '../js/art.js';
import {SUMMARY} from '../js/content/summary.js';
import {UNITS as p1} from '../js/content/p1/catalog.js';
import {UNITS as p2} from '../js/content/p2/catalog.js';
import {UNITS as p3} from '../js/content/p3/catalog.js';
import {UNITS as p4} from '../js/content/catalog.js';
import {UNITS as p5} from '../js/content/p5/catalog.js';
import {UNITS as p6} from '../js/content/p6/catalog.js';
import {UNITS as s1} from '../js/content/s1/catalog.js';
import {UNITS as s2} from '../js/content/s2/catalog.js';
import {UNITS as s3} from '../js/content/s3/catalog.js';
const routes={
  "p1": "p1L1 p1L5 p1L3 p1t01 p1L2",
  "p2": "p2L1 p2L6 p2L3 p2t18 p2L7",
  "p3": "p3L5 p3L3 p3S3 p3L4 p3L1",
  "p4": "L1 L3 L2 t10 L4",
  "p5": "p5L4 p5L2 p5L1 p5S1 p5L3",
  "p6": "p6L5 p6L2 p6L1 p6S2 p6L4",
  "s1": "s1E4 s1E1 s1E5 s1E2 s1t22",
  "s2": "s2E5 s2E4 s2E1 s2t15 s2t01",
  "s3": "s3t03 s3E3 s3E4 s3E1 s3t04"
};
const levels={p1,p2,p3,p4,p5,p6,s1,s2,s3};
const pages=Object.values(levels).flatMap(units=>units.flatMap(u=>u.topics));
const titles=new Map(pages.map(t=>[t.id,t.title]));
const districts=['Hawker Quay','Lantern Lane','Sky Gardens','Heartland Hill','Flyer Pier'];
const $=id=>document.getElementById(id);
const icons={
 book:'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2z M9 3v16M15 5v16',
 chart:'M4 20V10h4v10zm6 0V4h4v16zm6 0v-7h4v7z',
 star:'M12 2l3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5 1.2-7-5-5 7-1z',
 home:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M16 8l-2.5 5.5L8 16l2.5-5.5z',
 arrow:'M4 12h16m-6-6 6 6-6 6',check:'M4 12l5 5L20 6'
};
function icon(n){return '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" fill="'+(n==='star'?'currentColor':'none')+'"><path d="'+icons[n]+'"/></svg>'}
function action(id,label,style=''){return '<button class="act '+style+'" id="'+id+'">'+label+'</button>'}
function read(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
const key='mathsg:lionlight:1',base='sgctmath:v1';
let log=read(key),records=read(base),saved=true;
function save(){try{localStorage.setItem(key,JSON.stringify(log))}catch{saved=false;toast('Storage unavailable. Keep this tab open to play.')}}
const label=l=>l[0]==='p'?'Primary '+l[1]:'Secondary '+l[1];
let level=Object.hasOwn(routes,log.level)?log.level:'p4',island=-1,value=0,world,notice,lessonId,lessonIsland=-1;
const sheet=$('sheet'),inside=$('inside');
$('treasure').onclick=()=>{
 if(island<0)return;
 log.stars??={};log.stars[route()[island]]=true;save();render();
 toast(route().every(id=>log.stars[id])?'All five hidden stars found!':'A hidden star for Leo!')
};
const route=()=>routes[level].split(' ');
const gate=(id)=>log.gates?.[id]?.opened;
const score=(id,data=records)=>{
 const ids=SUMMARY[id][0].split(' ').filter(Boolean);
 const out={id,total:ids.length,first:0,later:0,tried:0,shown:0,done:0};
 for(const q of ids){let s=data[id]?.[q]?.status;if(['first','later','tried','shown'].includes(s))out[s]++}
 out.done=out.first+out.later;return out
};
const goal=id=>Math.min(2,score(id).total);
const lit=id=>!!gate(id)&&score(id).done>=goal(id);
const count=()=>route().filter(lit).length;
function toast(msg){clearTimeout(notice);$('message').textContent=msg;notice=setTimeout(()=>$('message').textContent='',3600)}
$('logo').innerHTML=leoFace('teach');
$('book').innerHTML=icon('book')+'<span>Topic atlas</span>';
$('report').innerHTML=icon('chart')+'<span>Progress</span>';
$('home').innerHTML=icon('home');
$('level').innerHTML=Object.keys(routes).map(l=>'<option value="'+l+'">'+l.toUpperCase()+'</option>').join('');
$('level').value=level;
$('level').onchange=e=>{level=log.level=e.target.value;save();visit(-1);toast(label(level)+' · Your new island trail')};
const pins=districts.map((d,i)=>{let b=document.createElement('button');b.onclick=()=>visit(i);$('pins').append(b);return b});
function puzzle(i){
 const band=level[0]==='s'?2:+level[1]>2?1:0;
 return [
 [['The stalls need 8 lamps. They have 3. Add the rest.',5],['Hang 3 red lamps and 4 gold ones. How many in all?',7],['Each of the 3 big trees needs one light. How many lights?',3],['Six lamps are on. Two go out. How many are still on?',4],['Continue the pattern. 2, 4, 6, …',8]],
 [['Three stalls need 4 lamps each. Six are up. Add the rest.',6],['Set one lamp every 2 m along a 12 m lane, including both ends.',7],['One quarter of 32 flowers need lights. How many?',8],['Three blocks share 27 lamps equally. How many per block?',9],['A third of 12 cabins are lit. How many are lit?',4]],
 [['Each lamp costs $3. With a $4 fee, the bill is $25. How many lamps?',7],['A square of lights has 3 on each side. Count each corner only once.',8],['Set the positive value of x if x² + 2x = 35.',5],['A cable rises 6 m over 8 m horizontally. Set its length in metres.',10],['How many 60° turns make one revolution?',6]]
 ][band][i]
}
function visit(i){
 toast('');island=i;value=i<0?0:gate(route()[i])?puzzle(i)[1]:0;
 world?.go(i);render();if(i>=0&&world&&!log.stars?.[route()[i]])toast('Bonus · Drag to find the star behind the landmark!')
}
function render(){
 const ids=route(),lights=ids.map(lit),n=count(),next=lights.indexOf(false),won=n===5;
 const stars=ids.filter(id=>log.stars?.[id]).length;
 $('counter').innerHTML=icon('star')+n+' / 5 beacons'+(stars?' · '+stars+'★':'');
 const seeking=island>=0&&!log.stars?.[ids[island]];
 $('treasure').dataset.ready=seeking?'yes':'';
 $('treasure').hidden=true;
 const preview=$('preview');preview.hidden=!!world||island<0;
 if(!preview.hidden)preview.innerHTML=districts[island]+'<b>'+('●'.repeat(value)||'○')+'</b>';
 if(seeking&&!world&&$('bay').classList.contains('flat')){$('treasure').hidden=false;$('treasure').style.cssText='left:50%;top:29%'}
 
 pins.forEach((p,i)=>{p.className='pin'+(lights[i]?' lit':i===next?' next':'');p.innerHTML='<b>'+(lights[i]?icon('check'):i+1)+'</b>'+districts[i];p.hidden=island>=0});
 world?.state(lights,island,value,won);
 const dock=$('dock');
 if(island<0){
 dock.innerHTML='<div id="friend">'+leoFace('happy')+'</div><div class="copy"><small>'+label(level)+' · '+(won?'Festival night':'Leo’s island trail')+'</small><strong>'+(won?'You lit the whole bay!':n?'Keep the lights coming!':'Light up the bay!')+'</strong>'+(won?'Try another level or explore more topics.':n?'Next stop · '+districts[next]:'Help Leo wake all five beacons.')+'</div>'+action('start',(won?'Explore':n?'Continue':'Start quest')+' '+icon('arrow'),'gold');
 $('start').onclick=()=>won?atlas():visit(next);return
 }
 const id=ids[island],problem=puzzle(island),opened=gate(id),done=lights[island],s=score(id);
 const line=opened?(done?'Beacon lit! '+s.done+' solved on this page.':titles.get(id).replace(/^(Maths in Life|Investigation): /,'')):problem[0];
 dock.innerHTML=action('back',icon('book'),'alt step')+'<div class="copy"><small>'+districts[island]+' · '+(opened?'MathSG · '+Math.min(s.done,goal(id))+'/'+goal(id):'Set the lights')+'</small><strong>'+line+'</strong></div><div class="actions">'+(opened?((done?action('more','Practise','alt'):'')+action('run',done?(won?'Festival':'Next island'):'Play '+icon('arrow'),'gold')):'<div class="meter">'+action('dec','−','alt step')+'<output id="num" aria-live="polite">'+value+'</output>'+action('inc','+','alt step')+'</div>'+action('check','Check','gold'))+'</div>';
 $('back').ariaLabel='Back to bay';$('back').onclick=()=>visit(-1);
 if(!opened){
 function adjust(d){value=Math.max(0,Math.min(10,value+d));$('num').textContent=value;if(!preview.hidden)preview.querySelector('b').textContent='●'.repeat(value)||'○';world?.state(lights,island,value,won)}
 $('dec').ariaLabel='Remove a light';$('inc').ariaLabel='Add a light';$('dec').onclick=()=>adjust(-1);$('inc').onclick=()=>adjust(1);
 $('check').onclick=()=>{log.gates??={};let g=log.gates[id]??={attempts:0};g.attempts++;
 if(value===problem[1]){g.opened=Date.now();render();toast(lit(id)?'Beacon lit!':'Lights ready! Solve two practice questions.')}
 else toast(value<problem[1]?'You need more lights. Try again.':'Too many lights. Take some away.');
 save()};
 }else{
 $('run').onclick=()=>done?visit(won?-1:next):lesson(id,island);
 if(done)$('more').onclick=()=>lesson(id,island)
 }
}
function modal(title,tag,html,reader=false){
 sheet.classList.toggle('reading',reader);$('heading').textContent=title;$('eyebrow').textContent=tag;inside.innerHTML=html;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;$('close').focus({preventScroll:true})
}
$('close').onclick=()=>sheet.close();
sheet.onclose=()=>{lessonId=null;inside.replaceChildren();render()};
sheet.addEventListener('click',e=>{if(e.target===sheet&&e.target.getBoundingClientRect().left>e.clientX)sheet.close()});
function sync(){
 let data=read(base);
 if(lessonId&&JSON.stringify(records[lessonId])!==JSON.stringify(data[lessonId])){
 log.dates??={};log.dates[lessonId]=Date.now();save()
 }
 records=data;if(lessonId)lessonHeader()
}
addEventListener('storage',e=>{if(e.key===base||!e.key){sync();if(!sheet.open&&island<0)render()}});
addEventListener('focus',()=>{sync();if(!sheet.open&&island<0)render()});
function lessonHeader(){
 const s=score(lessonId),quest=lessonIsland>=0,ready=quest&&lit(lessonId);
 $('eyebrow').textContent=(quest?districts[lessonIsland]+' · ':'')+(ready?'Beacon lit!':quest?'Solve '+goal(lessonId)+' · '+Math.min(s.done,goal(lessonId))+' done':s.done+' / '+s.total+' solved');
 $('return').innerHTML=ready?'Collect '+icon('star'):quest?'Back to island':'Back to atlas';
 $('return').classList.toggle('gold',ready)
}
function lesson(id,i=-1){
 lessonId=id;lessonIsland=i;
 modal(titles.get(id),'MathSG','<div class="actions">'+action('jump','Go to practice')+action('read','Learn','alt')+action('return','Return','alt')+'</div><iframe title="MathSG activity" id="activity"></iframe>',true);
 const frame=$('activity');
 frame.onload=()=>{
 try{const doc=frame.contentDocument;
 let style=doc.createElement('style');style.textContent='.topbar,.foot,.skip,.crumbs,#resetT{display:none!important}main{padding-top:10px!important}';doc.head.append(style);
 doc.addEventListener('keydown',e=>{if(e.key==='Escape')sheet.close()});
 doc.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash.startsWith('#/')){e.preventDefault();if(titles.has(a.hash.slice(4)))lesson(a.hash.slice(4));else returnFromLesson()}},true);
 }catch{toast('Open the full lesson from the topic atlas.')}
 };
 frame.src='../#/t/'+id;
 $('read').onclick=()=>frame.contentWindow.scrollTo(0,0);
 $('jump').onclick=()=>{
 let doc=frame.contentDocument;
 const q=[...doc.querySelectorAll('.q')].find(el=>SUMMARY[id][0].split(' ').includes(el.id.slice(2))&&!['first','later'].includes(records[id]?.[el.id.slice(2)]?.status));
 let dest=q||doc.getElementById('practice')||doc.querySelector('.q');
 if(dest)dest.scrollIntoView({block:'start'});else $('eyebrow').textContent='Loading activity… Try again shortly.'
 };
 $('return').onclick=returnFromLesson;lessonHeader()
}
function returnFromLesson(){
 sync();const i=lessonIsland,cleared=i>=0&&lit(lessonId);lessonId=null;
 if(i<0){atlas();return}
 sheet.close();if(cleared){visit(-1);toast(count()===5?'Festival night! All five beacons are glowing.':districts[i]+' is shining!')}
}
let query='';
function atlas(){
 lessonId=null;
 modal('Topic atlas',label(level)+' · '+levels[level].flatMap(u=>u.topics).length+' pages','<input type="search" id="search" placeholder="Find a topic in this level" aria-label="Search topics"><div id="list"></div>');
 const search=$('search');search.value=query;
 function show(){
 query=search.value;let list=$('list');list.replaceChildren();
 for(const u of levels[level]){
 const matches=u.topics.filter(t=>(u.title+' '+(u.chapter||'')+' '+t.title).toLowerCase().includes(query.toLowerCase().trim()));if(!matches.length)continue;
 const h=document.createElement('h3');h.className='over';h.textContent=u.chapter||u.title;list.append(h);
 for(const t of matches){let s=score(t.id);let b=document.createElement('button');b.className='line';
 b.innerHTML='<span class="badge '+(s.done?'ok':'')+'">'+(s.done?icon('check'):icon('book'))+'</span><span></span><small>'+s.done+' / '+s.total+'</small>';b.children[1].textContent=t.title;
 b.onclick=()=>lesson(t.id);list.append(b)}
 }if(!list.children.length)list.textContent='No matches. Try a shorter word.'
 }
 search.oninput=show;show()
}
function report(){
 sync();
 const ids=levels[level].flatMap(u=>u.topics.map(t=>t.id));
 const rows=ids.map(id=>score(id)).filter(s=>s.done+s.tried+s.shown);
 const total=field=>rows.reduce((v,r)=>v+r[field],0);
 const first=total('first'),later=total('later'),open=total('shown'),tried=total('tried');
 const priority=[...rows].sort((a,b)=>b.shown+b.tried-a.shown-a.tried||b.later-a.later)[0];
 const review=priority&&(priority.shown+priority.tried+priority.later)>0;
 const stats=[[first,'First try'],[later,'After help or retry'],[open,'Solution only'],[tried,'Still trying']];
 modal('Learning progress','Parents & teachers · '+label(level),
 '<p class="note">This browser · '+label(level)+' · '+count()+' of 5 beacons lit. Includes work from the main MathSG site. Shared browsers combine learners.</p>'+
 '<div class="stats">'+stats.map(([v,n])=>'<div><b>'+v+'</b>'+n+'</div>').join('')+'</div>'+
 '<div class="tip" id="tip"></div><h3 class="over">Island trail</h3><div id="trail"></div>'+
 '<h3 class="over">Activity by topic</h3><div id="results"></div>'+
 '<p class="note">Counts are distinct marked questions. First try means correct without help on the first attempt. Self-checked proofs and island puzzles are separate. A lit beacon records two solves and the light puzzle. It does not certify mastery.</p>'+
 '<h3 class="over">Share a snapshot</h3><p class="note">Use a class code or nickname, without a real name. Share the downloaded file privately with a teacher. Nothing is uploaded automatically.</p>'+
 '<div class="actions"><input id="alias" maxlength="24" placeholder="Learner code" aria-label="Learner code">'+action('export','Save report')+action('print','Print','alt')+'</div>'+
 '<h3 class="over">Teacher view</h3><p class="note">Choose one or more saved reports to compare learners or dates. Imported results stay in this view until you close it.</p><div class="actions">'+action('import','Open reports','alt')+'<input hidden id="files" type="file" multiple accept=".json"></div><div id="classroom"></div>');
 $('tip').textContent=!rows.length?'Start an island quest or choose a topic. Results appear here after the first attempt.':review?'Revisit “'+titles.get(priority.id)+'”. Ask the learner to explain one step, then try a similar question without help.':'Ask the learner to explain a solution from “'+titles.get(priority.id)+'” and try a new example tomorrow.';
 const trail=route().map((id,i)=>[districts[i],gate(id)?'✓':'—',log.gates?.[id]?.attempts||0,score(id).done,lit(id)?'Lit':'Pending']);
 function table(parent,headers,entries){
 const wrap=document.createElement('div');wrap.className='scroll';const t=document.createElement('table');t.className='scores';
 let h=t.createTHead().insertRow();for(const v of headers){let th=document.createElement('th');th.textContent=v;h.append(th)}
 let b=t.createTBody();for(const row of entries){let tr=b.insertRow();for(const v of row){let td=tr.insertCell();if(v instanceof Node)td.append(v);else td.textContent=v}}
 wrap.append(t);parent.append(wrap)
 }
 table($('trail'),['Island','Puzzle','Tries','Solved','Beacon'],trail);
 function detail(parent,data,clickable){
 table(parent,['Topic','First','Retry / help','Shown only','Trying'],data.map(r=>{
 let a=titles.get(r.id);if(clickable){let b=document.createElement('button');b.textContent=a;b.onclick=()=>lesson(r.id);a=b;
 const stamp=log.dates?.[r.id];if(stamp){let d=document.createElement('div');d.className='note';d.textContent='Last played here · '+new Date(stamp).toLocaleDateString('en-SG');b.append(d)}}
 return [a,r.first,r.later,r.shown,r.tried]}))
 }
 if(rows.length)detail($('results'),rows,true);else $('results').textContent='No attempts yet for this level.';
 $('alias').value=log.alias||'';
 $('export').onclick=()=>{
 const code=$('alias').value.trim();if(!code){$('alias').focus();$('alias').placeholder='Enter a code first';return}
 log.alias=code;save();
 const now=new Date(),obj={format:'Lionlight 1',code,date:now.toISOString(),level,beacons:count(),rows};
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(obj)],{type:'application/json'}));a.download='MathSG-'+code.replace(/[^a-z0-9_-]/gi,'_')+'-'+level+'-'+now.toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
 };
 $('print').onclick=()=>window.print();
 $('import').onclick=()=>$('files').click();
 $('files').onchange=async e=>{
 const host=$('classroom');host.replaceChildren();let data=[],bad=0;
 for(let file of e.target.files){try{
 if(file.size>100000)throw Error();
 const r=JSON.parse(await file.text());
 if(r.format!=='Lionlight 1'||typeof r.code!=='string'||r.code.length>24||!Object.hasOwn(levels,r.level)||!Number.isFinite(Date.parse(r.date))||!Number.isInteger(r.beacons)||r.beacons<0||r.beacons>5||!Array.isArray(r.rows))throw Error();
 let valid=new Set(levels[r.level].flatMap(u=>u.topics.map(t=>t.id)));
 for(const s of r.rows){if(!valid.delete(s.id)||![s.first,s.later,s.shown,s.tried].every(n=>Number.isInteger(n)&&n>=0)||s.first+s.later+s.shown+s.tried>score(s.id).total)throw Error()}
 data.push(r)
 }catch{bad++}}
 host.textContent=data.length+' snapshots loaded. '+(bad?bad+' invalid files skipped.':'Select a code for detail.');
 const sub=document.createElement('div');
 table(host,['Code','Level','Date','First','Help / retry','Unsolved','Lit'],data.sort((a,b)=>a.code.localeCompare(b.code)||Date.parse(a.date)-Date.parse(b.date)).map(r=>{
 let b=document.createElement('button');b.textContent=r.code;
 b.onclick=()=>{sub.textContent=r.code+' · '+new Date(r.date).toLocaleString('en-SG');detail(sub,r.rows,false)};
 let sum=k=>r.rows.reduce((v,s)=>v+s[k],0);return [b,r.level.toUpperCase(),new Date(r.date).toLocaleDateString('en-SG'),sum('first'),sum('later'),sum('shown')+sum('tried'),r.beacons+'/5']
 }));host.append(sub)
 }
}
$('info').onclick=()=>modal('Explore Lionlight Bay','MathSG Playground',
 '<p>Leo’s lighthouse is waiting for five signals. Choose your school level and tap an island. You can visit in any order.</p><ol><li>Use + and − to set the number of golden lights, then check.</li><li>Open the MathSG lesson. Explore the example or jump to practice. Solve two different marked questions to light the beacon. Earlier solves count too.</li><li>Collect the beacon and return to the map. All five unlock festival night.</li></ol><p>Find the five hidden stars by rotating each island to look behind its landmark. Tap the star to collect it. Stars are optional and separate from your lesson results.</p><p>Drag to rotate, use + and − to zoom, or press the arrow keys to turn. Press Escape to return. Use the atlas for any topic in your level.</p><p class="note">Progress saves in this browser only. Use a separate browser profile for each learner. Select Progress to save or compare reports.</p><a href="../">Visit SG Maths Thinkers</a>');
$('report').onclick=report;$('book').onclick=()=>{query='';atlas()};
$('brand').onclick=$('home').onclick=()=>visit(-1);
$('plus').onclick=()=>world?.magnify(1.2);$('minus').onclick=()=>world?.magnify(.83);
document.addEventListener('keydown',e=>{
 if(sheet.open||e.target.matches('select,input'))return;
 if(e.key==='Escape')visit(-1);
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')world?.turn(e.key==='ArrowLeft'?-.19:.19)
});
render();save();
import('./world.js').then(({createWorld})=>{
 world=createWorld($('sea'),pins,visit);if(island>=0)world.go(island);render()
}).catch(err=>{console.warn(err);$('bay').classList.add('flat');toast('Using the island list. All quests are available.');render()});

