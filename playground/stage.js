// Draw the playable diorama with the same WebGL context and water shader as the bay.
// World units on the play plane are projected to 720 x 450 for precise touch targets.
export function makeStage({T,renderer,water,group,ball,cyl,box,beam,ring}){
 const scene=new T.Scene(),cam=new T.OrthographicCamera(-360,360,225,-225,.1,2400);
 const t=.94,sl=Math.sin(t),cs=Math.cos(t);
 cam.position.set(0,1100*sl,1100*cs);cam.lookAt(0,0,0);
 const sun=new T.DirectionalLight(0xfff4dc,2.28);sun.position.set(-400,800,540);
 scene.add(sun,new T.HemisphereLight(0xfffff2,0xbaceff,1.97));
 const ground=water.clone();
 ground.vertexShader=ground.vertexShader.replace('loc=w.xz;','loc=w.xz/37.;');
 const field=new T.Mesh(new T.PlaneGeometry(300,300),ground);
 field.rotation.x=-Math.PI/2;field.position.y=-72;field.scale.setScalar(42);scene.add(field);
 const pi=Math.PI,white=0xfff5d8,dark=0x142545,red=0xfa4756,gold=0xffb51a,wood=0x8a4a30,teal=0x049bac,leaf=0x36a535;
 const shapes=new Map();
 function make(type,color){
  const n=new T.Group();
  const shadow=ball(n,0x0f4363,1,-6,2,28,1,19);
  const sides=fn=>{for(let i of [-1,1])fn(i)};
  const eye=(x,y,z)=>{ball(n,dark,x,y,z,4.2,6,4.2);ball(n,white,x-1,y+2,z+3.9,1.3)};

  function disc(c,r,h){cyl(n,0x224360,0,-2,0,r,h,r,20);cyl(n,c,0,h/2-1,0,r,3,r,20)}
  if(type==='tile'){
   shadow.visible=false;box(n,0x193c59,0,-6,0,101,11,117);box(n,color,0,1,0,98,5,114)
  }else if(type==='balloon'){
   shadow.visible=false;
   beam(n,white,[0,-61,0],[0,-103,0],2);
   cyl(n,color,0,-63,0,9,13,2,8);
   ball(n,color,0,0,0,59,69,58);ball(n,white,-32,47,12,8,12,6)
  }else if(type==='basket'){
   box(n,wood,0,-7,0,242,48,54);box(n,gold,0,15,0,253,12,60);
   for(let i=-5;i<=5;i++)box(n,0xf09837,i*21,-9,28,16,30,5)
  }else if(type==='lily'){
   shadow.scale.set(66,1,44);ball(n,color,0,1,0,73,9,47);
   for(let j=0;j<6;j++){let a=j*pi/3;beam(n,leaf,[0,10,0],[57*Math.sin(a),6,36*Math.cos(a)],2)}
   ball(n,0xff86bd,-52,10,12,10,8,11);ball(n,gold,-52,15,14,5)
  }else if(type==='frog'){
   ball(n,leaf,0,2,0,28,16,18);ball(n,0x9be244,0,12,0,32,21,22);
   sides(i=>{ball(n,leaf,i*24,3,14,15,8,11);ball(n,white,i*15,28,2,12);eye(i*15,33,10)});
   ball(n,dark,0,13,21,6,2,1)
  }else if(type==='pearl'){
   ball(n,0xb299ea,0,3,5,25,15,22);ball(n,white,0,14,0,21);ball(n,0x9beaff,-8,31,10,6)
  }else if(type==='sub'){
   ball(n,gold,0,12,0,43,20,21);box(n,red,-34,13,0,13,35,11);
   for(let x of [-12,9,26]){ball(n,dark,x,21,12,9);ball(n,0x60edfc,x,24,15,6)}
   box(n,red,0,36,-3,6,17,6);box(n,red,5,45,-3,16,6,6)
  }else if(type==='flag'){
   cyl(n,wood,-10,20,0,3,55);box(n,red,7,41,0,36,26,7);
   box(n,white,7,41,4,7,18,3);box(n,white,7,41,4,20,6,3);ball(n,leaf,-10,3,0,20,6,16)
  }else if(type==='rock'||type==='storm'){
   for(let i=-1;i<2;i++)ball(n,i?0x71758c:0x373e58,i*19,i?9:20,i?6:-5,19,i?18:29,19);
   if(type==='storm'){beam(n,gold,[8,31,16],[-6,13,20],6);beam(n,gold,[7,13,20],[-9,-7,24],6)}
  }else if(type==='tree'){
   cyl(n,wood,0,12,2,6,25);ball(n,leaf,0,33,-1,25,26,24);ball(n,0xaadc3d,-6,46,-4,19,18,17);
   ball(n,red,12,46,16,5);ball(n,gold,-16,38,17,5)
  }else if(type==='sand')disc(color,49,10);
  else if(type==='camel'){
   ball(n,0xd57927,-3,14,0,26,19,16);ball(n,0xda8229,-6,29,0,14,13,13);
   beam(n,0xdd923b,[14,18,0],[19,48,0],13);ball(n,0xffab4c,23,48,0,14,11,11);
   eye(24,53,9);sides(i=>box(n,wood,i*14,2,6,6,21,8));box(n,red,-5,21,11,19,13,8)
  }else if(type==='chest'){
   box(n,wood,0,14,0,51,32,33);box(n,gold,0,33,0,55,12,36);
   sides(i=>box(n,gold,16*i,15,0,5,36,36));box(n,gold,0,17,18,15,13,6)
  }else if(type==='camp'){
   cyl(n,0xf8793b,0,22,0,37,48,1,4).rotation.y=pi/4;box(n,wood,0,10,20,16,20,3)
  }else if(type==='penguin'){
   ball(n,dark,0,11,0,25,30,22);ball(n,white,0,13,11,19,22,18);
   ball(n,dark,0,35,0,22);sides(i=>{ball(n,white,i*8,41,14,8);eye(i*8,43,19);ball(n,gold,i*10,-2,17,10,4,8)});
   ball(n,gold,0,34,23,7,4,6)
  }else if(type==='hoop'){
   shadow.visible=false;ring(n,gold,0,6,0,37,8).rotation.x=t-pi/2;
   ring(n,white,0,6,0,36,3).rotation.x=t-pi/2
  }else if(type==='blimp'){
   ball(n,gold,0,15,0,43,20,19);box(n,wood,0,-4,6,24,12,13);
   sides(i=>ring(n,red,i*16,15,0,18,2.6).rotation.y=pi/2);
   box(n,red,-36,15,0,12,29,7)
  }else if(type==='pulse'){
   shadow.visible=false;ball(n,gold,0,0,0,25);ball(n,white,0,14,10,14)
  }else if(type==='probe'){
   shadow.visible=false;cyl(n,white,0,0,0,14,52);cyl(n,red,0,39,0,15,26,1);
   ball(n,teal,0,8,13,9);sides(i=>box(n,red,i*16,-16,0,9,23,9));cyl(n,gold,0,-39,0,1,27,11);
   n.rotation.x=-(pi/2-t)
  }
  return n
 }
 let items=[],motion,view;
 function set(list,animation,element){
  if(!list){items.forEach(v=>scene.remove(v.mesh));items=[];view=null;return}
  view=element;
  motion=animation;items.forEach(v=>scene.remove(v.mesh));
  const count=new Map();
  items=list.map(v=>{
   const key=v.type+'/'+v.tint,j=count.get(key)||0;count.set(key,j+1);
   if(!shapes.has(key))shapes.set(key,[]);
   const pool=shapes.get(key),mesh=pool[j]??=make(v.type,v.tint);
   mesh.scale.setScalar(v.size);scene.add(mesh);return {...v,mesh}
  })
 }
 function draw(now,time,W,H){
  if(!view)return false;
  const r=view.getBoundingClientRect();
  if(!r.width||!r.height)return false;
  let f=motion&&motion.duration?Math.max(0,Math.min(1,(performance.now()-motion.stamp)/motion.duration)):1;
  for(const {mesh,type,x,y,key,turn} of items){
   let u=x,v=y;
   if(key&&motion?.key===key&&f<1){
    const p=motion.path,z=f*(p.length-1),i=Math.floor(z),a=p[i],b=p[i+1];
    u=a[0]+(b[0]-a[0])*(z-i);v=a[1]+(b[1]-a[1])*(z-i);
    if(type==='probe')mesh.rotation.z=-Math.atan2(b[0]-a[0],a[1]-b[1])
   }else if(type==='probe')mesh.rotation.z=-.41;
   if(type==='balloon'||type==='blimp'||type==='frog'||type==='pearl')v+=Math.sin(time*2.5+x)*3;
   const bias=['tile','lily','sand'].includes(type)?-5:12;
   mesh.position.set(u-360,bias,(v-225+bias*cs)/sl)
  }
  // Fit the camera to the stage rectangle, keeping full-bleed animated scenery.
  cam.left=-360-r.left*720/r.width;cam.right=cam.left+W*720/r.width;
  cam.top=225+r.top*450/r.height;cam.bottom=cam.top-H*450/r.height;
  cam.updateProjectionMatrix();
  for(const k of ['kind','low','high'])ground.uniforms[k].value=water.uniforms[k].value;
  ground.uniforms.time.value=time;
  renderer.render(scene,cam);return true
 }
 // Reuse a pocket-sized game piece as the permanent award on each island.
 function souvenir(index){
  const type=['balloon','frog','sub','tree','camel','penguin','blimp','pulse','probe'][index];
  const n=make(type,red);
  n.scale.setScalar(index===0?.011:.018);
  if(type==='probe')n.rotation.x=0;
  return n
 }
 return {set,draw,souvenir}
}
