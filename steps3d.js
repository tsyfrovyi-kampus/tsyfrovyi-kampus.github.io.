// Хода без ковзання: опорна стопа стоїть на місці, на поворотах люди переступають; контактні тіні під кожною людиною.
const GAIT=(T=>{const V=()=>new T.Vector3(),Q=()=>new T.Quaternion(),H=V(),K=V(),A=V(),B=V(),E=V(),a=V(),b=V(),n=V(),X=V(),UP=new T.Vector3(0,1,0),q1=Q(),q2=Q(),q3=Q(),fq=Q(),wrap=x=>Math.atan2(Math.sin(x),Math.cos(x)),cl=(x,l,h)=>Math.max(l,Math.min(h,x));
// повернути кістку у світових осях
const spin=(o,q)=>{o.parent.getWorldQuaternion(q1);o.getWorldQuaternion(q2);o.quaternion.copy(q1.invert().multiply(q2.premultiply(q)));o.updateMatrixWorld(true)};
const pos=(o,v)=>v.setFromMatrixPosition(o.matrixWorld);
function make(p){const c=p.bones,L=['L','R'].map(s=>({t:c[s+'_Thigh'],k:c[s+'_Calf'],f:c[s+'_Foot'],o:c[s+'_Toe0'],lk:V(),ox:0,oz:0,yaw:0,on:0,st:-1,sx:0,sz:0,sy:0,pv:V(),an:V(),new:1}));if(L.some(l=>!l.t||!l.k||!l.f||!l.o))return null;
 const floor=p.file.includes('Female')?-.013:.004;let ry=p.g.rotation.y,px=0,pz=0,still=0,act=0,keep=null;
 const G={L,slide:0,reset(){for(const l of L){l.on=0;l.st=-1;l.ox=l.oz=l.yaw=0;l.new=1}act=0;ry=p.g.rotation.y;px=p.g.position.x;pz=p.g.position.z},
 // повертає кістки до положення з кліпу, перш ніж міксер порахує наступний кадр
 undo(){if(keep){for(const[o,q]of keep)o.quaternion.copy(q);keep=null}},
 upd(dt,v){const g=p.g,y=g.rotation.y;
  // персонажа щойно поставили на місце: це не крок, ноги одразу стоять рівно
  if(Math.hypot(g.position.x-px,g.position.z-pz)>.7||Math.abs(wrap(y-ry))>1.6)return G.reset();
  const w=wrap(y-ry),qx=px,qz=pz;ry=y;px=g.position.x;pz=g.position.z;const mov=v>.3;if(mov||Math.abs(w)>.0008)act=1.2;else act-=dt;still=mov||Math.abs(w)>.004?0:still+dt;
  if(act<=0&&L.every(l=>l.st<0&&Math.hypot(l.ox,l.oz)<.006&&Math.abs(l.yaw)<.03)){for(const l of L){l.on=0;l.ox=l.oz=l.yaw=0;l.new=1}return}
  g.updateMatrixWorld(true);keep=[];X.set(1,0,0).applyQuaternion(g.getWorldQuaternion(q3));
  for(const l of L){pos(l.o,l.an);l.h=l.an.y-g.position.y-floor;if(l.new){l.pv.copy(l.an);l.new=0;if(!mov&&l.h<.05){l.lk.set(l.an.x-px,0,l.an.z-pz).applyAxisAngle(UP,-w);l.lk.x+=qx;l.lk.z+=qz;l.on=1}}l.va=Math.hypot(l.an.x-l.pv.x,l.an.z-l.pv.z)/Math.max(dt,1e-3);l.pv.copy(l.an);l.yaw=wrap(l.yaw-w)} // yaw: наскільки стопа відстає від тіла
  L.forEach((l,i)=>{const m=L[1-i];let lift=0;
   if(l.st>=0){l.st+=dt/.27;const k=cl(l.st,0,1),e=k*k*(3-2*k);l.ox=(l.sx-l.an.x)*(1-e);l.oz=(l.sz-l.an.z)*(1-e);l.yaw*=1-Math.min(1,dt*13);lift=Math.sin(k*Math.PI)*.05;if(k>=1){l.st=-1;l.on=1;l.lk.copy(l.an);l.ox=l.oz=0;l.yaw=0}if(mov){l.st=-1;l.on=0}}
   else{const down=mov?l.h<.045&&l.va<v*.8+.15:l.h<.05;
    if(down){if(!l.on){l.on=1;l.lk.set(l.an.x+l.ox,0,l.an.z+l.oz)}l.ox=l.lk.x-l.an.x;l.oz=l.lk.z-l.an.z;const r=Math.hypot(l.ox,l.oz),M=mov?.13:.2;if(r>M){l.ox*=M/r;l.oz*=M/r;l.lk.set(l.an.x+l.ox,0,l.an.z+l.oz)}
     if(!mov&&m.st<0&&(r>.085||Math.abs(l.yaw)>.42||still>.22&&(r>.02||Math.abs(l.yaw)>.1))&&(r+Math.abs(l.yaw)*.25>=Math.hypot(m.ox,m.oz)+Math.abs(m.yaw)*.25-.001)){l.st=0;l.on=0;l.sx=l.lk.x;l.sz=l.lk.z}}
    else{l.on=0;const e=Math.exp(-dt*11);l.ox*=e;l.oz*=e;l.yaw*=e}}
   if(Math.abs(l.ox)+Math.abs(l.oz)+Math.abs(l.yaw)+lift<.002)return;
   keep.push([l.t,l.t.quaternion.clone()],[l.k,l.k.quaternion.clone()],[l.f,l.f.quaternion.clone()]);
   pos(l.t,H);pos(l.k,K);pos(l.f,A);l.f.getWorldQuaternion(fq);
   // щиколотка їде за носком: зсув і поворот навколо носка
   E.copy(A).sub(l.an).applyAxisAngle(UP,l.yaw).add(l.an);B.set(E.x+l.ox,E.y+lift,E.z+l.oz);
   const l1=a.copy(K).sub(H).length(),l2=b.copy(A).sub(K).length(),d=cl(E.copy(B).sub(H).length(),.2,(l1+l2)*.9995),fl=a.angleTo(b),to=Math.acos(cl((d*d-l1*l1-l2*l2)/(2*l1*l2),-1,1));n.copy(a).cross(b);if(n.length()<.012*l1*l2*8||n.dot(X)<0)n.copy(X);n.normalize();
   spin(l.k,q3.setFromAxisAngle(n,to-fl));pos(l.f,A);a.copy(A).sub(H).normalize();b.copy(B).sub(H).normalize();spin(l.t,q3.setFromUnitVectors(a,b));
   l.f.parent.getWorldQuaternion(q1);l.f.quaternion.copy(q1.invert().multiply(fq.premultiply(q3.setFromAxisAngle(UP,l.yaw))));l.f.updateMatrixWorld(true)})}};return G}
/* контактні тіні: одна м'яка пляма під тілом і по одній під кожною стопою */
function shadows(sc,max=96){const g=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),al=new T.InstancedBufferAttribute(new Float32Array(max),1);al.setUsage(T.DynamicDrawUsage);g.setAttribute('al',al);
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:'attribute float al;varying float vA;varying vec2 vU;void main(){vA=al;vU=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',fragmentShader:'varying float vA;varying vec2 vU;void main(){float r=dot(vU,vU);float a=max(0.,1.-r);gl_FragColor=vec4(.02,.018,.03,vA*a*sqrt(a));}'}),o=new T.InstancedMesh(g,m,max);o.frustumCulled=false;o.renderOrder=2;sc.add(o);const M=new T.Matrix4(),S=V(),W=V(),R=Q();let c=0;
 const put=(x,y,z,ry,w,d,k)=>{if(c>=max||k<.01)return;o.setMatrixAt(c,M.compose(W.set(x,y+.012,z),R.setFromAxisAngle(UP,ry),S.set(w,1,d)));al.setX(c++,k)};
 return{o,upd(ps,cam,ground){c=0;for(const p of ps){const g=p.g;if(!g.visible||!g.parent||g.position.distanceToSquared(cam)>900)continue;const y=ground(g.position.x,g.position.z,p),u=g.position.y-y,f=cl(1-u*1.1,.25,1);let x=g.position.x,z=g.position.z;
   const near=g.position.distanceToSquared(cam)<196&&p.gait;if(near&&p.mode!='sit'){let sx=0,sz=0;for(const l of p.gait.L){l.o.getWorldPosition(A);l.f.getWorldPosition(B);const h=Math.max(0,A.y-y-.01),k=cl(1-h/.16,0,1);put((A.x*1.2+B.x)/2.2,y,(A.z*1.2+B.z)/2.2,Math.atan2(A.x-B.x,A.z-B.z),.2+h*.5,.42+h*.4,.95*k*f);sx+=(A.x+B.x)/4;sz+=(A.z+B.z)/4}x=x*.5+sx*.5;z=z*.5+sz*.5}
   put(x,y,z,g.rotation.y,.95,.85,(p.mode=='sit'?.4:.66)*f)}o.count=c;o.instanceMatrix.needsUpdate=true;al.needsUpdate=true}}}
return{make,shadows}})(THREE);
