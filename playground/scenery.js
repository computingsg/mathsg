// All scenery is built from the game's shared geometries and materials.
// A moving part is batched separately from its stationary base.
export function scenery({group,ball,cyl,box,beam,ring,batch,tree,palm,roots,scene,rand,market,temple,gardens,estate,flyer},year){
 const {id,index:k,gold:accent}=year;
 const pi=Math.PI,tau=2*pi,white=0xfffbec,red=0xed3a42,rose=0xfc5791,orange=0xff862e,yellow=0xffc32f,blue=0x2286db,teal=0x00b7a4,green=0x67bc3b,leaf=0x10805a,ink=0x15214d,purple=0x854bd3,ice=0x84e6ff,brown=0x8d472b,cyan=0x23ffe9,steel=0x50618e;
 const candy=[rose,orange,yellow,green,teal,blue,purple];
 const nodes=[],moves=[];
 function layer(root,...pos){const n=group(root,...pos);nodes.push(n);return n}
 function spin(root,x,y,z,speed,axis='z'){
  const n=layer(root,x,y,z);moves.push(t=>n.rotation[axis]=t*speed);return n
 }
 function sides(draw){for(const s of [-1,1])draw(s)}
 function radial(p,n,fn){for(let j=0;j<n;j++){const a=group(p);a.rotation.y=tau*j/n;fn(a,j)}}
 function mounted(p,x,z,size=1){const a=group(p,x,.75,z);a.scale.setScalar(size);return a}
 function face(p,y,z,w=1){
  sides(s=>{ball(p,ink,s*.42*w,y,z,.095*w,.14*w,.085*w);ball(p,white,s*.42*w-.02,y+.05*w,z+.073*w,.034*w);ball(p,rose,s*.66*w,y-.14*w,z-.07*w,.14*w,.073*w,.062*w)});
  ball(p,ink,0,y-.18*w,z+.05*w,.105*w,.065*w,.06*w)
 }
 function sweet(p,x,z,s,c){
  const a=mounted(p,x,z,s);a.rotation.z=x>0?-.16:.16;
  cyl(a,white,0,1,0,.075,2);ball(a,c,0,2,0,.65,.65,.22);
  ring(a,white,0,2,.11,.46,.075);ring(a,white,0,2,.21,.2,.056)
 }
 function fan(p,r,x,z,h,scale,fun){
  cyl(p,white,x,.75+h*.5,z,.22*scale,h,.13*scale);
  const a=spin(r,x,.75+h,z+.16,fun?1.1:-.69);a.scale.setScalar(scale);
  for(let j=0;j<(fun?6:3);j++){
   const q=group(a);q.rotation.z=tau*j/(fun?6:3);
   beam(q,white,[0,0,0],[0,1.55,0],.12);
   if(fun)ball(q,candy[j],.24,1,0,.41,.85,.11).rotation.z=.41;
   else{box(q,white,0,1,0,.23,1.56,.13);box(q,orange,0,1.65,0,.24,.23,.14)}
  }
  ball(a,fun?yellow:blue,0,0,.12,.3);batch(a)
 }
 function castle(p,snow){
  const body=snow?0xbff6ff:0xffafb4,cap=snow?blue:purple;
  for(let j=-1;j<=1;j++){
   let x=j*1.45,h=j?2.1:3.2,z=j?-.3:-.97;
   cyl(p,body,x,.75+h/2,z,.79,h,.79,10);
   cyl(p,white,x,h+.68,z,.89,.32,.89,10);
   cyl(p,j?cap:snow?0x735de9:rose,x,h+1.37,z,1,1.43,.02,10);
   ball(p,snow?ice:yellow,x,h+2.1,z,.17);
   box(p,cap,x,h+.12,z+.78,.34,.64,.08)
  }
  box(p,body,0,1.35,.31,3.32,1.3,.62);
  for(let j=-3;j<=3;j++)box(p,white,j*.48,2.1,.31,.29,.33,.6);
  box(p,cap,0,1.2,.65,.92,.94,.14);ball(p,cap,0,1.67,.65,.46,.46,.09)
 }
 function fair(p,r,i){
  if(i===0){
   for(let j=0;j<3;j++){
    let y=1.19+j*.9,w=1.98-.46*j;
    cyl(p,[rose,yellow,teal][j],0,y,-.54,w,.88);cyl(p,white,0,y+.39,-.54,w+.05,.2);
    const a=group(p,0,y+.3,-.54);
    radial(a,18,(n,l)=>ball(n,white,w,0,0,.108,.15+(l%2)*.13,.19));
    radial(a,12,(n,l)=>ball(n,candy[l%7],w-.12,.3,0,.14))
   }
   ball(p,red,0,3.94,-.54,.49);beam(p,leaf,[0,4,-.54],[.21,4.71,-.54],.1);
   ball(p,green,.47,4.53,-.54,.38,.13,.16).rotation.z=.3
  }
  if(i===1){
   const a=mounted(p,0,-.65,1.17);
   ball(a,orange,0,1,0,1.07,1.1,.82);ball(a,white,0,.85,.47,.83,.8,.47);
   sides(s=>{ball(a,orange,s*1.04,3.1,0,.57);ball(a,rose,s*1.04,3.1,.3,.34);
    ball(a,orange,1.13*s,1.3,0,.44,.68,.48).rotation.z=s*.7;ball(a,orange,s*.87,.4,.57,.54)});
   ball(a,0xffaf47,0,2.42,0,1.42,1.24,1.1);ball(a,white,0,2.15,.95,.64,.46,.24);
   face(a,2.5,1.06,1.21);sides(s=>ball(a,red,.22*s,1.42,.9,.24,.19,.1))
  }
  if(i===2){
   for(let j=0;j<7;j++)ring(p,candy[j],0,1,-.65,2.5-.209*j,.137);
   sides(s=>{for(let j=0;j<4;j++)ball(p,white,s*(1.35+j*.46),1.13+.62*Math.sin(j),-.45,.55,.64,.8)});
   const a=spin(r,0,3.95,-.66,.45,'y');ball(a,yellow,0,0,0,.74);
   for(let j=0;j<12;j++){let t=j*tau/12;ball(a,yellow,Math.sin(t),Math.cos(t),0,.1,.24,.09).rotation.z=-t}batch(a)
  }
  if(i===3)castle(p,false);
  if(i===4){fan(p,r,0,-1.14,2.6,1.21,true);sides(s=>fan(p,r,s*1.93,.24,1.45,.61,true))}
  if(i!==2&&i!==4)sides(s=>sweet(p,2.37*s,.08,.8,s>0?teal:rose))
 }
 function mushroom(p,x,z,s,c){
  const a=mounted(p,x,z,s);cyl(a,white,0,1.07,0,.67,2.14,.44);
  ball(a,c,0,2.19,0,1.47,1.04,1.47);
  radial(a,8,n=>ball(n,white,1.14,2.78,0,.23,.1,.2).rotation.z=-.7);
  ball(a,white,0,3.19,0,.29,.094,.3);
  box(a,brown,0,.48,.61,.58,.96,.14);ball(a,brown,0,.94,.57,.31,.3,.14);
  ball(a,yellow,.18,.58,.72,.055)
 }
 function orchid(p,x,z,s,c){
  const a=mounted(p,x,z,s);cyl(a,leaf,0,1.1,0,.095,2.2);
  sides(d=>ball(a,green,.47*d,.72,0,.71,.21,.24).rotation.z=d*.68);
  const b=group(a,0,2.5,0);b.rotation.x=-.43;
  for(let j=0;j<6;j++){let t=j*pi/3;ball(b,c,.68*Math.sin(t),.68*Math.cos(t),0,.51,.82,.29).rotation.z=-t}
  ball(b,yellow,0,0,.22,.58,.58,.25)
 }
 function forest(p,r,i){
  if(!i){mushroom(p,0,-.78,1.3,red);sides(s=>mushroom(p,s*2,.1,.59,s>0?orange:rose))}
  if(i===1){
   cyl(p,brown,0,2,-.6,.69,2.8,.51,8);box(p,brown,0,2.47,-.5,3.62,.26,2.6);
   box(p,0xe79548,0,3.24,-.53,2.87,1.4,1.84);
   cyl(p,leaf,0,4.34,-.55,2.43,1,.39,4).rotation.y=pi/4;
   sides(s=>{box(p,ink,s*.78,3.24,.41,.61,.68,.1);beam(p,brown,[.36*s,.78,1.18],[.36*s,2.54,.78],.12)});
   for(let j=0;j<6;j++)box(p,yellow,0,1+j*.27,1.14-.06*j,.83,.1,.1)
  }
  if(i===2){
   const a=mounted(p,-.25,-.54,1.08);
   ball(a,brown,0,.21,0,1.94,.35,.5);
   ball(a,ink,0,1.49,0,1.1,1.46,.92);ball(a,white,0,1.57,.52,.84,1.16,.48);
   ball(a,ink,0,2.78,0,1.19);
   sides(s=>{ball(a,teal,s,1.52,0,.36,.83,.71);ball(a,orange,s*.5,.47,.39,.43,.2,.5);
    ball(a,white,s*.42,2.96,.89,.39);ball(a,ink,s*.42,2.96,1.17,.19)});
   ball(a,orange,.4,2.57,1.1,1.31,.46,.53);ball(a,ink,1.46,2.49,1.11,.29,.35,.4)
  }
  if(i===3){orchid(p,0,-1.29,1.12,rose);sides(s=>orchid(p,s*1.71,.3,.73,s<0?purple:white))}
  if(i===4){
   for(let j=-2;j<=2;j++){
    let h=3.87-Math.abs(j)*.68;
    ball(p,0x567266,j,.77,-1.13,1.03,h,1);
    ball(p,green,j,.74+h,-1.13,.86,.27,.8)
   }
   for(let j=-1;j<=1;j++){
    const drop=layer(r,j*.55,3,.21);
    ball(drop,white,0,0,0,.083,.27,.085);batch(drop);
    moves.push(t=>drop.position.y=3.79-((t*2.61+j+2)%2.8));
    box(p,j===0?ice:teal,j*.55,2.38,-.04,.56,3.21,.35).rotation.x=-.09;
    ball(p,white,j*.56,.96,.33,.69,.33,.68)
   }
   sides(s=>{for(let j=0;j<4;j++)cyl(p,green,s*2.42,1.12+j*.74,.46,.15,.72,.11)})
  }
  if(i!==4)sides(s=>palm(p,2.53*s,-.89,.84))
 }
 function coral(p,x,z,s,c){
  const a=mounted(p,x,z,s);
  for(const [dx,h] of [[0,2.6],[-.57,1.71],[.57,2.13]]){
   beam(a,c,[0,.4,0],[dx,.98,0],.24);cyl(a,c,dx,h/2+.44,0,.17,h-.88,.15,8);ball(a,c,dx,h,0,.16)
  }
 }
 function turtle(p){
  ball(p,leaf,0,0,0,1.41,.83,1.56);ball(p,green,0,.45,0,1.23,.49,1.22);
  radial(p,7,a=>ball(a,teal,.85,.71,0,.31,.13,.31));
  sides(s=>{for(let j of [-1,1])ball(p,teal,s*1.36,0,.71*j,.82,.23,.43).rotation.y=s*j*.36});
  ball(p,green,0,.04,1.56,.72,.63,.76);face(p,.11,2.23,.72)
 }
 function reef(p,r,i){
  if(i===0){
   const a=mounted(p,0,-.24);a.rotation.x=-.21;
   for(let j=-4;j<=4;j++){let t=j*.28;
    ball(a,j%2?rose:0xff92ce,1.22*Math.sin(t),1.91*Math.cos(t),-.67,.65,1.94,.43).rotation.z=-t;
    ball(a,j%2?rose:0xffa3cd,j*.42,.24,.38,.53,.27,1.38)}
   ball(a,white,0,1.43,.66,1.11);ball(a,ice,-.31,1.98,1.5,.21)
  }
  if(i===1)for(let j=-2;j<=2;j++)coral(p,j,-1+Math.abs(j)*.55,1.69-.42*Math.abs(j),[yellow,rose,orange,purple,yellow][j+2]);
  if(i===2){
   ball(p,yellow,0,2.19,-.48,2.19,1.24,1.13);box(p,orange,0,3.44,-.48,1.48,.61,.78);
   cyl(p,steel,0,4,-.48,.14,.98);box(p,steel,.21,4.49,-.48,.59,.26,.28);
   for(let j=-1;j<=1;j++){ring(p,steel,j,2.2,.63,.379,.102);ball(p,ice,j,2.2,.62,.39,.38,.13)}
   box(p,red,-2.09,2.22,-.48,.56,1.48,.37)
  }
  if(i===3){const a=layer(r,0,2,-.61);turtle(a);a.rotation.x=-.25;batch(a);moves.push(t=>a.position.y=2+.24*Math.sin(t*1.7))}
  if(i===4)for(let j=-1;j<=1;j++){
   const a=layer(r,j*1.94,3,j?0:-1);a.scale.setScalar(j?.67:1.17);
   ball(a,j?purple:rose,0,0,0,1.16,.9,1.12);face(a,0,1.06);
   radial(a,9,(n,l)=>{cyl(n,l%2?ice:0xffa6da,.77,-1.09,0,.083,1.25+.56*(l%2))});
   batch(a);moves.push(t=>a.position.y=(j?2.45:3.62)+.31*Math.sin(t*1.78+j))
  }
  if(i!==1)sides(s=>coral(p,s*2.43,.33,.58,s>0?rose:orange))
 }
 function dune(p,r,i){
  const stone=0xffae48;
  if(!i)for(let j=-1;j<=1;j++){
   const a=mounted(p,1.81*j,j?.33:-.93,j?.66:1.21);
   for(let l=-1;l<=1;l++){
    const h=l?1.64+l*.36:3.26;
    cyl(a,leaf,l*.85,h/2+.43,0,.34,h-.86);ball(a,leaf,l*.85,h,0,.34);
    if(l)beam(a,leaf,[0,.69,0],[l*.85,.91,0],.54);
    else ball(a,rose,0,h+.36,0,.28,.23,.26)
   }
  }
  if(i===1){
   for(let j=0;j<3;j++)box(p,stone,0,.89+.27*j,-.6,4.5-j*.4,.32,2.52-j*.38);
   for(let j=-1;j<=1;j++)cyl(p,white,j*1.36,2.44,-.52,.36,2.12,.26,8);
   box(p,stone,0,3.58,-.55,3.98,.32,2.12);
   ring(p,yellow,0,4.44,-.57,.82,.13);ball(p,orange,0,4.44,-.57,.57);
   const sun=spin(r,0,4.44,-.57,.37);
   for(let j=0;j<12;j++){const t=tau*j/12;box(sun,yellow,Math.sin(t)*1.08,Math.cos(t)*1.08,0,.095,.36,.09).rotation.z=-t}
   batch(sun)
  }
  if(i===2){
   for(const [x,z,s] of [[0,-1,1.3],[-1.62,.62,.58],[1.66,.6,.65]]){
    const a=mounted(p,x,z,s);
    for(let j=0;j<10;j++)box(a,j===9?yellow:j%2?stone:0xffcf6d,0,.17+j*.34,0,3.19-j*.312,.345,3.19-j*.312)
   }
  }
  if(i===3)for(let j=-1;j<=1;j++){
   const a=mounted(p,j*1.48,j?0:-1,j?.8:1.1);
   box(a,white,0,1,0,1.61,2,1.66);box(a,brown,0,.75,.84,.81,1.52,.08);
   ball(a,j?red:teal,0,2,0,1.1,1,1.1);cyl(a,yellow,0,3,0,.09,.81,.03)
  }
  if(i===4){
   for(let y of [1,4.36])cyl(p,brown,0,y,-.53,1.68,.29);
   sides(s=>{for(let z of [-1.19,.18])cyl(p,yellow,1.14*s,2.69,z,.093,3.4)});
   cyl(p,white,0,3.42,-.53,.08,1.53,1.13);cyl(p,stone,0,1.92,-.53,1.13,1.53,.08);
   ring(p,yellow,0,2.68,-.53,.22,.08).rotation.x=pi/2
  }
  if(i!==0)sides(s=>palm(p,s*2.49,-.52,.86))
 }
 function pine(p,x,z,s){
  const a=mounted(p,x,z,s);cyl(a,brown,0,.43,0,.19,.89);
  for(let j=0;j<3;j++){
   cyl(a,leaf,0,1.21+j*.81,0,1.21-.21*j,1.72,.04,8);
   cyl(a,white,0,1.46+j*.81,0,1-.17*j,1.43,.02,8)
  }
 }
 function dish(p,r,x,z,y,c){
  cyl(p,steel,x,(y+.7)/2,z,.44,y-.7,.29);
  const a=spin(r,x,y,z,.62,'y'),b=group(a);b.rotation.x=.92;
  cyl(b,c,0,.33,0,.32,.72,1.61,20);ring(b,steel,0,.7,0,1.61,.084).rotation.x=pi/2;
  cyl(b,steel,0,.94,0,.065,1.38);ball(b,orange,0,1.67,0,.18);batch(a)
 }
 function polar(p,r,i){
  if(i===0){
   ball(p,white,0,.87,-.65,2.03,2.13,2);
   for(let j=0;j<3;j++)ring(p,ice,0,1.2+j*.54,-.65,2-j*j*.14,.05).rotation.x=pi/2;
   ball(p,ice,0,.81,1.21,.9,1.06,.76);ball(p,ink,0,.81,1.54,.65,.79,.49)
  }
  if(i===1){pine(p,0,-1.2,1.13);sides(s=>pine(p,s*1.52,.15,.78));pine(p,.34,.71,.55)}
  if(i===2)castle(p,true);
  if(i===3)for(let j=-1;j<=1;j++){
   const a=mounted(p,1.58*j,j?.47:-.85,j?.65:1.18);
   ball(a,ink,0,1.41,0,1.06,1.5,.91);ball(a,white,0,1.37,.53,.88,1.16,.54);
   ball(a,ink,0,2.66,0,1.03,.99,.87);
   sides(s=>{ball(a,orange,s*.48,.18,.54,.43,.18,.61);ball(a,white,s*.33,2.61,.68,.41,.42,.22);
    ball(a,ink,s*.34,2.74,.86,.12);ball(a,ink,s*1.05,1.44,0,.26,.8,.41).rotation.z=.52*s});
   ball(a,orange,0,2.4,.91,.29,.14,.29);cyl(a,red,0,2.03,0,.94,.28)
  }
  if(i===4)dish(p,r,0,-.64,2.55,white);
  if(i!==1)sides(s=>{for(let j=0;j<3;j++)cyl(p,j%2?blue:ice,s*(2.32+j*.17),1.6-j*.21,j*.37-.51,.41,1.7-j*.42,.02,5)})
 }
 function zeppelin(a){
  ball(a,0xffb648,0,0,0,2.48,1.03,1.02);
  for(let j=-1;j<=1;j++)ring(a,red,j*1.29,0,0,j?.87:1.02,.09).rotation.y=pi/2;
  box(a,steel,0,-1.12,0,1.45,.65,.68);
  for(let j=-1;j<=1;j++)box(a,ice,j*.41,-1.13,.36,.28,.38,.09);
  box(a,red,-2.11,0,0,.72,1.81,.1);box(a,red,-2.11,0,0,.72,.1,1.83)
 }
 function rocket(a){
  cyl(a,white,0,0,0,.71,2.84,.69);cyl(a,red,0,2,0,.74,1.18,.025);
  ring(a,steel,0,.57,.69,.33,.082);ball(a,cyan,0,.57,.71,.31,.31,.088);
  radial(a,4,n=>{box(n,red,.87,-1.04,0,.44,1.59,.14).rotation.z=.37});
  cyl(a,steel,0,-1.56,0,.53,.36,.42);cyl(a,orange,0,-1.98,0,.03,.64,.37)
 }
 function gate(p,r,h,c){
  const a=spin(r,0,2.84,-.69,.43);
  ring(a,c,0,0,0,1.92,.22);ring(a,h,0,0,0,1.52,.09);
  for(let j=0;j<12;j++){let t=tau*j/12;box(a,h,1.93*Math.sin(t),1.93*Math.cos(t),0,.43,.59,.56).rotation.z=-t}
  batch(a);sides(s=>box(p,h,1.55*s,1.36,-.69,.63,1.84,.88))
 }
 function clouds(p,r,i){
  if(i===0){fan(p,r,0,-1.23,2.91,1.09,false);sides(s=>fan(p,r,s*1.73,.48,1.73,.69,false))}
  if(i===1){
   cyl(p,steel,0,2.23,-.64,.72,3,.52,8);
   cyl(p,white,0,3.71,-.64,1,.6,1.49,8);cyl(p,blue,0,4.31,-.64,1.54,.63,1.31,8);
   cyl(p,white,0,4.75,-.64,1.52,.24,1.49,8);ball(p,orange,0,5.13,-.64,.31)
  }
  if(i===2){
   let a=layer(r,0,3.24,-.67);zeppelin(a);a.rotation.y=-.26;batch(a);moves.push(t=>a.position.y=3.24+.22*Math.sin(t))
  }
  if(i===3){
   cyl(p,white,0,1.64,-.68,1.62,1.82);
   ball(p,blue,0,2.41,-.68,1.7,1.85,1.7);
   const a=group(p,.64,3.52,.16);a.rotation.z=-.79;a.rotation.x=.45;
   cyl(a,steel,0,.63,0,.42,2.13,.55);cyl(a,yellow,0,1.7,0,.64,.34);cyl(a,ink,0,1.88,0,.48,.04)
  }
  if(i===4)gate(p,r,white,yellow);
  sides(s=>{for(let j=0;j<3;j++)ball(p,white,s*(2.17+j*.32),.95+.44*(j%2),-.37+j*.48,.73,.64,.64)})
 }
 function city(p,r,i){
  const c=[cyan,rose,yellow,ice,0xb887ff][i];
  if(i===0){
   const a=spin(r,0,3.12,-.64,.62,'y'),b=group(a);b.rotation.z=.76;b.rotation.x=.61;
   box(b,ink,0,0,0,2.19,2.19,2.19);sides(x=>sides(y=>{
    box(b,c,x*1.1,y*1.1,0,.09,.09,2.26);box(b,c,x*1.1,0,y*1.1,.09,2.26,.09);box(b,c,0,x*1.1,y*1.1,2.26,.09,.09)
   }));batch(a);cyl(p,steel,0,1,-.64,1.59,.47,1.43,6)
  }
  if(i===1)for(let j=-2;j<=2;j++){
   let h=4.31-Math.abs(j)*1.1,z=-1+Math.abs(j)*.6;
   box(p,ink,j,.76+h/2,z,.91,h,1.03);
   for(let d=0;d<h;d+=.39)box(p,j%2?cyan:c,j,.78+d,z,.94,.09,1.06)
  }
  if(i===2){
   const a=mounted(p,0,-.61);box(a,steel,0,1,0,1.88,1.93,1.41);
   box(a,c,0,2.81,0,3.38,1.87,1.96);box(a,ink,0,2.81,1,2.99,1.33,.06);
   sides(s=>{box(a,cyan,s*.61,2.91,1.07,.26,.58,.11);box(a,c,s*1.38,1.12,0,.59,1.17,1.11)});
   cyl(a,white,0,3.99,0,.05,.78);ball(a,rose,0,4.41,0,.23)
  }
  if(i===3){
   cyl(p,ink,0,2.98,-.72,.84,4.52,.13,6);
   for(let j=0;j<5;j++)ring(p,j%2?rose:c,0,j*.69+1.64,-.72,1.7-.28*j,.14).rotation.x=pi/2;
   ball(p,cyan,0,5.27,-.72,.27)
  }
  if(i===4)gate(p,r,ink,c);
  sides(s=>{for(let j=0;j<3;j++){
   const h=1.72-.41*j;box(p,ink,s*2.48,.75+h/2,j*.64-1.1,.51,h,.5);box(p,c,s*2.48,.75+h,j*.64-1.1,.52,.13,.52)
  }})
 }
 function orbit(p,r,i){
  if(!i){const a=group(p,0,2.98,-.36);rocket(a);box(p,steel,-1.47,2.31,-1,.45,3.1,.45);box(p,orange,-1.03,3.82,-1,1.26,.24,.59)}
  if(i===1){
   for(let j=-1;j<=1;j++){let x=1.58*j,z=j?0:-1.3;
    cyl(p,white,x,1.31,z,1.08,1.07);ball(p,ice,x,1.85,z,1.09,j?1.04:1.62,1.09);
    ring(p,steel,x,1.88,z,1.08,.084).rotation.x=pi/2;
    box(p,ink,x,1.19,z+.99,.61,.84,.21)
   }
  }
  if(i===2){
   const a=spin(r,0,2.96,-.72,.28,'y');ball(a,orange,0,0,0,1.71);
   for(let j=-2;j<=2;j++)cyl(a,j%2?0xffd076:0xe87830,0,j*.44,0,Math.sqrt(2.97-j*j*.19),.25);
   const q=group(a);q.rotation.z=.37;for(let j=0;j<3;j++)ring(q,j===1?purple:white,0,0,0,2.17+j*.26,.12).rotation.x=pi/2;
   ball(a,white,2.3,1.09,1,.33);batch(a)
  }
  if(i===3){
   const scope=spin(r,0,2.97,-.58,.32,'y'),a=group(scope);
   a.rotation.z=-.94;a.rotation.x=.55;
   cyl(a,steel,0,0,0,.68,3.36,.68);cyl(a,white,0,.65,0,.7,1.32,.7);
   cyl(a,yellow,0,1.71,0,.86,.27);cyl(a,ink,0,1.89,0,.76,.13);
   for(let j=-1;j<=1;j++)ring(a,ice,0,j*.36-.75,0,.69,.064).rotation.x=pi/2;
   batch(scope);cyl(p,white,0,1.48,-.58,.61,1.42,.48)
  }
  if(i===4){
   cyl(p,white,0,2.63,-.64,.64,3.81);ball(p,ice,0,4.59,-.64,.6);
   box(p,steel,0,2.95,-.64,5.47,.2,.27);
   sides(s=>{let a=group(p,1.85*s,2.92,-.71);a.rotation.x=-.37;
    box(a,yellow,0,0,0,1.91,2.73,.17);
    for(let x=-1;x<=1;x++)for(let j=-2;j<=2;j++)box(a,blue,x*.61,j*.52,.13,.56,.47,.11)
   })
  }
  sides(s=>{for(let j=0;j<4;j++)ball(p,steel,s*(1.86+j*.25),.92,j*.39-.37,.26,.16+rand()*.34,.32)})
 }
 // The lighthouse stays as the home marker. Its surroundings follow the year.
 const hub=layer(roots[5]);
 if(k===0)sweet(hub,1.46,-.84,1,rose);
 if(k===1)mushroom(hub,1.34,-.83,.74,red);
 if(k===2)coral(hub,1.41,-.82,1,rose);
 if(k===3||k===4){palm(hub,1.31,-.92,1.16);tree(hub,1.96,.16,.6)}
 if(k===5)pine(hub,1.42,-.81,.82);
 if(k===6)fan(hub,roots[5],1.37,-.87,1.82,.63,false);
 if(k===7||k===8){
  for(let j=0;j<3;j++){
   let h=2.2-j*.57;
   cyl(hub,steel,1+j*.41,.76+h/2,-1+j*.43,.26,h,.25,6);
   ball(hub,accent,1+j*.41,.76+h,-1+j*.43,.23)
  }
 }
 batch(hub);
 // Additional features grow behind each landmark at 5, 12 and 22 solves.
 const rewards=roots.slice(0,5).map((r,i)=>[0,1,2].map(j=>{
  const side=[-1,1,0][j],a=layer(r,side*1.86,0,side?-2.27:-2.92);
  const c=candy[(i+j)%candy.length];
  if(k===0)sweet(a,0,0,1.37,c);
  if(k===1)tree(a,0,0,1.53);
  if(k===2)coral(a,0,0,1.36,j===1?orange:rose);
  if(k===3){a.removeFromParent();return null}
  if(k===4){
   cyl(a,0xd67832,0,2.14,0,.61,3.04,.46,4);
   cyl(a,yellow,0,4.11,0,.49,.94,0,4);
   for(let l=0;l<3;l++)cyl(a,white,0,3.21-l*.77,0,.55+l*.044,.15,.55+l*.044,4)
  }
  if(k===5)pine(a,0,0,1.08);
  if(k===6){
   beam(a,brown,[0,.68,0],[0,3.16,0],.058);ball(a,c,0,3.61,0,.75,.91,.73);ball(a,white,0,2.96,0,.36)
  }
  if(k===7){
   box(a,ink,0,2.44,0,.88,3.4,.88);
   for(let l=0;l<7;l++)box(a,j%2?cyan:rose,0,1.15+l*.45,0,.9,.094,.91)
  }
  if(k===8){
   cyl(a,steel,0,2.32,0,.27,3.22,.08);ring(a,orange,0,3.75,0,.55,.087);ball(a,ice,0,3.75,0,.32)
  }
  batch(a);a.visible=false;return a
 }));
 const build=[fair,forest,reef,null,dune,polar,clouds,city,orbit][k];
 for(let i=0;i<5;i++){
  const r=roots[i],p=layer(r);
  if(build)build(p,r,i);
  else [market,temple,gardens,estate,flyer][i](p,r);
  batch(p)
 }
 // Small moving companions around the perimeter, with a clear central play area.
 const count=[9,15,12,7,8,15,10,8,14][k];
 for(let j=0;j<count;j++){
  const a=layer(scene),c=candy[j%7],s=.63+rand()*.59;
  if(k===0||k===6&&j%3===0){
   ball(a,c,0,1,0,.74,.91,.74);cyl(a,yellow,0,.31,0,.36,.39,.54);
   sides(d=>beam(a,brown,[d*.24,-.48,0],[d*.36,.31,0],.038));box(a,brown,0,-.59,0,.51,.34,.44)
  }else if(k===1){
   ball(a,leaf,0,.04,0,.87,.1,.83);
   radial(a,7,n=>ball(n,j%2?white:rose,.24,.23,0,.33,.13,.17).rotation.z=.43);ball(a,yellow,0,.29,0,.17)
  }else if(k===2){
   ball(a,c,0,0,0,.72,.38,.29);ball(a,white,.33,.12,.21,.127);ball(a,ink,.34,.12,.29,.07);
   sides(d=>ball(a,c,-.72,d*.13,0,.33,.13,.11).rotation.z=-d*.63)
  }else if(k===3){
   cyl(a,red,0,.26,0,.51,.35,.82,8).scale.z=.55;box(a,brown,0,1,0,.056,1.6,.056);
   for(let n=0;n<9;n++)box(a,n<7?white:yellow,-.32+n*.03,.56+n*.13,0,.64-.06*n,.14,.052)
  }else if(k===4){
   cyl(a,0xd36731,0,.57,0,1.36,1.21,.84,7);cyl(a,0xffdb84,0,1.16,0,.93,.19,.78,7);
   cyl(a,0xbd4a30,0,1.51,0,.61,.6,.47,7)
  }else if(k===5){
   cyl(a,0x8beeff,0,.34,0,.98,.61,.74,6);cyl(a,white,0,.68,0,.78,.14,.76,6);
   if(j%3===1)pine(a,0,0,.6)
  }else if(k===6){
   for(let l=-2;l<3;l++)ball(a,white,l*.72,0,0,1.07,1.21-.36*Math.abs(l),.97)
  }else if(k===7){
   box(a,ink,0,0,0,1.73,.39,.82);box(a,cyan,0,.21,0,1,.35,.7);
   box(a,rose,-1,0,0,.66,.1,.64)
  }else{
   ball(a,steel,0,0,0,.72,.63,.82);ball(a,0x887daa,.31,.33,0,.51)
  }
  batch(a);a.scale.setScalar(s);
  moves.push((t,narrow)=>{
   const speed=[.026,.007,.059,.05,0,.009,.025,.12,.018][k];
   const phi=j*tau/count+t*speed;
   const h=[1,.11,.7,.14,0,0,1,1,1][k];
   a.position.set((narrow?11.45:18.22)*Math.sin(phi),h+h*.32*Math.sin(t*1.64+j),(narrow?18.4:14.8)*Math.cos(phi)-2);
   a.rotation.y=phi+(k===8?t*.32:0);a.visible=!(narrow&&Math.abs(a.position.x)>9.5&&Math.abs(a.position.z)<10)
  })
 }
 return {grow(islands){
  rewards.forEach((row,i)=>row.forEach((a,j)=>{
   if(a){a.visible=islands[i].solves>=[5,12,22][j];a.scale.y=Math.min(1.41,.83+islands[i].solves*.014)}
  }))
 },tick:(t,narrow)=>moves.forEach(f=>f(t,narrow)),remove(){
  for(const n of nodes){n.removeFromParent();n.traverse(o=>{if(o.isInstancedMesh)o.dispose()})}
 }}
}
