// Play takes place on a 720 × 450 projection of the water beside the map.
// Each scene supplies a 3D object list and equivalent, focusable HTML hit targets.
import {picture,silence,speak} from './journey.js?v=5';
import {years} from './years.js?v=5';
export const games={
 p1:['Balloon parade','Pop balloons to fill the parade baskets.'],
 p2:['River hop','Hop along number patterns to cross the river.'],
 p3:['Pearl patrol','Pilot a submarine and collect a fraction of the pearls.'],
 p4:['Garden builder','Plant a park with the right area and perimeter.'],
 p5:['Caravan trail','Find a route that gets the relics home before your water runs out.'],
 p6:['Polar rescue','Turn the mirrors and send a rescue beam to the penguin.'],
 s1:['Flight deck','Program an airship to fly through a hoop and deliver the cargo.'],
 s2:['Signal lab','Wire a circuit that transforms two signals at once.'],
 s3:['Gravity assist','Launch a probe through two research targets.']
};
const $=id=>document.getElementById(id);
const sum=xs=>xs.reduce((a,b)=>a+b,0);
const range=n=>Array.from({length:n},(_,i)=>i);
const signed=n=>n>0?'+'+n:String(n).replace('-','−');
const pos=(x,y)=>'left:'+x/7.2+'%;top:'+y/4.5+'%';
const colours=['#ef4268','#007bbd','#159962','#8e45d0','#ee741e','#0884a2'];
const reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const flatIcons={balloon:'',basket:'🧺',lily:'',frog:'🐸',tile:'',pearl:'⚪',sub:'🤿',rock:'🪨',tree:'🌳',camp:'⛺',chest:'🎁',camel:'🐪',sand:'',flag:'🚩',penguin:'🐧',hoop:'⭕',storm:'⛈️',pulse:'⚡',blimp:'🛩️',probe:'🚀'};
const between=(x,lo,hi)=>x>=lo&&x<=hi;
const distance=(a,b)=>Math.abs(a%5-b%5)+Math.abs(Math.floor(a/5)-Math.floor(b/5));
const xy=i=>[360+(i%5-2)*105,225+(Math.floor(i/5)-1.5)*99];
const dir=[1,5,-1,-5],dirs=['East','South','West','North'];
const chars=['→','↓','←','↑'];
export function play({level,index,host,voice,lit,paint,exit,record,finish,again,practice}){
 const year=years[level],place=year.places[index],game=games[level];
 let model,closed=false,busy=false,won=false,waiting,objects,buttons,lines,controls,actions,anim,tip=false,feedback='',last='',moveCount=0;
 const narration=/^p[123]$/.test(level)?'<button class="missionListen" aria-pressed="false">'+picture('sound')+'Hear Leo</button>':'';
 const boardMode=level==='s3'?'plot':level;
 host.hidden=false;host.dataset.mode=boardMode;
 host.innerHTML='<div class="missionTop"><button id="toMap">‹ Map</button><div><small>'+level.toUpperCase()+' · '+place+' · '+(index+1)+'/5</small><h2>'+game[0]+'</h2></div><button id="clue">Hint</button></div>'+
 '<div class="brief leoLine" id="task"></div><div class="field"><div id="stage"></div></div>'+
 '<div id="panel"><div id="telemetry"></div><div id="moves"></div><div id="guidance" class="leoLine" role="status"></div><div class="utility"><button id="resetGame">↻ Restart</button>'+narration+'<button id="look">Explore island</button></div><div class="missionNote" role="status"></div></div>';
 const stage=$('stage'),listen=host.querySelector('.missionListen');
 host.scrollTop=0;
 if(listen)listen.onclick=()=>{if(!busy)speak([$('task').textContent,$('guidance').textContent],voice,host)};
 function hush(){if(listen){silence();host.querySelector('.missionNote').textContent=''}}
 const ctx={
  i:index,place,
  goal:s=>{$('task').innerHTML=s},
  status:s=>{$('telemetry').innerHTML=s},
  tell:s=>{feedback=s},
  retry:s=>{feedback=s;record('retry')},
  line:(a,b,c='#fff9db',w=6,dash=false)=>lines.push('<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(dash?'stroke-dasharray="9 13"':'')+'/>'),
  obj:(type,x,y,size=1,tint=0,turn=0,key='')=>objects.push({type,x,y,size,tint,turn,key}),
  tag:(x,y,label,cls='')=>buttons.push('<span class="mark '+cls+'" style="'+pos(x,y)+'">'+label+'</span>'),
  hit:(key,x,y,caption,label,run,cls='',size=83)=>{
   actions[key]=run;
   buttons.push('<button data-key="'+key+'" class="touch '+cls+'" aria-label="'+label+'" style="'+pos(x,y)+';width:'+size/7.2+'%;height:'+size/4.5+'%">'+caption+'</button>')
  },
  btn:(key,caption,run,cls='',disabled=false,label='')=>{
   actions[key]=run;controls.push('<button data-key="'+key+'" class="cmd '+cls+'" '+(disabled?'disabled ':'')+(label?'aria-label="'+label+'"':'')+'>'+caption+'</button>')
  },
  slider:(key,title,value,min,max,step,run)=>{
   actions[key]=run;controls.push('<label>'+title+' <output>'+value+'</output><input data-key="'+key+'" aria-label="'+title+'" type="range" value="'+value+'" min="'+min+'" max="'+max+'" step="'+step+'"></label>')
  },
  delay:(ms,run)=>{
   busy=true;clearTimeout(waiting);waiting=setTimeout(()=>{if(closed)return;busy=false;run();draw()},reduce()?Math.min(80,ms):ms)
  },
  win:s=>{if(won)return;won=true;feedback=s;record('won',moveCount)},
  motion:(key,path,duration)=>{anim={key,path,duration:reduce()?0:duration,stamp:performance.now()}}
 };
 function draw(keepSlider=false){
  if(closed)return;
  objects=[];buttons=[];lines=[];controls=[];actions={};
  const active=document.activeElement?.dataset?.key;
  model.draw();
  stage.innerHTML='<svg class="paths" viewBox="0 0 720 450" preserveAspectRatio="none" aria-hidden="true">'+lines.join('')+'</svg>'+buttons.join('');
  stage.inert=busy||won;
  if(!paint(objects,anim,stage)){
   const shapes=objects.map(({x,y,type,size,tint})=>'<span aria-hidden="true" class="flatObj '+type+'" style="'+pos(x,y)+';--size:'+size+';--tint:'+(tint||'transparent')+'">'+flatIcons[type]+'</span>').join('');
   stage.insertAdjacentHTML('afterbegin',shapes)
  }
  if(won){
   $('task').innerHTML='<b>'+place+' complete!</b> '+feedback;
   $('guidance').textContent=lit()?'Your beacon is shining!':'Solve two marked questions in MathSG practice to light the beacon. Earlier solves count.';
   $('telemetry').innerHTML='★ '+game[0]+' · Mission '+(index+1)+' complete';
   $('clue').hidden=true;
   controls=[];actions={};
   ctx.btn('next',index===4?'Finish trail →':'Next mission →',finish,'main');
   ctx.btn('practice','MathSG practice',practice);
   ctx.btn('replay','Replay',again);
  }else{
   $('guidance').textContent=tip?model.hint():feedback||model.help;
  }
  if(!keepSlider)$('moves').innerHTML=controls.join('');
  else for(const input of $('moves').querySelectorAll('input'))input.previousElementSibling.textContent=input.value;
  $('moves').inert=busy;
  for(const id of ['look','resetGame','toMap','clue'])$(id).disabled=busy;
  if(active&&!keepSlider)host.querySelector('[data-key="'+active+'"]:not(:disabled)')?.focus({preventScroll:true});
  if(won&&last!=='win'){
   host.classList.add('cleared');$('resetGame').hidden=true;last='win';
   host.querySelector('[data-key="next"]').focus({preventScroll:true});
  }
 }
 function take(key,value){
  if(closed||busy||!Object.hasOwn(actions,key))return;
  feedback='';tip=false;$('clue').setAttribute('aria-pressed','false');
  hush();anim=null;
  if(!won&&moveCount++===0)record('start');
  actions[key](value);
  if(!closed)draw(value!==undefined)
 }
 host.onclick=e=>{const el=e.target.closest('button[data-key]');if(el&&!el.disabled)take(el.dataset.key)};
 host.oninput=e=>{if(e.target.matches('input[data-key]'))take(e.target.dataset.key,+e.target.value)};
 host.onkeydown=e=>{
  if(e.target.matches('input')||e.altKey||e.ctrlKey)return;
  const k=['ArrowRight','ArrowDown','ArrowLeft','ArrowUp'].indexOf(e.key);
  if(k>=0&&actions['dir'+k]){e.preventDefault();take('dir'+k)}
 };
 $('toMap').onclick=()=>exit(false);$('look').onclick=()=>exit(true);
 $('clue').onclick=()=>{if(busy)return;hush();tip=!tip;if(tip)record('hint');$('clue').setAttribute('aria-pressed',tip);draw()};
 $('resetGame').onclick=()=>{hush();clearTimeout(waiting);busy=false;tip=false;feedback='';anim=null;moveCount=0;model=factory[level](ctx);$('clue').setAttribute('aria-pressed','false');draw()};
 host.classList.remove('cleared');
 model=factory[level](ctx);draw();$('toMap').focus({preventScroll:true});
 return {stop(){hush();closed=true;clearTimeout(waiting);host.hidden=true;host.onclick=host.oninput=host.onkeydown=null;host.replaceChildren();paint(null)},refresh:()=>draw()}
}

function parade(c){
 const orders=[[4,5,7],[6,8,9],[9,10,11],[12,14,15],[15,17,20]][c.i];
 let round=0,bag=[],popped=[],numbers=[];
 function setup(){
  const t=orders[round],a=Math.floor(t/2)-1,b=t-a-1;
  numbers=[1,a,b,2,Math.max(1,b-1),b+1];
  if(t>=10)numbers=[a,b,1,b+2,3,Math.max(2,a-2)];
  for(let j=5;j>0;j--){let r=Math.floor(Math.random()*(j+1));[numbers[j],numbers[r]]=[numbers[r],numbers[j]]}
 }
 setup();
 const target=()=>orders[round];
 function pop(j){
  if(popped.includes(j))return;
  popped.push(j);bag.push(numbers[j]);
  const total=sum(bag);
  if(total>target()){c.retry('Oops! That makes '+total+'. Take one back and try a smaller balloon.');return}
  if(total===target()){
   if(round===2)c.win('All three baskets are ready for the parade!');
   else{c.tell('You made '+total+'! Here comes the next basket.');c.delay(780,()=>{round++;bag=[];popped=[];setup();c.tell('')})}
  }else c.tell('Find '+(target()-total)+' more.')
 }
 function undo(){bag.pop();popped.pop()}
 return {help:'Tap the balloons. The dots show how many each one adds.',
  hint:()=>sum(bag)>=target()?'Take back a balloon.':'You need '+(target()-sum(bag))+' more. Can you make it with two smaller groups?',
  draw(){
   c.goal('Fill basket '+(round+1)+' with exactly <b>'+target()+' stars</b>.');
   c.status((bag.length?bag.join(' + ')+' = ':'')+sum(bag)+' / '+target()+' stars');
   numbers.forEach((v,j)=>{
    let x=126+234*(j%3),y=83+Math.floor(j/3)*161;
    if(popped.includes(j))return;
    c.obj('balloon',x,y,1,colours[j],0,'b'+j);
    c.hit('pop'+j,x,y,'<b>'+v+'</b><span class="dotsPop">'+'<i></i>'.repeat(v)+'</span>',v+' stars',()=>pop(j),'pop',141)
   });
   c.obj('basket',360,401,1);
   bag.forEach((v,j)=>c.tag(360+(j-(bag.length-1)/2)*57,370,v,'starlet'));
   c.btn('undo','↶ Take back',undo,'',!popped.length);
   c.btn('empty','Empty basket',()=>{bag=[];popped=[]},'',!bag.length)
  }}
}
function river(c){
 const [start,step]=[[0,2],[2,5],[30,-3],[8,4],[60,-6]][c.i];let n=0,miss=-1;
 const goal=j=>start+j*step;
 const pads=range(4).map(()=>Math.floor(Math.random()*3));
 const at=(row,col)=>[140+220*col,310-row*81];
 const here=()=>n?at(n-1,pads[n-1]):[360,403];
 function hop(j){
  if(j!==pads[n]){miss=j;c.retry('That leaf sinks. '+goal(n)+' '+signed(step)+' is the next step.');return}
  const a=here();miss=-1;n++;const b=here();
  c.motion('frog',[a,[(a[0]+b[0])/2,a[1]-88],b],400);
  c.delay(420,()=>{if(n===4)c.win('Four safe hops! You brought the frog home.')})
 }
 return {help:'Tap a leaf in the glowing row. Hop towards the far bank.',
  hint:()=> 'Count '+Math.abs(step)+' '+(step>0?'forwards':'backwards')+' from '+goal(n)+'.',
  draw(){
   c.goal('Start at <b>'+start+'</b>. Jump '+(step>0?'up':'down')+' by <b>'+Math.abs(step)+'</b> each time.');
   c.status('Trail  '+range(n+1).map(goal).join(' → ')+'  ·  '+n+'/4');
   for(let r=0;r<4;r++)for(let col=0;col<3;col++){
    let v=goal(r+1)+(col===pads[r]?0:(col===(pads[r]+1)%3?1:-1)*(1+r%2));
    const [x,y]=at(r,col);c.obj('lily',x,y,1,r===n?(col===miss?'#ff8c6e':'#afe835'):'#50ae72');
    if(r===n)c.hit('pad'+col,x,y,v,'Hop to '+v,()=>hop(col),'hop',92);
    else if(r!==n-1||col!==pads[r])c.tag(x,y,v,'quiet')
   }
   c.obj('frog',here()[0],here()[1]-10,.91,0,0,'frog')
  }}
}

function dive(c){
 const [a,b,total,air]=[[1,2,6,10],[1,3,9,10],[3,4,8,13],[2,3,12,14],[3,5,15,16]][c.i];
 const need=total*a/b;
 const order=[16,11,6,7,8,13,18,17,12,1,2,3,4,9,14];
 const shells=order.slice(0,total),blocks=[0,5,10].slice(0,c.i);
 let path=[15];
 const taken=()=>shells.filter(j=>path.includes(j));
 const at=()=>path.at(-1);
 function swim(j){
  if(distance(at(),j)!==1||!between(j,0,19)||blocks.includes(j)){c.tell('Steer one square at a time. Avoid the rocks.');return}
  if(path.length>air){c.retry('Out of air. Backtrack to recover a move.');return}
  const before=at();path.push(j);c.motion('sub',[xy(before),xy(j)],230);
  if(j===19){
   if(taken().length===need)c.delay(260,()=>c.win('Safely docked with '+need+' pearls. '+a+'/'+b+' of '+total+' is '+need+'.'));
   else c.retry('You brought '+taken().length+' pearls. The dock needs exactly '+a+'/'+b+' of '+total+'. Backtrack to change your route.')
  }else if(taken().length>need)c.tell('Too many pearls! Backtrack to leave one behind.');
  else if(path.length>air)c.retry('Out of air. Backtrack and try a shorter route.')
 }
 return {help:'Tap a neighbouring square or use the arrows. Each move uses 1 air. Pearls are picked up automatically.',
  hint:()=>'Divide '+total+' by '+b+' to find one share. Collect '+a+' such '+(a===1?'share.':'shares.')+' Dock at the flag.',
  draw(){
   c.goal('Collect <b>'+a+'/'+b+' of '+total+' pearls</b>. Reach the flag before you run out of air.');
   c.status(taken().length+' pearls  ·  '+(air-path.length+1)+' air left');
   for(let j=0;j<20;j++){
    const [x,y]=xy(j),rock=blocks.includes(j),pearl=shells.includes(j)&&!path.includes(j);
    c.obj('tile',x,y,1,j===19?'#f6b745':path.includes(j)?'#58e6ef':'#216f9f');
    if(rock)c.obj('rock',x,y,.9);
    if(pearl)c.obj('pearl',x,y,.81);
    if(j===19)c.obj('flag',x,y);
    if(!rock&&distance(at(),j)===1)c.hit('swim'+j,x,y,'', 'Move to '+(j===19?'dock':pearl?'pearl':'water')+' at row '+(1+Math.floor(j/5))+', column '+(1+j%5),()=>swim(j),'swim',92)
   }
   c.obj('sub',...xy(at()),1,0,0,'sub');
   chars.forEach((v,d)=>c.btn('dir'+d,v,()=>swim(at()+dir[d]),'arrow',!between(at()+dir[d],0,19)||distance(at(),at()+dir[d])!==1||blocks.includes(at()+dir[d]),dirs[d]));
   c.btn('undo','↶ Backtrack',()=>path.pop(),'',path.length===1)
  }}
}
function garden(c){
 const [area,per,blocked,trees]=[[6,10,[3,4],[6]],[8,12,[0,4,15],[8]],[5,12,[7,12],[6,8]],[9,14,[5,13],[7,12]],[10,18,[7,11],[6,8,12]]][c.i];
 let tiles=new Set(),history=[];
 function edges(j){return dir.map(d=>d+j).filter(t=>distance(t,j)===1&&tiles.has(t))}
 const perimeter=()=>[...tiles].reduce((p,j)=>p+4-edges(j).length,0);
 function toggle(j){if(!tiles.delete(j))tiles.add(j)}
 function build(){
  if(tiles.size!==area){c.retry('Each square covers 1 m². '+(tiles.size>area?'Remove':'Add')+' '+Math.abs(area-tiles.size)+' more.');return}
  if(!trees.every(t=>tiles.has(t))){c.retry('Plant all the plots marked with a seed.');return}
  const seen=new Set([trees[0]]);for(const j of seen)for(const t of edges(j))seen.add(t);
  if(seen.size!==area){c.retry('Connect every plot by a shared side. Corners alone don’t connect.');return}
  if(perimeter()!==per){c.retry(perimeter()>per?'Too much fence. Move a plot so it shares more sides.':'Too little fence. Try a shape with more exposed sides.');return}
  c.win('Park open! '+area+' m² of gardens enclosed by '+per+' m of fence.')
 }
 return {help:'Tap to plant or remove a plot. Include every yellow seed. Join plots along their sides.',
  hint:()=> 'A neighbour saves two fence edges. '+(c.i<2?'Try a rectangle.':'Bend or stretch your park around the obstacles.'),
  draw(){
   c.goal('Build a <b>'+area+' m²</b> park with exactly <b>'+per+' m</b> of fence. Each plot is 1 m × 1 m.');
   c.status('Planted '+tiles.size+' / '+area+' m²   ·   Fence '+perimeter()+' / '+per+' m');
   for(let j=0;j<20;j++){
    const [x,y]=xy(j),on=tiles.has(j),seed=trees.includes(j);
    c.obj('tile',x,y,1,blocked.includes(j)?'#607983':on?'#79cd4d':'#f4dc9f');
    if(blocked.includes(j)){c.obj('rock',x,y);continue}
    if(on){
     c.obj('tree',x,y,.81);
     for(let d=0;d<4;d++)if(!edges(j).includes(j+dir[d])){
      const u=[1,0,-1,0][d],v=[0,1,0,-1][d];
      c.line([x+u*52-v*52,y+v*49+u*49],[x+u*52+v*52,y+v*49-u*49],'#773b26',6)
     }
    }
    c.hit('plot'+j,x,y,seed?(on?'✓':'★'):'', (on?'Remove':'Plant')+(seed?' seed':' plot')+' row '+(1+Math.floor(j/5))+', column '+(1+j%5),()=>{toggle(j);history.push(j)},'plot '+(seed?'seed':'')+(on?' planted':''),93)
   }
   c.btn('undo','↶ Undo',()=>toggle(history.pop()),'',!history.length);
   c.btn('build','Open park',build,'main')
  }}
}
const camp=[[72,220],[239,74],[261,357],[447,99],[462,343],[648,216]];
const roads=[[0,1],[0,2],[1,2],[1,3],[2,4],[2,3],[3,4],[3,5],[4,5]];
function caravan(c){
 const [cost,required,budget]=[
  [[2,4,2,3,3,4,3,3,5],[1],8],
  [[3,2,3,6,4,2,5,2,4],[2,3],6],
  [[2.5,4,1,5,2,3.5,1.5,3,4],[1,4],9.5],
  [[5,2.5,1.5,2,3,4,1,3.5,5],[1,4],12],
  [[3.5,4,2,4.5,6,1.5,1,6,2.5],[2,3,4],9]
 ][c.i];
 let path=[0];
 const expense=(a,b)=>cost[roads.findIndex(r=>r.includes(a)&&r.includes(b))];
 const used=()=>sum(path.slice(1).map((v,j)=>expense(v,path[j])));
 const missing=()=>required.filter(j=>!path.includes(j));
 function ride(j){
  const prev=path.at(-1);path.push(j);c.motion('camel',[camp[prev],camp[j]],360);
  if(used()>budget)c.retry('Short by '+(used()-budget)+' L. Undo and compare the other roads.');
  else if(j===5){
   if(missing().length)c.retry('You missed a relic. Undo and visit each gold chest.');
   else c.delay(390,()=>c.win('All relics delivered! You used '+used()+' L of water.'))
  }else if(!roads.some(r=>r.includes(j)&&r.some(v=>!path.includes(v))))c.retry('Dead end. Undo a leg of your journey.')
 }
 return {help:'Tap a linked camp to travel. Each road costs the litres shown. Visit each camp at most once.',
  hint:()=> 'Plan backwards from the flag. Reserve enough water for your final road before choosing a detour.',
  draw(){
   c.goal('Pick up <b>'+required.length+(required.length===1?' relic':' relics')+'</b> and reach the flag with at most <b>'+budget+' L</b>.');
   c.status('Water used '+used()+' / '+budget+' L   ·   Relics '+(required.length-missing().length)+' / '+required.length);
   roads.forEach(([a,b],j)=>{
    const A=camp[a],B=camp[b],active=path.includes(a)&&path.includes(b)&&Math.abs(path.indexOf(a)-path.indexOf(b))===1;
    c.line(A,B,active?'#08605c':'#8b4226',active?10:6,!active);
    c.tag((A[0]+B[0])/2,(A[1]+B[1])/2,cost[j],'cost')
   });
   camp.forEach(([x,y],j)=>{
    const here=j===path.at(-1),can=!path.includes(j)&&expense(path.at(-1),j)!=null&&path.at(-1)!==5&&used()<=budget;
    c.obj('sand',x,y,1,can?'#fff2c8':'#dfa867');
    if(here)c.obj('camel',x,y,1,0,0,'camel');
    else if(j===5)c.obj('flag',x,y);
    else if(missing().includes(j))c.obj('chest',x,y);
    else if(!path.includes(j))c.obj('camp',x,y);
    if(can)c.hit('camp'+j,x,y,'','Travel to camp '+(j+1)+(missing().includes(j)?', relic':j===5?', finish':'')+', '+expense(path.at(-1),j)+' litres',()=>ride(j),'ride',107)
   });
   c.btn('undo','↶ Undo journey leg',()=>path.pop(),'',path.length===1)
  }}
}

// Directions run clockwise from east. A slash maps east to north.
const iceMaps=[
 [15,2,[17],[11]],
 [10,4,[12,2],[8,14]],
 [15,9,[16,1,4],[12,18]],
 [10,3,[11,16,18],[7,14,15]],
 [15,19,[16,1,3,13,14],[7,10,12,18]]
];
function mirrors(c){
 const [source,goal,mirrors,rocks]=iceMaps[c.i];
 const turns=mirrors.map((v,j)=>c.i===0?1:j%2);
 let fired=false;
 function cast(){
  const path=[source],seen=new Set();let j=source,d=0;
  while(!seen.has(j+'_'+d)){
   seen.add(j+'_'+d);let t=j+dir[d];
   if(t<0||t>19||distance(j,t)!==1)return {path,error:'The beam missed the ice. Turn the last mirror and trace the next ray.'};
   j=t;path.push(j);
   if(j===goal)return {path};
   if(rocks.includes(j))return {path,error:'A rock blocked the signal. Redirect it before the rock.'};
   const q=mirrors.indexOf(j);if(q>=0)d=turns[q]?d^1:3-d
  }
  return {path,error:'The beam is going in circles. Turn one of the mirrors.'}
 }
 function send(){
  const {path,error}=cast();fired=true;
  const ms=path.length*100;c.motion('pulse',path.map(xy),ms);
  c.delay(ms+30,()=>{if(error)c.retry(error);else c.win('Signal received! The rescue team found the penguin.')})
 }
 return {help:'Light starts towards the right. Tap a mirror to rotate it 90°. Send the signal to test your path.',
  hint:()=> 'For a beam travelling right, / turns it up and \\ turns it down. Work backwards from the penguin.',
  draw(){
   c.goal('Aim the <b>rescue beam</b> at the penguin. Keep it clear of rocks.');
   c.status(fired?'Beam path · '+(cast().path.length-1)+' grid steps':'Laser ready  ·  '+mirrors.length+(mirrors.length===1?' mirror':' mirrors'));
   for(let j=0;j<20;j++){
    const [x,y]=xy(j);
    c.obj('tile',x,y,1,j===goal?'#ffdc6e':'#a6e6fc');
    if(rocks.includes(j))c.obj('rock',x,y);
    if(j===goal)c.obj('penguin',x,y);
    if(j===source)c.tag(x,y,'➜','laser');
    let m=mirrors.indexOf(j);
    if(m>=0)c.hit('mirror'+m,x,y,turns[m]?'\\':'/','Mirror '+(m+1)+(turns[m]?' backslash':' slash')+', rotate',()=>{turns[m]^=1;fired=false},'mirror',81)
   }
   if(fired){
    const {path}=cast();
    path.slice(1).forEach((j,i)=>{c.line(xy(path[i]),xy(j),'#fc385e',11);c.line(xy(path[i]),xy(j),'#fff9bd',4)});
    c.obj('pulse',...xy(path.at(-1)),.56,0,0,'pulse')
   }else c.line(xy(source),xy(source+1),'#e42950',6,true);
   c.btn('beam','Send signal',send,'main')
  }}
}
const airMaps=[
 [[2,1],[4,2],[[2,0],[0,1],[2,1],[-1,1]],3,[1,3]],
 [[1,2],[4,1],[[1,2],[2,-1],[1,0],[-2,1]],3,[2,0]],
 [[3,2],[1,3],[[1,1],[2,1],[-2,1],[1,-1]],3,[1,1]],
 [[4,1],[2,3],[[2,0],[2,1],[-1,1],[0,-1]],4,[2,2]],
 [[2,3],[4,0],[[1,2],[1,1],[-1,-1],[3,-2]],5,[3,1]]
];
const point=([x,y])=>xy((3-y)*5+x);
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function flight(c){
 const [gate,dest,steps,max,storm]=airMaps[c.i];
 let program=[],trail=[[0,0]],why='';
 const name=j=>'('+steps[j].map(signed).join(', ')+')';
 function run(){
  let p=[0,0],hit=false;trail=[p];why='';
  for(let j of program){
   const q=p.map((v,k)=>v+steps[j][k]);
   if(!between(q[0],0,4)||!between(q[1],0,3)){why='That move ends outside the chart at ('+q.join(', ')+').';break}
   if(same(q,storm)){why='You ended a move inside the storm. Try another vector.';break}
   p=q;trail.push(p);if(same(p,gate))hit=true
  }
  why||=!hit?'Land on the gold hoop before finishing.':!same(p,dest)?'You stopped at ('+p.join(', ')+'). Compare that with the flag.':'';
  const ms=350*(trail.length-1);
  if(ms)c.motion('blimp',trail.map(point),ms);
  c.delay(ms+60,()=>{if(why)c.retry(why);else c.win('Cargo delivered! Your vectors reached ('+dest.join(', ')+') via the hoop.')})
 }
 function edit(j){trail=[[0,0]];if(j===-1)program.pop();else program.push(j)}
 return {help:'Queue moves (right, up). A minus sign means left or down. Do not end a move on the storm.',
  hint:()=> 'Add x and y separately. From the hoop, your remaining moves must add up to ('+dest.map((d,j)=>d-gate[j]).join(', ')+').',
  draw(){
   c.goal('Fly from (0, 0) via <b>('+gate.join(', ')+')</b> to <b>('+dest.join(', ')+')</b> in at most '+max+' moves.');
   c.status(program.length?program.map(name).join('  →  '):'Flight plan  ·  0 / '+max+' moves');
   for(let j=0;j<5;j++){
    c.line(point([j,0]),point([j,3]),'#fcf5ff',4);c.tag(point([j,0])[0],426,j,'axis')
   }
   for(let j=0;j<4;j++){
    c.line(point([0,j]),point([4,j]),'#fcf5ff',4);c.tag(86,point([0,j])[1],j,'axis')
   }
   c.obj('hoop',...point(gate));c.obj('storm',...point(storm));c.obj('flag',...point(dest));
   trail.slice(1).forEach((v,j)=>c.line(point(trail[j]),point(v),'#55219a',8,true));
   c.obj('blimp',...point(trail.at(-1)),1,0,0,'blimp');
   steps.forEach((s,j)=>c.btn('vector'+j,name(j),()=>edit(j),'',program.length>=max));
   c.btn('undo','↶',()=>edit(-1),'',!program.length,'Undo move');c.btn('fly','Fly',run,'main',!program.length)
  }}
}
const circuitMaps=[
 [[1,3],[4,8],['+1','×2','−1'],2],
 [[2,5],[7,16],['+1','×3','−2'],2],
 [[3,7],[5,13],['−2','+3','×2','×3'],3],
 [[2,6],[13,37],['×2','−1','×3','+4'],4],
 [[-2,3],[1,31],['+3','×3','−5','×2','+1'],4]
];
function circuit(c){
 const [input,target,ops,length]=circuitMaps[c.i];
 let slots=[],wired=false;
 function process(n,op){let k=Number(op.slice(1));return op[0]==='×'?n*k:op[0]==='+'?n+k:n-k}
 const output=()=>input.map(n=>slots.reduce((s,j)=>process(s,ops[j]),n));
 const centre=j=>[360+(j-(length-1)/2)*108,225];
 function test(){
  wired=true;const out=output();
  c.motion('pulse',[[60,225],...slots.map((v,j)=>centre(j)),[658,225]],750);
  c.delay(760,()=>{if(same(out,target))c.win('Circuit online! Both inputs produced the right output.');
   else c.retry('Output '+out.join(' and ')+'. Try swapping the order of two chips.')})
 }
 return {help:'Tap chips to wire them from left to right. Tap a socket to remove a chip. Use each chip at most once.',
  hint:()=> 'Adding or subtracting keeps the gap between signals the same. Multiplication scales the gap. Compare '+(input[1]-input[0])+' with '+(target[1]-target[0])+'.',
  draw(){
   c.goal('Use <b>'+length+' chips</b> to turn '+input[0]+' into '+target[0]+' and '+input[1]+' into '+target[1]+'.');
   c.status('Live output  ·  '+input.map((v,i)=>v+' → '+output()[i]).join('     /     '));
   const out=output();
   for(let j=0;j<2;j++){
    const y=108+j*234;
    c.tag(62,y,input[j],'input');c.tag(656,y,target[j],'input '+(out[j]===target[j]?'match':''));
    c.line([62,y],[62,225],'#67ffe6',6);c.line([655,y],[655,225],'#67ffe6',6);
    let n=input[j];
    slots.forEach((id,k)=>{n=process(n,ops[id]);c.tag(centre(k)[0],y,n,'flow');c.line(centre(k),[centre(k)[0],y],'#9eb8ff',3,true)})
   }
   c.line([62,225],[656,225],wired?'#ffcd53':'#5ce6fe',9);
   c.tag(62,43,'IN','caption');c.tag(655,43,'GOAL','caption');
   range(length).forEach(j=>{
    const [x,y]=centre(j);
    c.obj('tile',x,y,.96,slots[j]!=null?'#07d0c0':'#393e82');
    if(slots[j]!=null)c.hit('socket'+j,x,y,ops[slots[j]],'Remove '+ops[slots[j]],()=>{slots.splice(j,1);wired=false},'socket',92);
    else c.tag(x,y,j+1,'socketEmpty')
   });
   if(wired)c.obj('pulse',655,225,.78,0,0,'pulse');
   ops.forEach((v,j)=>c.btn('op'+j,v,()=>{slots.push(j);wired=false},'chip',slots.includes(j)||slots.length>=length));
   c.btn('test','Power on',test,'main',slots.length!==length)
  }}
}

const launchMaps=[
 [[2,8],[4,8],6,1,4],
 [[1,4],[3,6],5,2,6],
 [[2,12],[4,8],5,1,7],
 [[1,9],[3,9],4,2,10],
 [[2,16],[4,16],6,3,14]
];
function launch(c){
 let [p,q,end,a,b]=launchMaps[c.i],trace=false;
 const h=t=>t*(b-a*t);
 let top;
 const scale=()=>Math.max([12,10,16,16,22][c.i],trace?4*Math.ceil(h(Math.min(end,b/(2*a)))/4):0);
 const chart=(t,y)=>[80+t*560/end,386-y*318/top];
 const path=()=>{const pts=[];for(let j=0;j<=end*16;j++){
   let t=j/16;if(t>b/a){pts.push(chart(b/a,0));break}
   pts.push(chart(t,h(t)))
  }return pts};
 function fire(){
  trace=true;top=scale();
  const points=path(),good=[p,q].every(([t,y])=>h(t)===y);
  c.motion('probe',points,1200);
  c.delay(1240,()=>{
   if(good)c.win('Both targets scanned! The probe followed h = '+b+'t − '+(a===1?'':a)+'t².');
   else{
    const [t,y]=h(p[0])===p[1]?q:p;
    c.retry(h(t)<0?'The probe landed too soon. Increase b or lower a.':'At t = '+t+', height '+h(t)+' is '+Math.abs(h(t)-y)+' too '+(h(t)>y?'high.':'low.'))
   }
  })
 }
 return {help:'Adjust lift b and gravity a. Launch to test the path. The dashed trail shows your last flight until you adjust it.',
  hint:()=> 'At each target, divide height by time. The two values of h/t equal b − at. Their difference reveals a.',
  draw(){
   top=scale();
   c.goal('Hit <b>('+p.join(', ')+')</b> and <b>('+q.join(', ')+')</b>. Use h = bt − at², with time t on the horizontal axis.');
   c.status('h = '+b+'t − '+(a===1?'':a)+'t²  ·  '+(trace?[p,q].map(([t])=>'h('+t+') = '+(h(t)<0?'landed':h(t))).join('  ·  '):'Probe ready'));
   for(let t=0;t<=end;t++){
    c.line(chart(t,0),chart(t,top),'#c7ccff66',2);c.tag(chart(t,0)[0],418,t,'tick')
   }
   for(let y=0;y<=top;y+=top>24?8:top>=16?4:2){
    c.line(chart(0,y),chart(end,y),'#c7ccff66',2);c.tag(42,chart(0,y)[1],y,'tick')
   }
   c.line(chart(0,0),chart(end,0),'#fdfffc',4);c.line(chart(0,0),chart(0,top),'#fdfffc',4);
   c.tag(672,387,'t','tick');c.tag(78,31,'h','tick');
   for(const [t,y] of [p,q]){
    const [x,z]=chart(t,y);c.obj('hoop',x,z,.64);
    c.tag(x,z-45,'('+t+', '+y+')','coord')
   }
   const pts=path();
   if(trace){
    for(let j=1;j<pts.length;j+=2)c.line(pts[j-1],pts[j],'#77f6d5',6);
    c.obj('probe',...pts.at(-1),.72,0,0,'probe')
   }else c.obj('probe',...pts[0],.72,0,0,'probe');
   c.slider('lift','Lift b',b,2,[7,6,11,13,14][c.i],1,v=>{b=v;trace=false});
   c.slider('gravity','Gravity a',a,1,4,1,v=>{a=v;trace=false});
   c.btn('launch','Launch',fire,'main')
  }}
}
const factory={p1:parade,p2:river,p3:dive,p4:garden,p5:caravan,p6:mirrors,s1:flight,s2:circuit,s3:launch};
