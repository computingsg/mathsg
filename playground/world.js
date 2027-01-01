import {makeStage} from './stage.js?v=5';
import {scenery} from './scenery.js?v=4';
import * as T from './three.module.min.js';

export function createWorld(canvas,pins,visit,year){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
 renderer.setPixelRatio(Math.min(1.6,devicePixelRatio));
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-20,20,15,-15,.1,200);
 const hemi=new T.HemisphereLight(0xfff9ed,0xb7c9fa,1.94),sun=new T.DirectionalLight(0xfff1cc,2.05);
 sun.position.set(-15,28,12);scene.add(hemi,sun);
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pi=Math.PI,tau=2*pi,white=0xfff8e4,red=0xe9413d,gold=0xffb625,navy=0x173450,wood=0x915234,jade=0x008478,pink=0xff628e;
 let seed=153;
 const rand=()=>((seed=seed*16807%2147483647)/2147483647);
 const geom={},mats={};
 function put(parent,m,x,y,z,a=1,b=1,c=1){m.position.set(x,y,z);m.scale.set(a,b,c);parent.add(m);return m}
 const group=(p,x=0,y=0,z=0)=>put(p,new T.Group(),x,y,z);
 function obj(p,g,c,...v){return put(p,new T.Mesh(g,mats[c]??=new T.MeshStandardMaterial({color:c,flatShading:true,roughness:.92})),...v)}
 const box=(p,c,...v)=>obj(p,geom.box??=new T.BoxGeometry(),c,...v);
 const ball=(p,c,x,y,z,r,h=r,d=r)=>obj(p,geom.ball??=new T.IcosahedronGeometry(1,1),c,x,y,z,r,h,d);
 const cyl=(p,c,x,y,z,r,h,t=r,n=16)=>obj(p,geom[[r,h,t,n]]??=new T.CylinderGeometry(t,r,h,n),c,x,y,z);
 const ring=(p,c,x,y,z,r,w)=>obj(p,geom['r'+r+w]??=new T.TorusGeometry(r,w,6,48),c,x,y,z);
 function beam(p,c,a,b,w){let v=new T.Vector3(...a),u=new T.Vector3(...b),d=u.clone().sub(v);
 let m=box(p,c,...v.lerp(u,.5).toArray(),w,d.length(),w);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return m}
 // Batch the static scenery separately on each island so it can move on narrow screens.
 function batch(p){const groups=new Map();p.updateWorldMatrix(true,true);let inv=p.matrixWorld.clone().invert();
 p.traverse(m=>{if(!m.isMesh)return;let key=m.geometry.uuid;if(!groups.has(key))groups.set(key,[]);groups.get(key).push(m)});
 p.clear();for(const ms of groups.values()){let inst=new T.InstancedMesh(ms[0].geometry,mats.batch??=new T.MeshStandardMaterial({flatShading:true}),ms.length);
 ms.forEach((m,i)=>{inst.setMatrixAt(i,inv.clone().multiply(m.matrixWorld));inst.setColorAt(i,m.material.color)});p.add(inst)}}
 const water=new T.ShaderMaterial({uniforms:{time:{value:0},night:{value:0},low:{value:new T.Vector3()},high:{value:new T.Vector3()},kind:{value:0}},vertexShader:`
 varying vec2 loc;
 void main(){vec4 w=modelMatrix*vec4(position,1.);loc=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`varying vec2 loc;uniform float time,night,kind;
 uniform vec3 low,high;
 float noise(vec2 g){return fract(sin(dot(g,vec2(41.19,73.23)))*49231.54);}
 void main(){vec2 p=loc;float t=time*.65;
 float v=.55+.35*sin(p.y*.14+p.x*.07+2.)+.10*cos(p.x*.7+sin(p.y*.5));
 vec3 c=mix(low,high,v);
 float a=sin(3.*p.y+.8*sin(.9*p.x+t)+t)+.4*sin(p.x*1.9-p.y*5.+t);
 if(kind<.5){
  vec2 q=p*.41; q.y+=sin(q.x*1.36+t*.8)*.18;
  float d=length(fract(q)-.5);
  c+=.1*(1.-smoothstep(.02,.12,d))+.08*(1.-smoothstep(.012,.028,abs(d-.34)));
 }else if(kind<1.5){
  c+=.035*a+.25*smoothstep(1.31,1.4,a);
  c+=.06*sin(p.x*1.5+p.y*.72+sin(p.x+t));
 }else if(kind<2.5){
  c+=.12*pow(.5+.5*cos(p.x*1.65+p.y*.6+sin(t+p.y*.8)),3.);
  vec2 q=p*.47+vec2(sin(t+p.y*.7)*.13,t*.38);
  vec2 g=floor(q);
  float r=length(fract(q)-.5+.56*(vec2(noise(g),noise(g+71.))-.5));
  c+=.36*step(.3,noise(g))*(1.-smoothstep(.009,.021,abs(r-.034-.081*noise(g+42.))));
 }else if(kind<3.5)c+=.04*a+.25*smoothstep(1.30,1.4,a);
 else if(kind<4.5){
  float d=sin(.87*p.y+.24*p.x+2.*cos(.42*p.x+t*.16));
  c+=.055*d+.058*smoothstep(.93,.99,d)+.034*sin(12.*d);
 }else if(kind<5.5){
  float d=p.x*.44+p.y*.58+1.6*cos(p.x*.33+t*.44);
  c+=vec3(.18,.36,.24)*pow(.5+.5*cos(d),6.)*(.69+.31*sin(p.y*6.));
  vec2 snow=p*1.87-vec2(t*.21,t*1.25);c+=.7*step(.91,noise(floor(snow)))*(1.-smoothstep(.02,.111,length(fract(snow)-.5)));
 }else if(kind<6.5){
  c+=.12*sin(p.y*.61+sin(t*.27+p.x*.43))+.04*cos(p.y*2.3+p.x*.3);
 }else if(kind<7.5){
  vec2 edge=abs(fract(p*.51)-.5);
  c+=vec3(.03,.52,.67)*(.34+.41*pow(.5+.5*sin(t*2.+p.x*.47+p.y*.35),6.))*smoothstep(.478,.50,max(edge.x,edge.y));
 }else{
  vec2 q=p*1.67;float s=noise(floor(q));
  c=mix(low,high,v*.62+.15*sin(.62*p.x+p.y*.35+t*.08));
  c+=step(.84,s)*(.64+.36*sin(t*3.+s*59.))*(1.-smoothstep(.02,.09,length(fract(q)-.5)));
 }
 c=mix(c,c*vec3(.24,.32,.57),night);
 gl_FragColor=vec4(c,1.);}`});
 const stage=makeStage({T,renderer,group,ball,cyl,box,beam,ring,water});
 let sea=new T.Mesh(new T.PlaneGeometry(400,400),water);sea.rotation.x=-pi/2;scene.add(sea);
 function tree(p,x,z,k=1){const t=group(p,x,.7,z);t.scale.setScalar(k);
 cyl(t,wood,0,.57,0,.15,1.2,.095,7);
 ball(t,0x068969,0,1.35,0,.7,.9,.7);ball(t,0x4db945,-.24,1.66,.06,.57,.72,.6);ball(t,0x9fdb35,.22,1.95,0,.42,.55,.42)}
 function palm(p,x,z,s=1){const t=group(p,x,.6,z);t.scale.setScalar(s);t.rotation.y=rand()*6;
 cyl(t,wood,0,1.15,0,.14,2.3,.09,7).rotation.z=-.11;
 for(let j=0;j<8;j++){let b=group(t,.13,2.3,0);b.rotation.y=j*.79;ball(b,j%2?0x70c633:0x169351,.56,j%2?.13:0,0,.79,.14,.3).rotation.z=j%2?.2:-.19}
 ball(t,gold,.27,2.1,.05,.16)}
 function land(p,r){const {glint,rock,rim,turf,grass,path,index:k}=year;const edges=[32,18,24,32,8,6,24,8,10][k];cyl(p,k===3?0x47dcd2:year.low,0,.014,0,r+.74,.02,r+.74,edges);
 ring(p,glint,0,.044,0,r+.4,.055).rotation.x=pi/2;
 cyl(p,rock,0,.24,0,r+.1,.47,r,edges);cyl(p,rim,0,.46,0,r,.25,r-.05,edges);
 cyl(p,turf,0,.58,0,r-.28,.26,r-.43,edges);cyl(p,grass,0,.712,0,r-.61,.035,r-.7,edges);
 for(let i=0;i<35;i++){let a=rand()*tau,l=r-.42;let x=Math.sin(a)*l,z=Math.cos(a)*l;
 if(i%3===0)ball(p,rock,x*1.15,.24,z*1.15,.15+rand()*.3,.26,.33);
 if(i%3===1){ball(p,k>=7?navy:k===5?white:k===4?rock:0x28a657,x,.77,z,.35,.28,.34);ball(p,i%2?year.gold:year.glint,x,.99,z,.12)}}
 cyl(p,path,0,.744,.72,r*.54,.025,r*.54,24)}
 function market(p){
 for(let i=-1;i<=1;i++){let h=2.4+(i===0?.52:0),x=i*1.55,c=[0xff8851,0xffc832,0x17baa1][i+1],a=i===0?jade:red;
 box(p,c,x,.7+h/2,-.55,1.55,h,1.8);box(p,white,x,h+.72,-.55,1.63,.15,1.95);
 box(p,red,x,h+.93,-.55,1.58,.35,1.8);box(p,navy,x,1.32,.39,1.19,1.13,.08);
 for(let f of [-.32,.32]){box(p,white,x+f,h+.12,.4,.51,.79,.1);box(p,jade,x+f,h+.12,.46,.38,.64,.07);
 for(let j=0;j<3;j++)box(p,0x65d9ce,x+f,h-.06+j*.18,.5,.37,.04,.04)}
 for(let j=-3;j<=3;j++){box(p,j%2?a:white,x+j*.22,1.97,.8,.223,.12,.9).rotation.x=.34;ball(p,j%2?a:white,x+j*.22,1.79,1.2,.126,.14,.1)}
 box(p,wood,x,1.07,.84,1.25,.58,.5);for(let j=-2;j<=2;j++)ball(p,j%2?gold:red,x+j*.22,1.46,.85,.15)}
 palm(p,-2.7,-.7);tree(p,2.65,-.2,.9)}
 function temple(p){
 for(let j=0;j<3;j++){let r=2.35-j*.46,y=1.05+j*1.15;
 box(p,red,0,y+.3,-.5,r*1.24,1,r*1.16);for(let k=-1;k<=1;k++)box(p,gold,k*r*.41,y+.32,-.49+r*.59,.34,.66,.08);
 let roof=cyl(p,jade,0,y+1,-.5,r*1.15,.78,.48,4);roof.rotation.y=pi/4;cyl(p,gold,0,y+.64,-.5,r*1.16,.1,r*1.16,4).rotation.y=pi/4}
 cyl(p,gold,0,4.97,-.5,.16,.97,.02);ball(p,gold,0,5.15,-.5,.17);
 for(let x of [-1.9,1.9]){cyl(p,wood,x,1.91,1.3,.076,2.5);tree(p,x*1.36,-.6)}
 for(let i=-3;i<=3;i++){let x=i*.54,y=2.62+.05*i*i;box(p,wood,x,y,1.3,.58,.045,.05).rotation.z=i*.17;
 ball(p,i%2?red:gold,x,y-.29,1.3,.19,.26,.19);cyl(p,gold,x,y-.59,1.3,.045,.16)}}
 function gardens(p){for(let [x,z,s] of [[0,-.9,1.1],[-1.95,.1,.67],[1.98,.14,.74]]){
 let t=group(p,x,.75,z);t.scale.setScalar(s);cyl(t,0x007c69,0,1.65,0,.48,3.3,.28);
 cyl(t,0x982688,0,3.5,0,.24,1.18,1.52);cyl(t,0x853997,0,4.13,0,1.63,.16,1.63,24);
 for(let j=0;j<14;j++){let b=group(t);b.rotation.y=j*tau/14;beam(b,pink,[.4,0,0],[.39,2.78,0],.067);beam(b,0xff86b8,[.39,2.78,0],[1.65,4.2,0],.09);ball(b,0xbce447,1.57,4.24,0,.15)}
 ball(t,0x58b938,0,4.22,0,1.21,.45,1.21)}
 tree(p,-1.04,1,.52);tree(p,1.26,1,.7)}
 function estate(p){for(let j=-1;j<=1;j++){let n=j?4:6,x=j*1.54,z=j?-.43:-1.14,c=[0x36b7b3,0xff9968,0x40b1dd][j+1];
 box(p,white,x,.75+n*.38,z,1.54,n*.76,1.5);box(p,c,x,.86+n*.76,z,1.59,.23,1.57);
 box(p,c,x-.65,.75+n*.38,z+.77,.22,n*.76,.1);
 for(let i=0;i<n;i++){for(let f of [-.24,.32])box(p,navy,x+f,1.17+i*.76,z+.77,.41,.42,.055);
 box(p,c,x, .88+i*.76,z+.8,1.54,.15,.13);box(p,0x54889d,x+.78,1.17+i*.76,z,.04,.36,.8)}}
 for(let x of [-2.4,2.45])tree(p,x,.96,.9);box(p,wood,0,1.12,1,1.6,.14,.49);for(let x of [-.6,.6])box(p,navy,x,.9,1,.13,.38,.35)}
 let wheel;
 function flyer(p,root){for(let z of [-1.13,.13])for(let x of [-1.38,1.38])beam(p,white,[x,.76,z],[0,3.14,z],.19);
 wheel=group(root,0,3.14,-.5);let w=group(wheel);for(let z of [-.28,.28])ring(w,white,0,0,z,2.12,.068);
 for(let i=0;i<12;i++){let a=i*tau/12;let x=Math.cos(a)*2.12,y=Math.sin(a)*2.12;
 beam(w,0xffde91,[0,0,0],[x,y,0],.052);ball(w,[red,0x008bce,gold,pink][i%4],x,y,0,.27,.27,.42)}
 ball(w,red,0,0,0,.32,.32,.69);batch(w);palm(p,-2.6,.16,.91);palm(p,2.5,.4,1.1)}
 const roots=[],prizes=[],lights=[],markers=[],grounds=[];
 for(let i=0;i<6;i++){
 let root=group(scene),p=group(root);roots.push(root);grounds.push(group(root));
 if(i<5){
 const prize=group(root,-1.82,.77,1.76);prizes.push(prize);
 cyl(prize,navy,0,.14,0,.6,.28,.47);cyl(prize,gold,0,.35,0,.53,.14);
 prize.visible=false;
 const lamp=group(root,1.8,.75,1.74);cyl(lamp,navy,0,.48,0,.12,.96);cyl(lamp,gold,0,.92,0,.29,.14);
 let gem=ball(lamp,navy,0,1.32,0,.36,.52,.36);lights.push(gem);
 markers.push(new T.Vector3(0,[4.5,5.8,6.1,6.35,5.9][i],-.55));

 }else{
 cyl(p,white,-.85,1.84,-.69,.69,2.28,.46);
 for(let h of [1.23,2.22])cyl(p,red,-.85,h,-.69,.76-h*.10,.42,.72-h*.10);
 cyl(p,navy,-.85,3,-.69,.79,.19);cyl(p,gold,-.85,3.43,-.69,.48,.71);
 cyl(p,red,-.85,3.99,-.69,.8,.57,.06);ball(p,gold,-.85,4.32,-.69,.14);
 }
 if(p.children.length)batch(p)}
 const bridges=roots.slice(0,5).map(()=>{let b=group(scene);
 for(let i=0;i<24;i++){let z=i/24;box(b,i%2?0xc78549:0xd7985a,0,.66,z,1.17,.14,.039);
 if(i%3===0)for(let x of [-.58,.58]){box(b,wood,x,.6,z,.13,1.22,.014);box(b,white,x,1.21,z,.14,.12,.015)}}
 for(let x of [-.58,.58])box(b,wood,x,1.09,.49,.07,.07,.99);batch(b);return b});
 const leo=group(scene),body=group(leo);
 ball(body,white,0,.54,0,.42,.5,.32);
 for(let x of [-.23,.23]){ball(body,white,x,.18,.1,.21,.18,.24);ball(body,white,x*1.94,.59,0,.16,.24,.2)}
 for(let j=0;j<13;j++)ball(body,red,.54*Math.cos(j*tau/13),1.28+.54*Math.sin(j*tau/13),0,.28,.28,.32);
 ball(body,white,0,1.28,.17,.58,.54,.47);
 for(let x of [-1,1]){ball(body,white,.39*x,1.72,.23,.15);ball(body,pink,.39*x,1.72,.34,.08);
 ball(body,navy,.21*x,1.32,.611,.052,.079,.05);ball(body,pink,.29*x,1.17,.55,.079,.05,.04)}
 ball(body,wood,0,1.19,.65,.08,.057,.055);box(body,red,0,.78,0,.76,.13,.64);batch(body);
 // Small waterfront gardens, one plot per page. Plants belong to the
 // selected level. Island mission pages always grow on their own island.
 const gardensByIsland=roots.slice(0,5).map((root,i)=>{
  const plots=[],gems=[],buildings=[];
  for(let j=0;j<12;j++){
   const a=[-1.03,1.04,-.76,.8,-.51,.51,-1.34,1.36,-1.73,1.73,-2.05,2.05][j];
   const plot=group(root,3.14*Math.sin(a),.73,3.14*Math.cos(a));
   const stem=group(plot);
   cyl(stem,0x674125,0,.34,0,.07,.65,.055,6);
   ball(stem,0x197758,0,.67,0,.31,.46,.32);
   ball(stem,0x51c56b,-.04,.84,.03,.28,.34,.28);
   ball(stem,0xc2ea4b,-.06,1,.04,.19,.18,.17);
   batch(stem);
   const bloom=group(plot,0,.97,.21);
   for(let k=0;k<6;k++){
    const a=k*tau/6;ball(bloom,j%2?0xff3f84:0xff7940,Math.sin(a)*.19,Math.cos(a)*.19,0,.143,.15,.12)
   }
   ball(bloom,0xffdb3d,0,0,.09,.14);batch(bloom);bloom.rotation.x=-.55;
   plots.push({plot,stem,bloom})
  }
  // A crystal reef beyond the beach and a tall cup beside the beacon.
  for(let j=0;j<8;j++){
   const a=(j%2?1:-1)*(.45+.2*Math.floor(j/2));
   const gem=group(root,3.84*Math.sin(a),.14,3.84*Math.cos(a));
   const jewel=group(gem);
   cyl(jewel,0x137cbd,0,.18,0,.24,.32,.19,6);
   obj(jewel,geom.diamond??=new T.OctahedronGeometry(.38),j%2?0x3ed3ff:0x45f9fa,0,.79,0,.78,1.37,.78);
   ball(jewel,white,-.11,.89,.16,.064);batch(jewel);gems.push(gem)
  }
  const cup=group(root,2.53,.78,1.18);
  box(cup,navy,0,.12,0,.61,.24,.6);cyl(cup,gold,0,.44,0,.16,.51,.09);
  cyl(cup,gold,0,.94,0,.17,.61,.45,12);
  for(const dx of [-.38,.38])ring(cup,gold,dx,.99,0,.19,.056);
  ring(cup,0xffeb72,0,1.26,0,.45,.052).rotation.x=pi/2;batch(cup);
  for(let j=0;j<3;j++){
   const side=j===0?-1:j===1?1:0;
   const b=group(root,side*1.74,.69,side?-2.24:-2.83);
   const hue=[0x067a92,0xc44c69,0x3951ab,0x14816b,0xe47940][(i+j)%5];
   box(b,hue,0,1.55,0,1.14,3.1,.92);
   for(let f=0;f<5;f++)for(let side of [-1,1]){
    box(b,0xffe571,side*.23,.48+f*.56,.47,.29,.31,.05);
    box(b,white,side*.58,.48+f*.56,0,.05,.31,.55)
   }
   box(b,white,0,3.14,0,1.24,.16,1.04);
   box(b,jade,0,3.39,0,.77,.33,.68);
   cyl(b,navy,0,3.9,0,.034,.9);box(b,gold,.24,4.16,0,.44,.3,.055);
   batch(b);buildings.push(b)
  }
  return {plots,gems,cup,buildings}
 });
 const bow=group(body,0,.78,.44),hat=group(body,0,1.97,.06),badge=group(body,.3,.5,.27),crown=group(body,0,2.04,.03);
 for(const x of [-.15,.15])ball(bow,0x2073ed,x,0,0,.16,.116,.09);
 ball(bow,0x67faff,0,0,.05,.085);batch(bow);
 ball(hat,0x13888c,0,.04,0,.54,.31,.51);ball(hat,0x00b89d,0,-.04,.25,.61,.07,.65);batch(hat);
 for(let i=0;i<5;i++)ball(badge,pink,.1*Math.sin(i*tau/5),.1*Math.cos(i*tau/5),0,.08);
 ball(badge,gold,0,0,.05,.08);batch(badge);
 cyl(crown,gold,0,0,0,.36,.19,.42,12);
 for(let j=0;j<7;j++){
  let t=group(crown,.35*Math.sin(tau*j/7),.2,.35*Math.cos(tau*j/7));
  cyl(t,gold,0,0,0,.19,.32,.015,6);ball(t,0xff5357,0,.17,0,.052)
 }
 batch(crown);
 function grow(m){
  setting.grow(m.islands);
  [bow,hat,badge,crown].forEach((g,i)=>g.visible=m.gear[i]&&(i!==1||!m.gear[3]));
  gardensByIsland.forEach(({plots,gems,cup,buildings},i)=>{
   const a=m.islands[i];
   plots.forEach(({plot,stem,bloom},j)=>{
    plot.visible=j<a.trees;
    bloom.visible=j<a.flowers;
    const size=j<a.flowers?1:Math.min(.92,.59+a.solves*.025);
    stem.scale.setScalar(size);
   });
   gems.forEach((g,j)=>{g.visible=a.crystals>j;g.scale.y=Math.min(1.52,.84+a.crystals*.025)});
   cup.visible=a.cups>0;cup.scale.setScalar(Math.min(1.29,.83+.1*a.cups));
   buildings.forEach((b,j)=>{b.visible=year.index===3&&a.solves>=[5,12,22][j];b.scale.y=Math.min(1.65,.68+a.solves*.019)})
  })
 }
 let setting;
 function changeYear(next){
  if(setting&&year.id===next.id)return;
  year=next;setting?.remove();
  prizes.forEach(p=>{
   p.userData.piece?.removeFromParent();
   const piece=p.userData.piece=stage.souvenir(year.index);
   piece.position.y=[1.63,.49,.66,.46,.5,.52,.72,.88,1.37][year.index];
   p.add(piece)
  });
  if(wheel){wheel.removeFromParent();wheel.traverse(m=>{if(m.isInstancedMesh)m.dispose()});wheel=null}
  for(const name of ['low','high']){
   const n=year[name];
   water.uniforms[name].value.set(n>>16,n>>8&255,n&255).divideScalar(255)
  }
  water.uniforms.kind.value=year.index;
  seed=153+year.index*41;
  grounds.forEach((p,i)=>{
   p.children.forEach(m=>m.dispose?.());p.clear();
   land(p,i===5?3.12:3.65);batch(p)
  });
  bridges.forEach(b=>b.children.forEach(inst=>{
   inst.userData.original??=inst.instanceColor.clone();
   inst.instanceColor.copy(inst.userData.original);
   if(year.index>=5||year.index<3)
    for(let j=0;j<inst.count;j++)inst.setColorAt(j,new T.Color(j%3===0?year.glint:year.rim));
   inst.instanceColor.needsUpdate=true
  }));
  setting=scenery({group,ball,cyl,box,beam,ring,batch,tree,palm,roots,scene,rand,market,temple,gardens,estate,flyer},year);
  markers.forEach((m,i)=>m.y=[
   [5.1,5.83,5.89,6,5.41],[5.56,5.46,5.53,5.63,5.41],[5.32,5.71,5.68,4,5.8],
   [4.56,5.81,6.31,6.33,5.97],[5.9,5.74,5.75,4.96,5.47],[4.6,5.61,6.1,5.82,5.44],
   [5.97,5.81,5.36,5.62,5.6],[5.64,5.74,5.32,5.88,5.4],[6,5.18,5.67,5.23,5.36]
  ][year.index][i]);
  water.uniforms.night.value=0
 }
 changeYear(year);
 const sparks=group(scene);for(let i=0;i<95;i++)ball(sparks,i%2?gold:0xfff2a5,rand()*30-15,rand()*8,rand()*22-11,.05+rand()*.045);batch(sparks);
 let focus=-1,angle=0,zoom=1,width,height,aspect,range=30,view=32,tilt=.59,at=new T.Vector3(),target=at.clone(),night=false,finished=false;
 let travel=[],last=0,time=0,drag=null;
 const treasure=document.getElementById('treasure');
 const shadows=[];
 for(let [i,p] of roots.entries()){
 const shade=new T.Mesh(new T.CircleGeometry(1,24),new T.MeshBasicMaterial({color:0x4f390c,transparent:true,opacity:.16,depthWrite:false}));
 shade.rotation.x=-pi/2;shade.position.set(.22,.769,-.31);shade.scale.set(i===5?1.8:2.54,1.28,1);p.add(shade);shadows.push(shade)
 }
 const under=shadows[0].clone();under.scale.set(.59,.42,1);under.position.set(0,.012,0);leo.add(under);
 const festival=group(scene);
 for(let j=0;j<5;j++){
 const burst=group(festival);for(let i=0;i<23;i++){let a=tau*i/23;let c=[0xffe657,0xff5277,0x44fddf,0xff9b4a,0xffeffd][j];
 let m=ball(burst,c,Math.sin(a),Math.cos(a),rand()*.45,.044,.1,.044);m.rotation.z=-a;m.material=mats['spark'+j]??=new T.MeshBasicMaterial({color:c})}
 }
 function resize(){
 width=canvas.clientWidth;height=canvas.clientHeight;aspect=width/height;renderer.setSize(width,height,false);
 const narrow=aspect<.85;
 const pos=narrow?[[-5,6],[-5,-4],[0,-13],[5,-4],[5,6],[0,1]]:[[-10,3.8],[-8.3,-5.7],[0,-9],[8.3,-5.7],[10,3.8],[0,2.3]];
 tilt=narrow?.91:.63;range=narrow?Math.max(21,35*aspect):Math.max(32,23.1*aspect);
 pos.forEach(([x,z],i)=>roots[i].position.set(x,0,z));
 bridges.forEach((b,i)=>{let a=roots[5].position,d=roots[i].position.clone().sub(a),len=d.length();b.rotation.y=Math.atan2(d.x,d.z);b.scale.z=len-4.96;b.position.copy(a).addScaledVector(d.normalize(),2.5)});
 if(focus<0){leo.position.set(0,.77,pos[5][1]+1);at.set(0,0,narrow?-2.7:-3.65);view=range}
 else go(focus,true);
 }
 function go(i,immediate=false){
 focus=i;angle=0;zoom=1;travel=[];
 const hub=roots[5].position.clone().add(new T.Vector3(0,.77,1));
 if(i<0){travel.push(hub)}
 else{let r=roots[i].position.clone().add(new T.Vector3(-.58,.77,2.14));if(leo.position.distanceTo(hub)>4)travel.push(hub);travel.push(r)}
 if(immediate||reduced){leo.position.copy(travel.at(-1));travel=[]}
 }
 function state(lit,won,cleared){
 prizes.forEach((p,i)=>p.visible=cleared[i]);
 night=won;finished=won;
 lights.forEach((m,i)=>{m.material=lit[i]?(mats.glow??=new T.MeshBasicMaterial({color:0xffdf42})):mats[navy]});

 }
 function draw(t){
 requestAnimationFrame(draw);if(document.hidden||document.querySelector('dialog[open]'))return;
 if(t-last<(reduced?80:25))return;
 let dt=Math.min(.07,(t-last)/1000);last=t;if(!reduced)time+=dt;
 if(stage.draw(t,time,width,height))return;
 let mix=reduced?1:1-Math.exp(-dt*5);
 let near=focus>=0;
 target.set(0,0,aspect<.85?-2.7:-3.65);
 if(near){target.copy(roots[focus].position);target.y=1.56;target.z+=aspect<.85?1.04:.76}
 view+=(((near?Math.max(10,10.7*aspect):range)/zoom)-view)*mix;
 at.lerp(target,mix);let a=tilt+(near?.04:0);
 cam.position.set(Math.sin(angle)*60*Math.cos(a),Math.sin(a)*60,Math.cos(angle)*60*Math.cos(a)).add(at);cam.lookAt(at);
 cam.right=view/2;cam.left=-cam.right;cam.top=view/aspect/2;cam.bottom=-cam.top;cam.updateProjectionMatrix();cam.updateMatrixWorld();
 if(travel.length){let d=travel[0].clone().sub(leo.position);leo.rotation.y=Math.atan2(d.x,d.z);
 if(d.length()<dt*14){leo.position.copy(travel.shift())}else leo.position.addScaledVector(d.normalize(),dt*14)}
 else leo.rotation.y=angle+.15*Math.sin(time*1.5);
 body.rotation.x=-.19;body.position.y=travel.length?.21*Math.abs(Math.sin(time*16)):.042*Math.sin(time*3);
 if(wheel)wheel.rotation.z=time*.13;
 setting.tick(time,aspect<.85);
 prizes.forEach((p,i)=>{if(p.visible)p.userData.piece.rotation.y=.55*Math.sin(time*1.6+i)});
 lights.forEach((m,i)=>{m.position.y=1.33+.12*Math.sin(time*2+i);m.rotation.y=time});
 water.uniforms.time.value=time;water.uniforms.night.value+=((night?1:0)-water.uniforms.night.value)*mix;
 hemi.intensity=1.94-water.uniforms.night.value*.9;sun.intensity=2.05-water.uniforms.night.value*1.21;
 sparks.visible=finished;sparks.position.y=Math.sin(time)*.6;sparks.rotation.y=time*.12;
 pins.forEach((p,i)=>{let v=markers[i].clone().add(roots[i].position).project(cam);
 p.hidden=near||Math.abs(v.x)>1||Math.abs(v.y)>1;
 p.style.left=Math.max(p.offsetWidth/2+5,Math.min(width-p.offsetWidth/2-5,(v.x+1)*width/2))+'px';
 p.style.top=Math.max(width<880?110:80,(1-v.y)*height/2)+'px'});
 treasure.hidden=!near||!treasure.dataset.ready||Math.cos(angle)>-.12;
 if(!treasure.hidden){let v=roots[focus].position.clone().add(new T.Vector3(.2,1.64+.14*Math.sin(time*3),-2.57)).project(cam);
 treasure.style.left=((v.x+1)*width/2)+'px';treasure.style.top=((1-v.y)*height/2)+'px'}
 festival.visible=finished&&!near;
 if(festival.visible)festival.children.forEach((f,j)=>{
 let k=reduced?.41:((time*.41+j*.39)%1);
 f.position.copy(roots[j].position);f.position.y=4+2.4*k-3*k*k;f.scale.setScalar(.12+2.2*Math.sqrt(k));f.visible=k<.88;
 f.children.forEach(s=>s.scale.setScalar(.09*(1-k)+.025))});
 renderer.render(scene,cam)}
 canvas.onpointerdown=e=>{drag={x:e.clientX,y:e.clientY,a:angle};canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag)angle=drag.a-(e.clientX-drag.x)*.007};
 canvas.onpointercancel=()=>drag=null;
 canvas.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6&&focus<0){
 let ray=new T.Raycaster();ray.setFromCamera(new T.Vector2(2*e.clientX/width-1,1-2*e.clientY/height),cam);
 let hit=ray.intersectObjects(roots.slice(0,5),true).find(h=>{for(let n=h.object;n;n=n.parent)if(!n.visible)return false;return true});if(hit){let o=hit.object;while(o.parent!==scene)o=o.parent;visit(roots.indexOf(o))}}
 drag=null};
 function magnify(f){zoom=T.MathUtils.clamp(zoom*f,.7,1.95)}
 canvas.onwheel=e=>{e.preventDefault();magnify(e.deltaY>0?.9:1.11)};
 addEventListener('resize',resize);resize();requestAnimationFrame(draw);
 return {play:stage.set,go,state,grow,changeYear,magnify,turn:d=>angle+=d};
}
