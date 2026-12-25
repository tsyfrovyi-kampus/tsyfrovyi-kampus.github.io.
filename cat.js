// Кіт на лавці. Форма: concrete_cat_statue з Poly Haven (CC0), розфарбування й хутро свої.
// Хутро: та сама поверхня малюється кількома тонкими шарами, у кожному лишаються тільки волосинки, що досягають цієї висоти.
const makeCat=({T,Z,std,json,tex,SOL,SND,b64,calm,LOW,P})=>{const X0=5.04,Y0=.463,Z0=20.42,SC=1.62,G0=new T.Group(),it={id:'cat',n:'Погладити',x:X0,z:Z0,y:Y0+.62,r:1.5,zn:'yard'};G0.position.set(X0,Y0,Z0);G0.rotation.y=P+.3;G0.scale.setScalar(SC);Z.yard.g.add(G0);
const U={uN:{value:12},uR:{value:new T.Matrix3()},uB:{value:0},uE:{value:0},uT2:{value:0},uTl:{value:0}},MAX=LOW?8:22;let geo=null,prof=null,t=0,spot=null,was=-9e9,on=false,hy=0,hp=0,hr=0,ear=0,tail=0,nextE=2,nextT=3,mew=0;
const sh=new T.Mesh(new T.PlaneGeometry(.34,.42).rotateX(-P/2),new T.MeshBasicMaterial({color:0,transparent:true,depthWrite:false,opacity:.62,alphaMap:(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,6,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.6,'#777');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})()}));sh.position.set(.0,.004,-.02);G0.add(sh);
const ready=json('p/kit.json',2).then(o=>{const g=new T.InstancedBufferGeometry(),p=Float32Array.from(new Int16Array(b64(o.p)),v=>v/1e5),n=o.n,A=(k,C,s,z)=>g.setAttribute(k,new T.BufferAttribute(new C(b64(o[s])),z,true));
 g.setAttribute('position',new T.BufferAttribute(p,3));A('normal',Int8Array,'nr',3);A('fl',Int8Array,'fl',3);A('uv',Uint16Array,'uv',2);A('w',Uint8Array,'w',4);g.setIndex(new T.BufferAttribute(new Uint16Array(b64(o.i)),1));
 g.setAttribute('ly',new T.InstancedBufferAttribute(Float32Array.from({length:MAX},(_,i)=>i),1));g.instanceCount=6;g.boundingSphere=new T.Sphere(new T.Vector3(0,.14,0),.24);geo=g;
 // висота спини вздовж кота: по ній ковзає долоня
 prof=new Float32Array(40);for(let i=0;i<n;i++){const x=p[i*3],y=p[i*3+1],z=p[i*3+2];if(Math.abs(x)<.018){const k=Math.round((z+.15)/.26*39);if(k>=0&&k<40)prof[k]=Math.max(prof[k],y)}}for(let k=1;k<40;k++)if(!prof[k])prof[k]=prof[k-1];
 const m=std('yard',{map:tex('p/kit.webp',{srgb:1}),roughness:.92,metalness:0});m.envMapIntensity=1.15;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
 attribute vec3 fl;attribute vec4 w;attribute float ly;uniform float uN,uB,uE,uT2,uTl;uniform mat3 uR;varying float vH;varying float vL2;`).replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvH=uN<1.5?0.:ly/(uN-1.);objectNormal=mix(objectNormal,uR*objectNormal,w.y);').replace('#include <begin_vertex>',`float ln=w.x*.016;vL2=ln;vec3 transformed=position+normal*(ln*vH*.8-.0006)+fl*ln*vH*vH*.95;
 float wd=sin(uT2*1.7+position.x*30.+position.y*22.)*.0009*vH*vH;transformed.x+=wd;
 transformed+=normal*uB*.0022*(1.-w.y)*smoothstep(.04,.1,position.y)*(1.-smoothstep(.17,.2,position.y));
 float sd=position.x*.889+position.z*.458>.03?1.:-1.;transformed.x+=sd*uE*w.z*w.z*.007;transformed.y-=abs(uE)*w.z*w.z*.005;transformed.z-=uE*w.z*w.z*.006;
 transformed.y+=uTl*w.w*smoothstep(.048,.062,position.x)*smoothstep(-.09,.02,position.z)*.02;
 vec3 pv=vec3(.004,.178,.03);transformed=mix(transformed,uR*(transformed-pv)+pv,w.y);`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
 varying float vH;varying float vL2;float h1(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}`).replace('#include <map_fragment>',`#include <map_fragment>
 {vec2 q=vUv*430.,c=floor(q);float r=h1(c);vec2 o=vec2(h1(c+7.3),h1(c+19.1))*.5+.25;float d=length(fract(q)-o);
 if(vH>.01&&(vL2<.0009||vH>.45+.55*r||d>.62*(1.-vH*.72)))discard;
 float big=h1(floor(vUv*85.));float fz=smoothstep(.0008,.003,vL2);diffuseColor.rgb*=mix(1.,(.6+.55*vH)*(.9+.2*r)*(.94+.12*big),fz);}`)};
 m.customProgramCacheKey=()=>'kit';const e=new T.Mesh(g,m);e.receiveShadow=true;G0.add(e);
 // тінь відкидає лише основа
 const c=new T.BufferGeometry();c.setAttribute('position',g.attributes.position);c.setIndex(g.index);const cs=new T.Mesh(c,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));cs.castShadow=true;G0.add(cs)});
const e3=new T.Euler(0,0,0,'YXZ'),m4=new T.Matrix4(),v=new T.Vector3(),sm=x=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)};
const LEN=7.2;
return{ready,item:it,on:()=>t>0,
start(me){t=LEN;on=true;const p=me.g.position;const s=p.x>X0+.05?1:-1;spot={x:X0+(s>0?.6:-.56),x2:5.1+s*.76,z:Z0+.1+s*.18,x0:p.x,z0:p.z,r:s>0?-P/2:P/2,s};SND.cat(1);return spot},
// місце героя: м'яко підходить до лавки
walk(me,dt){if(t<=0)return;t-=dt;const k=sm((LEN-t)/.55),g=me.g;g.position.x=spot.x0+(spot.x-spot.x0)*k+(spot.x2-spot.x)*sm((.6-t)/.55);g.position.z=spot.z0+(spot.z-spot.z0)*k;let a=spot.r-g.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));g.rotation.y+=a*Math.min(1,dt*10);if(t<=0){t=0;on=false;me.root.position.y=0;was=performance.now();SND.cat(0)}},
// куди кладемо долоню: три неквапливі рухи від загривка по спині до хвоста; n — нормаль спини, tn — уздовж хребта
hand(){if(t<=0||!prof)return null;const e=LEN-t-.5,k=sm(e/.75)*(1-sm((e-5.75)/.75));if(e<0)return null;const c=Math.min(2.999,Math.max(0,(e-.6)/1.75)),u=c%1,lift=u>.72?Math.sin((u-.72)/.28*P):0,back=u>.72?1-sm((u-.72)/.28):sm(u/.72),z=-.028-back*.064,Y=z=>{const f=Math.max(0,Math.min(38.99,(z+.15)/.26*39)),i=Math.floor(f);return prof[i]+(prof[i+1]-prof[i])*(f-i)},s0=(Y(z+.022)-Y(z-.022))/.044,a=Math.atan(Math.max(-.2,Math.min(1.25,s0)));
 G0.updateMatrixWorld();const y=(Y(z)+Y(z+.014)+Y(z-.014))/3;v.set(.004-back*.012,y+.007+lift*.04,z);return{k:calm?1:k,p:G0.localToWorld(v).clone(),n:new T.Vector3(0,Math.cos(a),-Math.sin(a)).applyQuaternion(G0.quaternion),tn:new T.Vector3(0,-Math.sin(a),-Math.cos(a)).applyQuaternion(G0.quaternion),u:back,l:lift}},
upd(p,now,dt){if(!geo||!Z.yard.g.visible)return;const d=Math.hypot(p.x-X0,p.z-Z0),N=LOW?(d<4?8:4):d<3.4?22:d<7?13:d<16?7:3;geo.instanceCount=N;U.uN.value=N;G0.visible=d<70;if(d>25)return;const s=calm?0:now/1000;U.uT2.value=s;const pet=on&&t<LEN-1&&t>.8;U.uB.value=Math.sin(s*(pet?2.2:1.7));
 // голова: стежить за людиною, під долонею підводиться й треться
 let y=0,x=0,r=0;if(pet){const h=this.hand();x=-.2+.12*Math.sin(s*3.6);y=.1*Math.sin(s*1.8);r=.16*Math.sin(s*1.8+.6);if(h)x-=.05*h.l}else if(d<5){const a=Math.atan2(p.x-X0,p.z-Z0)-G0.rotation.y+.475;y=Math.max(-.75,Math.min(.75,Math.atan2(Math.sin(a),Math.cos(a))));x=-.22*Math.max(0,1-d/5)}else{y=.16*Math.sin(s*.23)+.1*Math.sin(s*.51);x=.03*Math.sin(s*.4)}
 const q=1-Math.exp(-dt*(pet?5:2.6));hy+=(y-hy)*q;hp+=(x-hp)*q;hr+=(r-hr)*q;
 // нахил вперед і вбік рахуємо відносно того, куди дивиться морда (вона трохи повернута)
 const F=-.475;m4.makeRotationFromEuler(e3.set(0,hy+F,0));const M=m4.clone().multiply(new T.Matrix4().makeRotationFromEuler(new T.Euler(hp,0,hr,'YXZ'))).multiply(new T.Matrix4().makeRotationY(-F));U.uR.value.setFromMatrix4(M);
 if(s>nextE){ear=1;nextE=s+2+Math.random()*5}ear*=Math.exp(-dt*7);U.uE.value=(pet?.55:0)+ear*Math.sin(s*38)*.8;
 if(s>nextT){tail=1;nextT=s+(pet?1.2:3)+Math.random()*4}tail*=Math.exp(-dt*1.1);U.uTl.value=tail*Math.abs(Math.sin(s*3.1));
 // привітання, коли підходять уперше
 if(d<2.4&&!on&&now-mew>9e4&&now-was>2e4){mew=now;SND.cat(2)}}}};
