// Звуки гри. Кавомашина, скейт, самокат і велосипед: справжні записи з freesound.org, усі під CC0 (788775, 398883, 540777, 494328, 751077),
// пташки й листя у дворі теж (725331, 725328, 575645). Кіт: муркотіння 855008, нявкання 412017.
// Кроки: плитка 170501, паркет 362825, бруківка 272380, трава 575320, бетон і асфальт 201031.
// Сигнал виконаного квесту синтезований. Поки записи не завантажилися, звучать прості синтезовані замінники.
const REC=['kava','skate','scoot','trisk','lanc','oli','zemla'],ENV=['ptah','lyst'],PET=['mur','miau','kroky'];
function makeSnd(x,out,buf={}){
const noise=(brown)=>{const n=x.sampleRate*2,b=x.createBuffer(1,n,x.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;if(brown){l=(l+.02*w)/1.02;d[i]=l*3.5}else d[i]=w}if(brown){const m=2e3;for(let i=0;i<m;i++)d[n-m+i]=d[n-m+i]*(1-i/m)+d[i]*(i/m)}return b};
const W=noise(0),B=noise(1),now=()=>x.currentTime;
const gain=(v,to=out)=>{const g=x.createGain();g.gain.value=v;g.connect(to);return g},flt=(type,f,q,to)=>{const n=x.createBiquadFilter();n.type=type;n.frequency.value=f;n.Q.value=q;n.connect(to);return n};
const src=(b,to,t,len,loop)=>{const s=x.createBufferSource();s.buffer=b;s.loop=true;s.connect(to);s.start(t,Math.random()*1.5);if(!loop)s.stop(t+len);return s};
const osc=(type,f,to,t,len)=>{const o=x.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t);o.connect(to);o.start(t);o.stop(t+len);return o};
// гучність: [час, рівень] від початку звуку
const env=(g,t,p)=>{g.gain.setValueAtTime(0.0001,t);for(const[a,v]of p)g.gain.linearRampToValueAtTime(Math.max(v,1e-4),t+a)};
const tap=(f,v,len,t,q=1.4,b=W)=>{const g=gain(0);env(g,t,[[.002,v],[len,0]]);src(b,flt('bandpass',f,q,g),t,len+.02)};
const thud=(f,v,len,t)=>{const g=gain(0);env(g,t,[[.004,v],[len,0]]);osc('sine',f,g,t,len+.02).frequency.exponentialRampToValueAtTime(f*.5,t+len)};
const bell=(f,v,len,t)=>{for(const[m,k,l]of[[1,1,1],[2,.32,.6],[3.01,.12,.35]]){const g=gain(0);env(g,t,[[.008,v*k],[len*l*.35,v*k*.35],[len*l,0]]);osc(m==1?'triangle':'sine',f*m,g,t,len*l+.03)}};

const one=(n,v,rate=1,t=now())=>{const s=x.createBufferSource();s.buffer=buf[n];s.playbackRate.value=rate;s.connect(gain(v));s.start(t);return s};
const lp=(n,to)=>{const s=x.createBufferSource(),b=buf[n];s.buffer=b;s.loop=true;s.loopStart=.1;s.loopEnd=b.duration-.1;s.connect(to);s.start(now(),.1+Math.random()*(b.duration-.3));return s};
/* кава: жорна, помпа, струмінь, склянка */
function coffee(t=now()){
 // беремо жорна, помпу й струмінь; хвіст запису з гудінням вентилятора зрізаємо, щоб звук скінчився разом зі струменем
 if(buf.kava){const s=x.createBufferSource(),g=gain(.95);s.buffer=buf.kava;s.connect(g);g.gain.setValueAtTime(.95,t+4.7);g.gain.linearRampToValueAtTime(1e-4,t+5.3);s.start(t,.75);s.stop(t+5.35);return}
 let g=gain(0);env(g,t,[[.06,.45],[.85,.4],[1,0]]);const am=gain(.6,g),lf=gain(.4,am.gain);osc('square',31,lf,t,1.05);src(W,flt('bandpass',1500,.8,am),t,1.05);src(B,flt('lowpass',420,.7,am),t,1.05);const m=gain(.16,g);osc('sawtooth',98,flt('lowpass',700,.8,m),t,1.05).frequency.linearRampToValueAtTime(122,t+.9);
 tap(900,.35,.05,t+1.08);thud(150,.3,.08,t+1.08);
 g=gain(0);env(g,t+1.15,[[.15,.24],[1.45,.24],[1.65,0]]);osc('triangle',50,flt('lowpass',300,.7,g),t+1.15,1.7);src(B,flt('bandpass',180,1,g),t+1.15,1.7);
 g=gain(0);env(g,t+1.35,[[.2,.16],[1.25,.12],[1.5,0]]);const f=flt('bandpass',2300,.7,g);f.frequency.setValueAtTime(1500,t+1.35);f.frequency.linearRampToValueAtTime(3000,t+2.8);src(W,f,t+1.35,1.55);
 for(let i=0;i<9;i++)tap(500+Math.random()*500,.1,.05,t+1.5+i*.14+Math.random()*.06,5);
 bell(1568,.13,.5,t+2.9)}

/* порожня паперова чашка падає в кошик */
function toss(t=now()){tap(850,.32,.05,t,1);thud(190,.14,.07,t);tap(1500,.13,.035,t+.075,2);tap(1100,.07,.03,t+.14,2)}
/* виконаний квест і печатка за епізод */
function quest(t=now()){[523.25,659.25,783.99].forEach((f,i)=>bell(f,.2,.6,t+i*.1));for(const f of[1046.5,783.99,1318.5])bell(f,f>1300?.09:.17,1.5,t+.32)}
function final(t=now()){thud(120,.7,.22,t);tap(400,.4,.09,t,1);[392,523.25,659.25,783.99].forEach((f,i)=>bell(f,.18,.7,t+.35+i*.13));for(const f of[523.25,783.99,1046.5,1318.5])bell(f,.14,2.4,t+.95)}

/* їзда: шум коліс залежить від швидкості й покриття, стики плитки рахуються за пройденим шляхом */
const K={skate:{lo:[130,42,.95],hi:[950,170,.16],gap:.85},scoot:{lo:[260,55,.6],hi:[1500,190,.17],gap:.85},bike:{lo:[210,30,.6],hi:[1900,120,.1],gap:0}};let R=null,dist=0,tick=0,wasAir=0,fall=0;
let Q=null,air0=0,fl2=0,fly=0,land=0;
const stop=()=>{if(!Q)return;const q=Q,t=now();Q=null;for(const k in q.g)q.g[k].gain.setTargetAtTime(0,t,.07);setTimeout(()=>Object.values(q.s).forEach(s=>s.stop()),600)};
/* їзда за записами: швидкість задає темп і гучність, у повітрі колеса стихають, трава глушить */
function real(o,dt){if(!o){stop();air0=fl2=fly=0;return}const t=now(),bike=o.kind=='bike',v=Math.abs(o.v),z=(p,a,c=.06)=>p.setTargetAtTime(a,t,c);
 if(Q&&Q.k!=o.kind)stop();
 if(!Q){const f=flt('lowpass',9e3,.5,out),g={},s={};for(const n of bike?['scoot','trisk','lanc']:['scoot','skate']){g[n]=gain(0,f);s[n]=lp(n,g[n])}Q={k:o.kind,f,g,s}}
 const e=v<.15?0:Math.pow(Math.min(1,v/6.5),.8),a=o.air?.05:1,s=o.hard?1:.45;z(Q.f.frequency,o.hard?(bike?1500:2500+v*900):700);
 if(bike){z(Q.g.scoot.gain,.45*e*s);z(Q.s.scoot.playbackRate,.55+v*.05);const k=v<.3?0:1;Q.f2||(Q.g.trisk.disconnect(),Q.g.lanc.disconnect(),Q.g.trisk.connect(out),Q.g.lanc.connect(out),Q.f2=1);
  z(Q.g.trisk.gain,o.push?0:k*.8,.05);z(Q.s.trisk.playbackRate,.45+Math.min(1,v/8)*.75);z(Q.g.lanc.gain,o.push?k*.9:0,.05);z(Q.s.lanc.playbackRate,.7+Math.min(1,v/8)*.6)}
 else{const c=o.kind=='scoot',u=(c?.75:1.05)*e*(t<land?.25:a)*s,w=o.pave&&o.hard?1:0;z(Q.g.skate.gain,u*w,.09);z(Q.g.scoot.gain,u*(1-w)*.9,.09);z(Q.s.skate.playbackRate,(c?.85:.66)+v*.075);z(Q.s.scoot.playbackRate,(c?1:.78)+v*.06)}
 if(o.air){fly+=dt;fl2=Math.max(fl2,-o.vy||0,fly*4.5);if(!air0&&o.hop)one('oli',o.kind=='skate'?.75:.4,(o.kind=='skate'?1:1.35)*(.95+Math.random()*.1))}
 else{if(air0&&fl2>.6){const c=o.kind!='skate';one('zemla',Math.min(1.9,.8+fl2*.28)*(c?.85:1)*(o.hard?1:.65),(c?1.25:1)*(.94+Math.random()*.12));land=t+.14}fl2=fly=0}air0=o.air?1:0}
const ride=(o,dt)=>{if(REC.every(n=>buf[n])&&!R)return real(o,dt);const t=now();if(!o){if(R){for(const n of[R.lo,R.hi])n.gain.setTargetAtTime(0,t,.06);const q=R;R=null;setTimeout(()=>q.s.forEach(s=>s.stop()),500)}wasAir=0;return}
 if(!R){const lo=gain(0),hi=gain(0),lf=flt('bandpass',200,.7,lo),hf=flt('bandpass',1200,.8,hi);R={lo,hi,lf,hf,s:[src(B,lf,t,0,1),src(W,hf,t,0,1)]}}
 const k=K[o.kind]||K.skate,v=Math.abs(o.v),a=o.air?.06:1,e=Math.pow(Math.min(1,v/7),.75)*a,g=o.hard?1:.75,set=(p,z,c=.05)=>p.setTargetAtTime(z,t,c);
 set(R.lo.gain,k.lo[2]*e*g);set(R.hi.gain,k.hi[2]*e*(o.hard?1:1.3));set(R.lf.frequency,(k.lo[0]+k.lo[1]*v)*(o.hard?1:.6));set(R.hf.frequency,(k.hi[0]+k.hi[1]*v)*(o.hard?1:.45));
 if(o.air){fall=Math.max(fall,-o.vy||0);if(!wasAir&&o.hop){tap(o.kind=='skate'?1300:800,.5,.05,t);thud(170,.4,.07,t)}}
 else{if(wasAir&&fall>.8){const p=Math.min(1,.35+fall*.12);thud(o.kind=='skate'?110:140,.75*p,.13,t);tap(o.kind=='skate'?700:480,.5*p,.07,t);if(o.kind=='skate')tap(900,.35*p,.05,t+.045)}fall=0;
  dist+=v*dt;if(k.gap&&o.hard&&v>.4&&dist>k.gap){dist%=k.gap;const p=Math.min(1,.25+v/8),c=o.kind=='skate';tap(c?420:650,(c?1:.45)*p,.035,t,1.6);tap(c?380:600,(c?.8:.35)*p,.035,t+Math.min(.16,(c?.42:.7)/Math.max(v,2.5)),1.6)}
  if(o.kind=='bike'){tick+=v*dt*(o.push?1.1:4.2);let n=0;while(tick>=1&&n<4){tick--;tap(o.push?1400:3600,o.push?.35:.8,.014,t+n*dt/4,3);n++}tick%=1}}
 wasAir=o.air?1:0};
/* двір: спів вільшанки й зяблика й шелест листя; k — наскільки ми надворі (0…1), g — порив вітру, від якого гойдаються й крони */
let Y=null;const yard=(k,g)=>{if(!Y){if(!k||!ENV.every(n=>buf[n]))return;const a=gain(0),b=gain(0);Y={a,b,s:[lp('ptah',a),lp('lyst',b)],q:0}}const t=now();Y.a.gain.setTargetAtTime(.5*k,t,.5);Y.b.gain.setTargetAtTime((.06+.12*g)*k,t,.5);
 if(k)Y.q=t;else if(t-Y.q>4){Y.s.forEach(s=>s.stop());Y=null}};
/* кіт: 1 — гладимо, муркоче, 0 — перестали, 2 — нявкнув */
let M=null;const cat=k=>{const t=now();if(k==2){if(buf.miau)one('miau',.5,.97+Math.random()*.08);return}if(k){if(M||!buf.mur)return;const g=gain(0);M={g,s:lp('mur',g)};g.gain.setTargetAtTime(.95,t+.7,.5)}else if(M){const q=M;M=null;q.g.gain.cancelScheduledValues(t);q.g.gain.setTargetAtTime(0,t,.45);setTimeout(()=>q.s.stop(),2500)}};
/* кроки: у записі по шість кроків на кожне покриття (0 плитка, 1 паркет, 2 бруківка, 3 трава, 4 бетон); щоразу інший, ліва й права трохи різні */
let lastK=-1;const ON={};const step=(f,run,side)=>{const t=now(),b=buf.kroky;if(!b){const c=[[1900,.1],[320,.2],[1100,.13],[3800,.07],[900,.12]][f];tap(c[0],c[1]*(run?1.4:1),.06,t);thud(f==1?120:85,.12,.05,t);return}
 let k;do k=Math.random()*6|0;while(k==lastK);lastK=k;const i=f*6+k;if(ON[i]==null){const d=b.getChannelData(0),r=b.sampleRate,a=i*.46*r|0;let j=a;for(;j<a+.2*r&&Math.abs(d[j]||0)<.02;j++);ON[i]=Math.max(0,j/r-.004)}
 const s=x.createBufferSource(),g=gain(0),v=[.3,.42,.34,.26,.32][f]*(run?1.45:1)*(.85+Math.random()*.3);s.buffer=b;s.playbackRate.value=(side?1.03:.97)*(run?1.06:1)*(.95+Math.random()*.1);s.connect(g);g.gain.setValueAtTime(v,t);g.gain.setValueAtTime(v,t+.17);g.gain.linearRampToValueAtTime(1e-4,t+.25);s.start(t,ON[i],.3)};
/* правильна відповідь: дві короткі світлі ноти */
function ok(t=now()){bell(880,.17,.3,t);bell(1318.5,.19,.75,t+.09)}
// ліфт приїхав: м'який подвійний дзвіночок
function lift(t=now()){bell(1318.5,.2,.9,t);bell(1046.5,.2,1.3,t+.24)}
// двері: клацання ручки, шурхіт полотна; під час зачинення м'який удар об коробку
const door=o=>{const t=now();tap(2700,.22,.025,t,3);tap(1500,.2,.045,t+.07,2);tap(380,.1,.6,t+.12,.7);if(!o){thud(92,.34,.17,t+.62);tap(1900,.2,.035,t+.64,2)}};
return{door,coffee,toss,quest,final,ride,yard,cat,lift,step,ok}}

// один контекст на гру: вмикається після першого натискання, як вимагають браузери
const SND=(()=>{let x=null,s=null,m=null,on=true;const buf={};try{on=localStorage.getItem('digital-corpus-snd')!='0'}catch{}
const AC=window.AudioContext||window.webkitAudioContext,wake=()=>{if(!on||!AC||document.hidden)return;try{if(!x){x=new AC();const c=x.createDynamicsCompressor();c.threshold.value=-14;c.ratio.value=5;c.connect(x.destination);m=x.createGain();m.gain.value=.6;m.connect(c);s=makeSnd(x,m,buf);for(const n of[...REC,...ENV,...PET])fetch('s/'+n+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,e)=>x.decodeAudioData(b,y,e))).then(b=>buf[n]=b).catch(()=>{})}if(x.state!='running')x.resume().catch(()=>{})}catch{x=s=null}};
for(const e of['pointerdown','keydown','touchend'])addEventListener(e,wake,{passive:true,capture:true});
document.addEventListener('visibilitychange',()=>{if(!x)return;document.hidden?x.suspend().catch(()=>{}):wake()});
const go=(n,...a)=>{if(on&&s&&x.state=='running')try{s[n](...a)}catch(e){console.warn(e)}};let riding=false;
return{door:o=>go('door',o),coffee:()=>go('coffee'),toss:()=>go('toss'),lift:()=>go('lift'),ok:()=>go('ok'),step:(...a)=>go('step',...a),quest:()=>go('quest'),final:()=>go('final'),cat:k=>go('cat',k),yard(k,g){go('yard',k,g)},ride(o,dt){if(o||riding)go('ride',o,dt);riding=!!o},get on(){return on},toggle(){on=!on;try{localStorage.setItem('digital-corpus-snd',on?'1':'0')}catch{}if(on)wake();else if(x)x.suspend().catch(()=>{})},get state(){return x?.state||'none'},get rec(){return Object.keys(buf)}}})();
