// трава у дворі: пучки вздовж доріжок і біля стовбурів, рідкі острівці на газоні; відтінки зелені й кімнати за вікнами
const GREEN=`
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+vec2(1,1),vec2(127.1,311.7))))*43758.5453);return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y);}
vec3 lawnC(vec2 q,float v){float a=n2(q*.21)*.6+n2(q*.63+5.)*.4,b=n2(q*2.3+9.),d=smoothstep(.56,.86,a*.8+b*.25);return mix(mix(vec3(.060,.082,.019),vec3(.082,.108,.030),b*.55+a*.45),vec3(.150,.140,.058),d*.6)*v;}`,
GREENF={
 // газон: фактура лишається, а колір живий, з плямами й сухішими місцями
 lawn:`{float v=dot(diffuseColor.rgb,vec3(.25,.6,.15)),w=dot(mapTexelToLinear(texture2D(map,vUv*3.7+.31)).rgb,vec3(.25,.6,.15));diffuseColor.rgb=lawnC(vWp.xz,clamp(.18+v*4.6,.45,1.75)*clamp(.55+w*2.6,.6,1.5));}`,
 tuft:`diffuseColor.rgb=lawnC(vWp.xz,1.)*(.62+vT*1.0)*mix(vec3(1.),vec3(1.12,1.06,.8),vT);`,
 leaf:`{float v=dot(diffuseColor.rgb,vec3(.3,.6,.1)),b=n2(vWp.xz*.17+vWp.y*.3);diffuseColor.rgb=mix(vec3(v),diffuseColor.rgb,.74)*mix(vec3(.86,.77,.58),vec3(1.08,.86,.56),b);}`,
 hedge:`{float v=dot(diffuseColor.rgb,vec3(.3,.6,.1)),b=n2(vWp.xz*.45);diffuseColor.rgb=mix(vec3(v),diffuseColor.rgb,.7)*mix(vec3(.74,.70,.56),vec3(.98,.84,.58),b);}`,
 // вікна корпусів: за склом кімната з глибиною, стелею, лампами й полицями; моделей там немає
 glassd:`{vec3 vd=normalize(vWp-cameraPosition),gn=inverseTransformDirection(normalize(vNormal),viewMatrix);bool sx=abs(gn.x)>.6;
  float t=sx?vWp.z:vWp.x,W=sx?4.6:3.,o=sx?.3:-1.5,id=floor((t-o)/W),fl=vWp.y>3.7?1.:0.,y0=fl*3.9,H=3.3;vec3 d=vec3(sx?vd.z:vd.x,vd.y,abs(sx?vd.x:vd.z)+1e-4),p=vec3(t-o-id*W,vWp.y-y0,0.);
  vec3 r=1./(abs(d)+1e-5);float tx=(d.x>0.?W-p.x:p.x)*r.x,ty=(d.y>0.?H-p.y:p.y)*r.y,tz=4.2*r.z,k=min(tx,min(ty,tz));vec3 h=p+d*k;float s=fract(sin(id*17.3+fl*5.1+(sx?3.7:0.)+step(60.,vWp.z)*9.)*917.3);
  vec3 wall=mix(vec3(.50,.46,.40),s>.5?vec3(.16,.34,.30):vec3(.52,.33,.14),step(h.z,4.19)<.5?1.:0.),c=wall;
  if(k==ty)c=d.y>0.?vec3(.62)+vec3(5.)*step(abs(h.x-W*.5),.09)*step(.5,mod(h.z,1.9)):vec3(.24,.16,.09);
  else if(k==tz){float sh=step(h.x,W*.62)*step(.35,h.x)*step(h.y,2.05);vec2 g=vec2(h.x*17.,floor(h.y/.41));c=mix(c,fract(h.y/.41)<.1?vec3(.16,.10,.06):fract(h.y/.41)>.45+.4*n2(floor(g)+s*9.)?vec3(.03):mix(vec3(.30,.09,.06),vec3(.08,.16,.26),n2(floor(g)*1.7+s*31.)),sh*step(.3,s));c=mix(c,vec3(.55,.5,.42),step(abs(h.x-W*.8),.3)*step(abs(h.y-1.65),.22)*step(s,.8));}
  c*=mix(1.,.45,smoothstep(0.,4.2,h.z))*(.55+.45*smoothstep(0.,2.6,h.y))*(.7+.5*s);
  float bl=y0+(fl>.5?2.9:3.)-(s>.55?.75*fract(s*7.)+.12:0.);if(vWp.y>bl)c=vec3(.42,.39,.33)*(.75+.25*sin(vWp.y*140.));
  diffuseColor.rgb=vec3(.004);rmE=c*.42;}`};
// пучки: де твердо, а де газон, видно з трикутників доріжок; світло беремо з карти газону
const GRASS=(T,LOW,list,b64,trunks)=>{const X0=-25,Z0=10,S=.1,NX=500,NZ=1100,hard=new Uint8Array(NX*NZ);let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
 const tris=(o,f)=>{const p=new Uint16Array(b64(o.p)),i=o.big?new Uint32Array(b64(o.i)):new Uint16Array(b64(o.i)),l=new Uint16Array(b64(o.l)),v=(k,a)=>o.pm[a]+p[k*4+a]/65535*o.ps[a];for(let t=0;t<i.length;t+=3){const q=[i[t],i[t+1],i[t+2]];f(q.map(k=>[v(k,0),v(k,1),v(k,2)]),q.map(k=>[l[k*2],l[k*2+1]]))}};
 const bar=(a,b,c,x,z)=>{const D=(b[2]-c[2])*(a[0]-c[0])+(c[0]-b[0])*(a[2]-c[2]);if(Math.abs(D)<1e-6)return null;const u=((b[2]-c[2])*(x-c[0])+(c[0]-b[0])*(z-c[2]))/D,v=((c[2]-a[2])*(x-c[0])+(a[0]-c[0])*(z-c[2]))/D;return u<-1e-4||v<-1e-4||u+v>1.0001?null:[u,v,1-u-v]};
 const lawn=[];for(const o of list){if(o.k!='A')continue;if(o.m=='lawn')tris(o,(p,l)=>{if(Math.min(...p.map(q=>q[1]))>-.04)lawn.push([p,l])});else tris(o,p=>{if(Math.max(...p.map(q=>q[1]))>.3)return;const x0=Math.max(0,Math.floor((Math.min(...p.map(q=>q[0]))-X0)/S)),x1=Math.min(NX-1,Math.ceil((Math.max(...p.map(q=>q[0]))-X0)/S)),z0=Math.max(0,Math.floor((Math.min(...p.map(q=>q[2]))-Z0)/S)),z1=Math.min(NZ-1,Math.ceil((Math.max(...p.map(q=>q[2]))-Z0)/S));for(let z=z0;z<=z1;z++)for(let x=x0;x<=x1;x++)if(!hard[z*NX+x]&&bar(...p,X0+(x+.5)*S,Z0+(z+.5)*S))hard[z*NX+x]=1})}
 const isH=(x,z)=>x<0||z<0||x>=NX||z>=NZ||hard[z*NX+x],B=[...Array(11)].map(()=>({p:[],n:[],l:[],t:[]}));
 const tuft=(x,z,h,n,r)=>{let L=null;for(const[p,l]of lawn){const w=bar(...p,x,z);if(w){L=[0,1].map(a=>w[0]*l[0][a]+w[1]*l[1][a]+w[2]*l[2][a]);break}}if(!L)return;const b=B[Math.min(10,Math.max(0,Math.floor((z-Z0)/10)))];
  for(let i=0;i<n;i++){const a=rnd()*6.283,d=r*Math.sqrt(rnd()),bx=x+Math.cos(a)*d,bz=z+Math.sin(a)*d,H=h*(.55+.65*rnd()),y=rnd()*6.283,w=.0045+.004*rnd(),le=H*(.15+.55*rnd()),ca=Math.cos(y)*w,sa=Math.sin(y)*w,q=.75+.25*rnd();
   b.p.push(bx-ca,-.01,bz-sa,bx+ca,-.01,bz+sa,bx+Math.cos(a+rnd())*le,H,bz+Math.sin(a+rnd())*le);for(let k=0;k<3;k++){b.n.push(0,127,0,0);b.l.push(L[0],L[1]);b.t.push(k<2?0:Math.round(255*q))}}};
 const D=LOW?.3:1;
 for(let z=0;z<NZ;z++)for(let x=0;x<NX;x++){if(isH(x,z))continue;const px=X0+(x+rnd())*S,pz=Z0+(z+rnd())*S;if(Math.abs(px)>24.7||pz<10.5||pz>119.3)continue;
  const e=isH(x-1,z)||isH(x+1,z)||isH(x,z-1)||isH(x,z+1),e2=!e&&(isH(x-2,z)||isH(x+2,z)||isH(x,z-2)||isH(x,z+2));
  if(e){for(let k=0;k<3;k++)if(rnd()<D)tuft(X0+(x+rnd())*S,Z0+(z+rnd())*S,.05+.05*rnd(),7,.05)}else if(e2){if(rnd()<.9*D)tuft(px,pz,.045+.035*rnd(),6,.06)}else if(!LOW){const m=.5+.5*Math.sin(px*.9+Math.sin(pz*.7)*2)*Math.sin(pz*.8+px*.3);if(rnd()<.012+.075*m*m*m)tuft(px,pz,.035+.05*rnd()*m,6,.07)}}
 for(const[x,z,k]of trunks)for(let i=0;i<34*D;i++){const a=rnd()*6.283,r=(.15+.13*rnd())*k;tuft(x+Math.cos(a)*r,z+Math.sin(a)*r,.07+.08*rnd(),7,.05)}
 return B.filter(b=>b.p.length).map(b=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(b.p,3));g.setAttribute('normal',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Int8Array(b.n),4),3,0,true));g.setAttribute('l',new T.BufferAttribute(new Uint16Array(b.l),2,true));g.setAttribute('tp',new T.BufferAttribute(new Uint8Array(b.t),1,true));g.computeBoundingSphere();return g})};
