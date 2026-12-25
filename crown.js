// крони дерев: жмути гілочок із листям по формі крони; світло пораховане заздалегідь (сонце крізь листя й затінок зсередини)
const CROWN=(T,LOW,list,b64,tops)=>{let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647,S=[.703,.545,.457],out=[],limbs=[];
 const enc=v=>Math.round(255*Math.cbrt(Math.min(1,Math.max(0,v)/6))),un=a=>{const l=Math.hypot(...a)||1;return a.map(k=>k/l)};
 list.forEach((o,t)=>{const p=new Int16Array(b64(o.p)),r=new Int8Array(b64(o.r)),s=new Uint8Array(b64(o.s)),[tx,tz,mx,my,mz,hx,hy,hz]=o.t,G={P:[],N:[],U:[],C:[],I:[]},pt=i=>[mx+p[i*3]/12000*hx,my+p[i*3+1]/12000*hy,mz+p[i*3+2]/12000*hz];
  // кожне дерево має трохи інший відтінок
  const hue=rnd(),tint=[.86+.3*hue,1.02,.64+.12*rnd()],per=LOW?1:5,sz=o.v*(LOW?2.5:1.12);
  for(let i=0;i<o.n;i++){const c=pt(i),nr=un([r[i*3],r[i*3+1]+18,r[i*3+2]]),sun=s[i*2]/255,ao=s[i*2+1]/255;
   for(let q=0;q<per;q++){const h=sz*(.75+.5*rnd()),w=h,an=rnd()*6.283;
    // гілочка тягнеться назовні, трохи звисає; площина довільна
    const u=un([nr[0]*.8+(rnd()-.5)*1.3,nr[1]*.55+(rnd()-.5)*1.1,nr[2]*.8+(rnd()-.5)*1.3]);let e=[Math.cos(an),(rnd()-.5)*.8,Math.sin(an)];const d=e[0]*u[0]+e[1]*u[1]+e[2]*u[2];e=un(e.map((k,z)=>k-u[z]*d));
    const o0=c.map(k=>k+(rnd()-.5)*o.v*1.15),k=Math.floor(rnd()*4),fu=(k%2)*.5,fv=(k>>1)*.5,fl=rnd()<.5?-1:1,b=G.P.length/3,j=.72+.5*rnd();
    const n=un([nr[0]+u[0]*.35,nr[1]+u[1]*.35+.15,nr[2]+u[2]*.35]),df=Math.max(0,n[0]*S[0]+n[1]*S[1]+n[2]*S[2])*.75+.25;
    for(const[a,f]of[[-1,0],[1,0],[1,1],[-1,1]]){G.P.push(...o0.map((v,z)=>v+u[z]*h*(f-.45)+e[z]*w*.5*a));G.N.push(...n);G.U.push(fu+(fl*a*.5+.5)*.5,.5-fv+f*.5);
     const y=(.12+.95*ao**1.4)*(.75+.35*n[1]),l=3.5*sun**1.25*df,m=j*(.7+.42*f);G.C.push(enc((y*.95+l*1.05)*m*tint[0]),enc((y*1.08+l)*m*tint[1]),enc((y*.92+l*.72)*m*tint[2]),255)}
    G.I.push(b,b+1,b+2,b,b+2,b+3)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(G.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(G.N,3));g.setAttribute('uv',new T.Float32BufferAttribute(G.U,2));g.setAttribute('l',new T.InterleavedBufferAttribute(new T.InterleavedBuffer(new Uint8Array(G.C),4),3,0,true));g.setIndex(G.I);g.computeBoundingSphere();out.push(g);
  // гілки від розвилки стовбура до крони
  const top=tops.reduce((a,b)=>Math.hypot(a[0]-mx,a[2]-mz)<Math.hypot(b[0]-mx,b[2]-mz)?a:b),used=[];
  for(let i=0,q=0;i<o.n*3&&q<(LOW?5:9);i++){const c=pt(Math.floor(rnd()*o.n)),d=[c[0]-top[0],c[1]-top[1],c[2]-top[2]],l=Math.hypot(...d);if(d[1]<.3||l<hy*.6)continue;const a=un(d);if(used.some(b=>b[0]*a[0]+b[1]*a[1]+b[2]*a[2]>.86))continue;used.push(a);q++;limbs.push([top.slice(0,3),[top[0]+d[0]*.38,top[1]+d[1]*.55,top[2]+d[2]*.38],c,top[3]])}});
 const P=[],N=[],U=[],I=[],K=5,M=LOW?4:7;for(const[a,b,c,r]of limbs){const b0=P.length/3;for(let i=0;i<=M;i++){const t=i/M,q=1-t,p=a.map((v,z)=>q*q*v+2*q*t*b[z]+t*t*c[z]),d=un(a.map((v,z)=>2*q*(b[z]-v)+2*t*(c[z]-b[z]))),x=un([d[1],-d[0]+1e-3,.01]),y=[d[1]*x[2]-d[2]*x[1],d[2]*x[0]-d[0]*x[2],d[0]*x[1]-d[1]*x[0]],w=r*(1-.88*t);
   for(let k=0;k<=K;k++){const e=k/K*6.283,n=x.map((v,z)=>v*Math.cos(e)+y[z]*Math.sin(e));P.push(...p.map((v,z)=>v+n[z]*w));N.push(...n);U.push(k/K,t*3);if(i<M&&k<K){const z=b0+i*(K+1)+k;I.push(z,z+1,z+K+1,z+1,z+K+2,z+K+1)}}}}
 const w=new T.BufferGeometry();w.setAttribute('position',new T.Float32BufferAttribute(P,3));w.setAttribute('normal',new T.Float32BufferAttribute(N,3));w.setAttribute('uv',new T.Float32BufferAttribute(U,2));w.setIndex(I);return{crowns:out,limbs:w}};
