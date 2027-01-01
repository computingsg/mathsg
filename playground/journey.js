import {leoFace} from '../js/art.js';
import {overview} from './progress.js?v=2';

const $=id=>document.getElementById(id);
const art={
 tree:'<path fill="#a06a41" d="M20 43l2-25h5l2 25z"/><path fill="#249466" d="M24 3C14 3 4 20 7 29q5 8 17 4 13 4 18-5C43 19 34 3 24 3Z"/><path fill="#a6da43" d="M24 4C12 7 9 21 14 24c8 6 20-4 16-15Z"/>',
 flower:'<path stroke="#198968" fill="#5cc35f" stroke-width="3" d="M24 45V20m0 22Q9 43 7 31q13 0 17 11Zm0 0q2-11 17-12-1 10-17 12Z"/>'+Array.from({length:6},(_,i)=>'<circle cx="24" cy="9" r="8" fill="#ef557b" transform="rotate('+60*i+' 24 19)"/>').join('')+'<circle cx="24" cy="19" r="7" fill="#ffdc59"/>',
 gem:'<path fill="#147acb" d="M3 18L12 6h24l9 12-21 25Z"/><path fill="#55d8ff" d="M3 18h42L36 6H12Z"/><path fill="#ecffff" d="M12 6l6 12 6-12zm12 0 7 12 5-12Z"/><path fill="#32b8ef" d="M18 18h13l-7 25Z"/>',
 cup:'<path stroke="#ca7605" fill="none" stroke-width="4" d="M15 10H4q1 17 16 13m13-13h11q0 15-17 13M24 25v14"/><path fill="#ffb52f" d="M10 5h28q0 25-14 25T10 5ZM14 36h20v6H14Z"/><path fill="#fff6b2" d="M24 8l3 5 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1Z"/>',
 stamp:'<rect x="6" y="4" width="36" height="40" rx="7" fill="#00786c"/><path stroke="#8aebca" stroke-width="2" d="M13 5v38M20 35h15"/><circle cx="28" cy="20" r="9" fill="#ffda5b"/><path d="M23 20l4 4 6-8" stroke="#754618" stroke-width="3" fill="none"/>',
 sound:'<path fill="currentColor" d="M4 18h9L26 7v34L13 30H4Z"/><path stroke="currentColor" fill="none" stroke-linecap="round" stroke-width="4" d="M32 17q6 7 0 14m6-21q11 14 0 28"/>',
 people:'<g fill="currentColor"><circle cx="17" cy="15" r="8"/><circle cx="34" cy="18" r="6"/><path d="M3 41q-1-16 14-16t14 16zm29-15q13-2 13 15H34q0-10-5-14Z"/></g>'
};
export const picture=k=>'<svg viewBox="0 0 48 48" width="38" height="38" aria-hidden="true">'+art[k]+'</svg>';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const short=t=>t.replace(/^(Investigation|Maths in Life|Maths Story): /,'');
const amount=(n,noun)=>n+' '+noun+(n===1?'':'s');
const gear=['Blue bow tie','Explorer cap','Flower badge','Golden crown'];
let talking,timeout;
const speech=window.speechSynthesis;
function markLine(i){
 document.querySelectorAll('.leoLine').forEach((el,j)=>el.classList.toggle('saying',j===i))
}
export function silence(){
 clearTimeout(timeout);
 const previous=talking;
 talking=null;
 if(previous?.voice)speech?.cancel();
 const btn=$('listen');
 if(btn){btn.innerHTML=picture('sound')+'Hear Leo';btn.setAttribute('aria-pressed','false')}
 $('sheet').classList.remove('talking');
 markLine(-1)
}
function speak(lines){
 if(talking){silence();return}
 const run=talking={};
 const note=$('voiceNote'),btn=$('listen');
 btn.innerHTML='■ Stop';btn.setAttribute('aria-pressed','true');note.textContent='';
 function captions(i){
  if(talking!==run)return;
  if(i===lines.length){silence();return}
  markLine(i);
  note.textContent='Voice unavailable. Follow the yellow words.';
  $('speakStatus').textContent=lines[i];
  timeout=setTimeout(()=>captions(i+1),Math.max(3000,lines[i].length*105))
 }
 function read(i,retry=false){
  if(talking!==run)return;
  if(i===lines.length){silence();return}
  if(!speech||!window.SpeechSynthesisUtterance)return captions(i);
  const voice=run.voice=new SpeechSynthesisUtterance((i?'':'Hi! I’m Leo. ')+lines[i]);
  const voices=speech.getVoices().filter(v=>/^en[-_]/i.test(v.lang)&&v.localService);
  const pick=voices.find(v=>v.lang==='en-SG')||voices.find(v=>/David|Daniel|Mark|Alex/.test(v.name))||voices[0];
  if(pick&&!retry)voice.voice=pick;
  voice.lang=retry?'en-US':pick?.lang||'en-SG';voice.rate=.89;voice.pitch=1.12;
  const current=()=>talking===run&&run.voice===voice;
  function fail(){
   if(!current())return;
   clearTimeout(timeout);run.voice=null;speech.cancel();
   if(!retry)read(i,true);
   else captions(i)
  }
  voice.onstart=()=>{
   if(!current())return;
   clearTimeout(timeout);timeout=setTimeout(fail,25000);
   $('sheet').classList.add('talking');markLine(i)
  };
  voice.onend=()=>{if(current()){clearTimeout(timeout);read(i+1,retry)}};
  voice.onerror=fail;
  timeout=setTimeout(fail,3600);
  try{speech.speak(voice)}catch{fail()}
 }
 read(0)
}
speech?.getVoices();
document.addEventListener('visibilitychange',()=>{if(document.hidden)silence()});
export function journal({get,modal,lesson,atlas,visit,places,save,log}){
 function open(mode='adventure',active=''){
  const {level,units,route,records,lit,label}=get();
  const m=overview(units,route,records,log);
  const pass=mode==='passport',young=/^p[123]$/.test(level);
  const lights=route.filter(lit).length;
  const next=m.next;
  const nextIsland=route.findIndex(id=>!lit(id));
  const target=pass?next:next?.due?next:nextIsland<0?next:null;
  const count=pass?'You have '+m.stamps+' of '+m.total+' stamps.':lights?'You lit '+lights+' of 5 beacons.':'Let’s light your first beacon!';
  const praise=!m.started?'Let’s grow your first tree!':!m.solves?'Your first tree is growing. Let’s try one together!':
   m.flowers===m.total?'Every page has a flower!':m.best.number?'You solved '+amount(m.best.number,'question')+' in '+m.best.name+'.':'Keep exploring!';
  const prompt=target?(target.due?'Let’s see what you remember. ':target.started?'Let’s keep going. ':'Let’s try ')+short(target.title):
   nextIsland>=0?'Let’s visit '+places[nextIsland]+'.':'Choose a page to play again.';
  const destination=target?'Try this page':nextIsland>=0?'Take me there':'Choose a page';
  const words=[count,praise,prompt];
  const nav='<div class="journalNav"><button id="adventureTab" aria-pressed="'+!pass+'">My Adventure</button><button id="passTab" aria-pressed="'+pass+'">My Maths Passport</button></div>';
  const intro='<div class="leoCard"><div class="leoPic">'+leoFace('happy')+'<button id="listen" aria-pressed="false">'+picture('sound')+'Hear Leo</button></div><div><h3 class="leoLine">'+count+'</h3><div class="leoLine">'+esc(praise)+'</div><div class="leoLine">'+esc(prompt)+'</div><button class="act gold" id="nextPage">'+destination+' →</button></div></div><div role="status" id="voiceNote"></div><div id="speakStatus" role="status" aria-atomic="true"></div>';
  const rewards=[['tree',m.started,'Trees','Try a question'],['flower',m.flowers,'Flowers','Finish a page'],['gem',m.crystals,'Crystals','Get one right on your first try'],['cup',m.cups,'Cups','Get three right on your first try on one page']];
  const strip='<div class="prizes">'+rewards.map(([k,n,title,tip])=>'<div>'+picture(k)+'<b>'+n+'</b>'+title+'<small>'+tip+'</small></div>').join('')+'</div>';
  modal(pass?'My Maths Passport':'My Adventure',label+' · Lionlight Bay',nav+intro+'<div id="journey"></div>');
  const j=$('journey');
  $('listen').onclick=()=>speak(words);
  $('passTab').onclick=()=>open('passport');$('adventureTab').onclick=()=>open();
  const go=i=>{$('sheet').close();visit(i)};
  const play=id=>lesson(id,-1,()=>open(mode,m.rows.find(r=>r.id===id)?.group));
  $('nextPage').onclick=()=>target?play(target.id):nextIsland>=0?go(nextIsland):atlas();
  const audio='<label class="autoleo"><input type="checkbox" id="readAloud" '+((log.readAloud??young)?'checked':'')+'> Let Leo read when I open my progress</label>';
  if(pass){
   j.innerHTML='<section class="passportPaper"><div class="stampHeading">'+picture('stamp')+'<div><b>'+m.started+' pages tried · '+m.flowers+' finished</b><br>Get a stamp for solving one question on a page. Finish all its questions to grow a flower.</div></div><div id="groups"></div></section>'+audio;
   for(const group of m.groups){
    const rows=m.rows.filter(r=>r.group===group.name);
    const d=document.createElement('details');d.className='strand';
    d.open=group.name===(active||next?.group);
    const n=rows.filter(r=>r.done).length;
    d.innerHTML='<summary><span>'+esc(group.name)+'</span><span class="dots" aria-hidden="true">'+rows.map(r=>'<i class="'+(r.complete?'bloom':r.done?'earned':r.started?'sprout':'')+'">'+(r.complete?'✿':r.done?'✓':r.started?'•':'')+'</i>').join('')+'</span><small>'+n+' / '+rows.length+' stamps</small></summary>';
    for(const r of rows){
     const b=document.createElement('button');b.className='topicChoice';
     b.innerHTML=(r.complete?picture('flower'):r.done?picture('stamp'):r.started?picture('tree'):'<span class="emptySeal">+</span>')+'<span>'+esc(short(r.title))+'<small>'+places[r.place]+(r.due?' · Try again today':'')+'</small></span><b>'+r.done+' / '+r.total+'<small>solved</small></b>';
     b.onclick=()=>play(r.id);d.append(b)
    }
    $('groups').append(d)
   }
  }else{
   j.innerHTML='<div class="trailHead"><h3>My growing islands</h3><button id="toPassport">'+picture('stamp')+' '+m.stamps+' / '+m.total+' stamps →</button></div><div class="islandTrail"></div>'+strip+
   '<h3>Leo’s outfits</h3><div class="outfits">'+gear.map((name,i)=>'<div class="'+(m.gear[i]?'got':'')+'"><b>'+(m.gear[i]?'✓ ':'')+name+'</b><small>'+['Solve one question','Collect three stamps','Grow one flower','Win three cups'][i]+'</small></div>').join('')+'</div>'+audio;
   $('toPassport').onclick=()=>open('passport');
   m.islands.forEach((a,i)=>{
    let b=document.createElement('button');b.className='isle'+(lit(route[i])?' lit':'');
    b.innerHTML='<b>'+places[i]+'</b><span>'+(lit(route[i])?'★ Lit':log.gates?.[route[i]]?.opened?'Play':'Visit →')+'</span><small>'+amount(a.trees,'tree')+' · '+amount(a.flowers,'flower')+'</small>';
    b.onclick=()=>go(i);j.querySelector('.islandTrail').append(b)
   })
  }
  $('readAloud').onchange=e=>{log.readAloud=e.target.checked;save();if(log.readAloud)speak(words);else silence()};
  if(log.readAloud??young)speak(words)
 }
 return open
}
