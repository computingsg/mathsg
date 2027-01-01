import {games,play} from './missions.js?v=5';
import {years,hex} from './years.js?v=5';
import {stats,observe,overview,watchLesson} from './progress.js?v=2';
import {journal,picture,silence} from './journey.js?v=5';
import {adults} from './adults.js?v=5';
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
const districts=[];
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
let level=Object.hasOwn(routes,log.level)?log.level:'p4',island=-1,session,world,notice,lessonId,lessonIsland=-1;
const sheet=$('sheet'),inside=$('inside');
$('treasure').onclick=()=>{
 if(island<0)return;
 log.stars??={};log.stars[route()[island]]=true;save();render();
 toast(route().every(id=>log.stars[id])?'All five hidden stars found!':'A hidden star for Leo!')
};
const route=()=>routes[level].split(' ');
const gate=(id)=>log.gates?.[id]?.opened;
const score=(id,data=records)=>stats(id,data);
const summary=()=>overview(levels[level],route(),records,log);
let watcher,backTo,entered;
const goal=id=>Math.min(2,score(id).total);
const lit=id=>!!gate(id)&&score(id).done>=goal(id);
const count=()=>route().filter(lit).length;
function toast(msg){clearTimeout(notice);$('message').textContent=msg;notice=setTimeout(()=>$('message').textContent='',3600)}
$('logo').innerHTML=leoFace('teach');
$('book').innerHTML=icon('book')+'<span>Topic atlas</span>';
$('report').innerHTML=picture('people')+'<span>Grown-ups</span>';
$('passport').innerHTML=picture('stamp')+'<span>My passport</span>';
$('home').innerHTML=icon('home');
$('level').innerHTML=Object.keys(routes).map(l=>'<option value="'+l+'">'+l.toUpperCase()+'</option>').join('');
$('level').value=level;
function chooseYear(next,announce=false){
 level=log.level=next;$('level').value=next;
 const y=years[next];
 districts.splice(0,districts.length,...y.places);
 document.body.dataset.year=next;
 for(const [key,n] of Object.entries({deep:y.ink,mint:y.accent,gold:y.gold,low:y.low,high:y.high,glint:y.glint}))
  document.body.style.setProperty('--'+key,hex(n));
 $('region').textContent=y.name;
 $('tagline').textContent=label(next)+' · MathSG';
 $('brand').ariaLabel=label(next)+' · '+y.name+' home';
 $('sea').ariaLabel=y.name+' · 3D map. Drag to turn, scroll to zoom, or use the island buttons.';
 document.title=y.name+' · '+label(next)+' · MathSG Playground';
 world?.changeYear(y);
 if(announce){
  save();visit(-1);
  $('message').textContent='';
  const greeting=$('arrive');
  greeting.textContent=label(next)+' · '+y.name;
  if(greeting.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
   greeting.getAnimations().forEach(a=>a.cancel());
   greeting.animate([{opacity:0,transform:'translateY(15px) scale(.94)'},{opacity:1,transform:'none',offset:.18},{opacity:1,offset:.69},{opacity:0,transform:'translateY(-18px)'}],{duration:1750});
   $('sea').animate([{opacity:.35},{opacity:1}],{duration:470})
  }else toast(greeting.textContent)
 }
}
chooseYear(level);
$('level').onchange=e=>chooseYear(e.target.value,true);
const pins=districts.map((d,i)=>{let b=document.createElement('button');b.onclick=()=>visit(i);$('pins').append(b);return b});
const cleared=id=>!!log.gates?.[id]?.adventure?.won;
function endGame(){
 session?.stop();session=null;$('bay').classList.remove('playing')
}
function visit(i,explore=false){
 endGame();toast('');$('arrive').getAnimations?.().forEach(a=>a.cancel());island=i;
 world?.go(i);render();
 if(i<0)return;
 if(explore){if(world&&!log.stars?.[route()[i]])toast('Drag to look for a hidden star!');return}
 const id=route()[i];
 $('bay').classList.add('playing');
 const note=(event,moves)=>{
  const g=((log.gates??={})[id]??={attempts:0});
  const a=g.adventure??={runs:0,retries:0,hints:0};
  if(event==='start')a.runs++;
  if(event==='retry')a.retries++;
  if(event==='hint')a.hints++;
  if(event==='won'){
   a.won=Date.now();a.wins=(a.wins||0)+1;g.opened??=a.won;
   a.best=Math.min(a.best||Infinity,moves)
  }
  save()
 };
 session=play({level,index:i,host:$('mission'),voice:log.leoVoice,lit:()=>lit(id),paint:(...args)=>{if(world){world.play(...args);return true}return false},
  record:note,exit:look=>visit(look?i:-1,look),again:()=>visit(i),
  finish:()=>{const next=route().findIndex(q=>!cleared(q));visit(i<4?i+1:next)},
  practice:()=>{endGame();render();lesson(id,i)}
 })
}
function render(){
 const ids=route(),lights=ids.map(lit),n=count(),next=lights.indexOf(false),won=n===5;
 const stars=ids.filter(id=>log.stars?.[id]).length;
 const m=summary(),wins=ids.filter(cleared).length;
 $('counter').innerHTML='<b>My Adventure</b><span>'+wins+'/5 missions</span><span>'+icon('star')+n+'/5 beacons'+(stars?' · '+stars+' hidden':'')+'</span><span>'+picture('stamp')+m.stamps+'/'+m.total+' stamps</span>';
 world?.grow(m);
 $('bay').classList.toggle('near',island>=0);
 const seeking=island>=0&&!log.stars?.[ids[island]];
 $('treasure').dataset.ready=seeking?'yes':'';
 $('treasure').hidden=true;
 const preview=$('preview');preview.hidden=!!world||island<0;
 if(!preview.hidden)preview.textContent=districts[island];
 if(seeking&&!world&&$('bay').classList.contains('flat')){$('treasure').hidden=false;$('treasure').style.cssText='left:50%;top:29%'}
 
 const fresh=ids.findIndex(q=>!cleared(q));
 pins.forEach((p,i)=>{
  const clear=cleared(ids[i]);
  p.className='pin'+(lights[i]?' lit':i===fresh?' next':'');
  p.innerHTML='<b>'+(lights[i]?icon('star'):clear?icon('check'):i+1)+'</b>'+districts[i];
  p.hidden=island>=0
 });
 world?.state(lights,won,ids.map(cleared));
 const dock=$('dock');
 if(island<0){
  const y=years[level],nextLevel=Object.keys(years)[y.index+1];
  const line=fresh<0?(won?'All five beacons are shining!':'Five missions won! Practise to light the beacons.'):wins?'Next mission · '+districts[fresh]:games[level][1];
  dock.innerHTML='<div id="friend">'+leoFace('happy')+'</div><div class="copy"><small>'+label(level)+' · '+(won?'Festival night':games[level][0])+'</small><strong>'+y.name+'</strong>'+line+'</div>'+action('start',(fresh<0?(won?'Replay':'Practise'):wins?'Continue':'Start quest')+' '+icon('arrow'),'gold')+((won||fresh<0)&&nextLevel?action('travelTo','Visit '+nextLevel.toUpperCase(),'alt'):'');
  $('start').onclick=()=>fresh>=0?visit(fresh):won?visit(0):(visit(next,true),lesson(ids[next],next));
  if($('travelTo'))$('travelTo').onclick=()=>chooseYear(nextLevel,true);
  return
 }
 const id=ids[island],done=lights[island],s=score(id);
 dock.innerHTML=action('back','‹ Map','alt')+'<div class="copy"><small>'+level.toUpperCase()+' · '+districts[island]+'</small><strong>'+games[level][0]+'</strong>'+(done?'Beacon lit!':gate(id)?Math.min(goal(id),s.done)+' / '+goal(id)+' practice questions solved':'Win the mission to unlock the beacon.')+'</div><div class="actions">'+action('reenter',cleared(id)?'Replay':'Play','gold')+action('run','Practise','alt')+'</div>';
 $('back').onclick=()=>visit(-1);
 $('reenter').onclick=()=>visit(island);
 $('run').onclick=()=>lesson(id,island)
}
function modal(title,tag,html,reader=false){
 if(session){endGame();render()}
 silence();watcher?.disconnect();watcher=null;
 if(!reader)lessonId=null;
 sheet.classList.toggle('isJournal',title==='My Maths Passport'||title==='My Adventure');
 sheet.classList.toggle('reading',reader);$('heading').textContent=title;$('eyebrow').textContent=tag;inside.innerHTML=html;
 if(!sheet.open)sheet.showModal();sheet.scrollTop=0;$('close').focus({preventScroll:true})
}
$('close').onclick=()=>sheet.close();
sheet.onclose=()=>{
 if(sheet.open)return;
 silence();watcher?.disconnect();watcher=null;lessonId=null;inside.replaceChildren();render();
 if(entered){
  const m=summary();
  if(m.flowers>entered.flowers)toast('You grew a flower! Open My Adventure to see it.');
  else if(m.stamps>entered.stamps)toast('You earned a new passport stamp!');
  else if(m.started>entered.started)toast('A new tree is growing in your bay!');
  entered=null
 }
};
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
 $('return').innerHTML=ready?'Collect '+icon('star'):quest?'Back to island':backTo?'My progress':'Back to atlas';
 $('return').classList.toggle('gold',ready)
}
function lesson(id,i=-1,back=null){
 entered??=summary();backTo=back;
 lessonId=id;lessonIsland=i;
 modal(titles.get(id),'MathSG','<div class="actions">'+action('jump','Go to practice')+action('read','Learn','alt')+action('return','Return','alt')+'</div><iframe title="MathSG activity" id="activity"></iframe>',true);
 const frame=$('activity');
 const prior=new Set(Object.keys(records[id]||{}));
 frame.onload=()=>{
 try{const doc=frame.contentDocument;
 watcher?.disconnect();
 watcher=watchLesson(doc,id,(q,result,reason)=>{
  if(id!==lessonId||!frame.isConnected)return;
  observe(log,id,q,result,reason,!prior.has(q));prior.add(q);save();sync()
 });
 let style=doc.createElement('style');style.textContent='.topbar,.foot,.skip,.crumbs,#resetT{display:none!important}main{padding-top:10px!important}';doc.head.append(style);
 doc.addEventListener('keydown',e=>{if(e.key==='Escape')sheet.close()});
 doc.addEventListener('click',e=>{let a=e.target.closest('a');if(a&&a.hash.startsWith('#/')){e.preventDefault();if(titles.has(a.hash.slice(4)))lesson(a.hash.slice(4),-1,backTo);else returnFromLesson()}},true);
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
 if(i<0){if(backTo)backTo();else atlas();return}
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
const openJournal=journal({get:()=>({level,units:levels[level],route:route(),records,lit,label:label(level),region:years[level].name}),modal,lesson,atlas:()=>{query='';atlas()},visit,places:districts,save,log});
$('counter').onclick=()=>{sync();openJournal()};
$('passport').onclick=()=>{sync();openJournal('passport')};
function report(){
 sync();
 adults({modal,levels,titles,level,label:label(level)+' · '+years[level].name,log,records,save,lesson,route:route(),lit,places:districts,score,read})
}
$('info').onclick=()=>modal('Explore '+years[level].name,label(level)+' · MathSG Playground',
 '<p>Leo’s lighthouse is waiting for five signals. Each school level has its own world and five missions. Change levels at the top of the map whenever you like. Your progress stays with each level. Tap an island to begin. You can visit in any order.</p><ol><li>Play '+games[level][0]+'. '+games[level][1]+' Tap Hint if you get stuck. A win puts a souvenir on the island. After a win, continue to the next mission or open practice. You can replay any mission.</li><li>Open the MathSG lesson. Explore the example or jump to practice. Solve two different marked questions to light the beacon. Earlier solves count too.</li><li>Collect the beacon and return to the map. All five unlock festival night.</li></ol><p>Choose Explore island during play. Find the five hidden stars by rotating each island to look behind its landmark. Tap the star to collect it. Stars are optional and separate from your lesson results.</p><p>Drag to rotate, use + and − to zoom, or press the arrow keys to turn. Press Escape to return. Use the atlas for any topic in your level.</p><p class="note">Progress saves in this browser only. Use a separate browser profile for each learner. Tap My Adventure to see how your islands grow. Open My Maths Passport for a page to try next. Parents and teachers can save or compare reports in Grown-ups.</p><a href="../">Visit SG Maths Thinkers</a>');
$('report').onclick=report;$('book').onclick=()=>{query='';atlas()};
$('brand').onclick=$('home').onclick=()=>visit(-1);
$('plus').onclick=()=>world?.magnify(1.2);$('minus').onclick=()=>world?.magnify(.83);
document.addEventListener('keydown',e=>{
 if(sheet.open)return;
 if(session){if(e.key==='Escape')visit(-1);return}
 if(e.target.matches('select,input'))return;
 if(e.key==='Escape')visit(-1);
 if(e.key==='ArrowLeft'||e.key==='ArrowRight')world?.turn(e.key==='ArrowLeft'?-.19:.19)
});
render();save();
import('./world.js?v=5').then(({createWorld})=>{
 world=createWorld($('sea'),pins,visit,years[level]);if(island>=0)world.go(island);render();session?.refresh()
}).catch(err=>{console.warn(err);$('bay').classList.add('flat');toast('Using the island list. All quests are available.');render()});
