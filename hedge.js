// живопліт уздовж двору: тіло з безшовним листям і гілочки, що стирчать; світло пораховане за напрямком сонця
const HEDGE=(T,LOW)=>{let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,S=[.703,.545,.457],H=1.32,W=.42,TILE=1.15;
 const RUN=[[-25,10.4,-25,119.6],[25,10.4,25,119.6],[-25,10.4,-8.6,10.4],[8.6,10.4,25,10.4],[-25,119.6,-9.7,119.6],[9.7,119.6,25,119.6]];
 const nz=(a,b)=>Math.sin(a*1.7+b*2.3)*.5+Math.sin(a*3.9-b*4.1+1.3)*.3+Math.sin(a*8.3+b*6.7+.4)*.2;
 const enc=v=>Math.round(255*Math.cbrt(Math.min(1,Math.max(0,v)/6)));
 const light=(n,y,k)=>{const s=Math.max(0,n[0]*S[0]+n[1]*S[1]+n[2]*S[2]),ao=.42+.58*Math.min(1,y/.75),a=(.66+.42*n[1])*ao;return[enc((a*.92+2.3*s)*k),enc((a*1.08+2.1*s)*k),enc((a*.92+1.75*s)*k),255]};
 // переріз: стрижені боки, трохи звужені догори, круглий верх; ряд складається з окремих кущів різної висоти
 const PR=[];{const N=LOW?7:11;for(let i=0;i<=N;i++){const a=Math.PI*i/N,c=Math.cos(a),s=Math.sin(a),e=.66;PR.push([Math.sign(c)*Math.abs(c)**e,s**e])}PR.unshift([1.02,-.03]);PR.push([-1.02,-.03])}
 const out=[];
 for(const[x0,z0,x1,z1]of RUN){const L=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/L,dz=(z1-z0)/L,ox=-dz,oz=dx,parts=Math.ceil(L/20);
  // кущі: своя висота, ширина й зсув у кожного, між ними неглибокі западини
  const bush=t=>{const q=t/1.45+.22*Math.sin(t*.83+x0)+.12*Math.sin(t*2.1+z0),i=Math.floor(q),f=q-i,hs=k=>{const v=Math.sin((i+k)*91.7+x0*3.1+z0)*4375.5;return v-Math.floor(v)},v=Math.pow(Math.sin(Math.PI*f),.55);return[.8+v*(.14+.24*hs(.3)),.72+v*(.3+.24*hs(.7)),(hs(.5)-.5)*.16*v]};
  const at=(t,p)=>{const B=bush(t);const e=Math.min(1,Math.min(t,L-t)/.34+.02),r=Math.sqrt(1-(1-e)**2)*.94+.06,wx=x0+dx*t,wz=z0+dz*t,top=H*B[0]*(1+.03*nz(t*.55,x0))*(.86+.14*r),y=Math.max(-.03,p[1])*top,b=1+.2*nz(t*1.9+p[0],y*2.4+z0),w=(p[0]*W*(1.02+.16*Math.sin(Math.min(1,p[1])*2.6))*b*B[1]+B[2])*r;return[wx+ox*w,y+(p[1]>.9?.06*nz(t*2.6,p[0]*3):0),wz+oz*w]};
  const nrm=(t,j)=>{const a=at(t,PR[Math.max(0,j-1)]),b=at(t,PR[Math.min(PR.length-1,j+1)]),c=at(Math.max(0,t-.12),PR[j]),d=at(Math.min(L,t+.12),PR[j]),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[d[0]-c[0],d[1]-c[1],d[2]-c[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const q=PR[j],o=ox*q[0]*n[0]+oz*q[0]*n[2]+(q[1]+.01)*n[1]<0?-1:1,l=Math.hypot(...n)*o||1;return n.map(k=>k/l)};
  for(let c=0;c<parts;c++){const a=L*c/parts,b=L*(c+1)/parts,st=Math.ceil((b-a)/(LOW?.36:.2)),P=[],N=[],U=[],C=[],I=[],m=PR.length;
   for(let i=0;i<=st;i++){const t=a+(b-a)*i/st;let s=0,pv=null;for(let j=0;j<m;j++){const p=at(t,PR[j]),n=nrm(t,j);if(pv)s+=Math.hypot(p[0]-pv[0],p[1]-pv[1],p[2]-pv[2]);pv=p;P.push(...p);N.push(...n);U.push(t/TILE,s/TILE);C.push(...light(n,p[1],.9+.14*nz(t*.8,j)));if(i<st&&j<m-1){const k=i*m+j;I.push(k,k+1,k+m,k+1,k+m+1,k+m)}}}
   out.push({k:'hedge',P,N,U,C,I});
   const G={k:'sprig',P:[],N:[],U:[],C:[],I:[]},cnt=Math.round((b-a)*(LOW?20:64));
   for(let i=0;i<cnt;i++){const t=a+(b-a)*rnd(),q=rnd(),j=q<.5?2+Math.floor(rnd()*(m-4)):q<.75?1+Math.floor(rnd()*2):m-2-Math.floor(rnd()*2),p=at(t,PR[j]);if(q>=.5)p[1]*=.12+.86*rnd();const n=nrm(t,j),h=.22+.24*rnd()*rnd()+.06*rnd(),w=h*.95,an=rnd()*6.28;
    // вісь гілочки: назовні й угору; площина довільна навколо осі
    let u=[n[0]*.75+(rnd()-.5)*.7,n[1]*.7+.45+rnd()*.3,n[2]*.75+(rnd()-.5)*.7],l=Math.hypot(...u);u=u.map(k=>k/l);let r=[Math.cos(an),.15,Math.sin(an)];const d=r[0]*u[0]+r[1]*u[1]+r[2]*u[2];r=r.map((k,z)=>k-u[z]*d);l=Math.hypot(...r)||1;r=r.map(k=>k/l);
    const k=Math.floor(rnd()*4),fu=(k%2)*.5,fv=1-(k>>1)*.5,fl=rnd()<.5,j0=.92+.3*rnd(),b0=G.P.length/3;
    for(const[e,f]of[[-1,0],[1,0],[1,1],[-1,1]]){const y=p[1]-u[1]*h*.42+u[1]*h*f+r[1]*w*.5*e;G.P.push(p[0]-u[0]*h*.42+u[0]*h*f+r[0]*w*.5*e,y,p[2]-u[2]*h*.42+u[2]*h*f+r[2]*w*.5*e);G.N.push(...n);G.U.push(fu+((fl?-e:e)*.5+.5)*.5,1-(fv-.5+f*.5<0?0:1-(fv-.5+f*.5)));G.C.push(...light(n,Math.max(.1,y),j0*(.72+.4*f)))}
    G.I.push(b0,b0+1,b0+2,b0,b0+2,b0+3)}
   out.push(G)}}
 return out.map(o=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(o.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(o.N,3));g.setAttribute('uv',new T.Float32BufferAttribute(o.U,2));g.setAttribute('l',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Uint8Array(o.C),4),3,0,true));g.setIndex(new T.BufferAttribute(new Uint32Array(o.I),1));g.computeBoundingSphere();return[o.k,g]})};
