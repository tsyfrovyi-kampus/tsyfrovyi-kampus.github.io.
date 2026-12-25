// Види кроків, спільні для всіх епізодів: вибір, позначки, групи, порядок, відкрите питання, збирання речей.
// лапки всередині лапок: «зовнішні», а „внутрішні“
const LAP=s=>{let d=0;return String(s).replace(/[«»]/g,c=>c=='«'?d++?'„':c:(d=Math.max(0,d-1))?'“':c)};
function makeSteps(K){
const {esc,redraw,miss,pass,say}=K,S=()=>K.S,w=()=>S().w;
const mixN=n=>{const a=[...Array(n).keys()];for(let i=n-1;i;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const val=x=>typeof x=='function'?x():x,go=(t,a='')=>`<button class="go" data-e="ok" ${a}>${t}</button>`;
/* ---------- види кроків ---------- */
// вибір з чотирьох: перший варіант у списку правильний, на екрані порядок випадковий
const one=(t,right,wrong,win,o={})=>({...o,kind:'one',n:1+wrong.length,r(){const q=w();q.m=q.m||mixN(4);return`<div class="t">${val(t)}</div>${q.ok?`<div class="opts"><button disabled aria-pressed="true">${right}</button></div>`:`<div class="opts">${q.m.map(i=>`<button data-e="${i}">${i?wrong[i-1][0]:right}</button>`).join('')}</div>`}`},
 on(v){const q=w();if(+v==0)return pass(win);q.m=mixN(4);miss(wrong[+v-1][1]+' Варіанти перемішано, спробуйте ще раз.','[data-e]',{a:`Ви відповіли: «${wrong[+v-1][0]}»`,r:right})}});
// позначити все, що підходить
const multi=(t,items,win,o={})=>({...o,kind:'multi',r(){const q=w();q.a=q.a||[];return`<div class="t">${val(t)}</div><div class="opts">${items.map((x,i)=>`<button data-e="${i}" aria-pressed="${q.ok?x[1]:!!q.a[i]}" ${q.ok?'disabled':''}>${x[0]}</button>`).join('')}</div>${q.ok?'':go('Перевірити')}`},
 on(v){const q=w();if(v!='ok'){q.a[v]=!q.a[v];return redraw(`[data-e="${v}"]`)}const b=items.findIndex((x,i)=>!!q.a[i]!=x[1]);b<0?pass(win):miss(items[b][2],'[data-e="ok"]',items[b][1]?{a:`Ви пропустили: «${items[b][0]}»`,r:'це теж треба було позначити'}:{a:`Ви позначили зайве: «${items[b][0]}»`,r:'це сюди не підходить'})}});
// розкласти за групами
const sort=(t,cats,items,win,o={})=>({...o,kind:'sort',r(){const q=w();q.a=q.a||[];return`<div class="t">${val(t)}</div>${items.map((x,i)=>`<div class="srt"><p>${x[0]}</p><div class="row" role="group">${cats.map((c,j)=>`<button data-e="${i}.${j}" aria-pressed="${(q.ok?x[1]:q.a[i])===j}" ${q.ok?'disabled':''}>${c}</button>`).join('')}</div></div>`).join('')}${q.ok&&o.after?o.after():''}${q.ok?'':go('Перевірити')}`},
 on(v){const q=w();if(v!='ok'){const[i,j]=v.split('.');q.a[i]=+j;return redraw(`[data-e="${v}"]`)}if(items.some((x,i)=>q.a[i]==null))return say('Розкладіть усі картки, потім перевіряйте.');const b=items.filter((x,i)=>q.a[i]!=x[1]),z=b[0]&&cats[q.a[items.indexOf(b[0])]];b.length?miss(`Не на своєму місці карток: ${b.length}. ${b[0][2]}`,'[data-e="ok"]',{a:`«${b[0][0]}» ви віднесли до «${z}»`,r:`«${cats[b[0][1]]}»`}):pass(win)}});
// натиснути по порядку
const order=(t,items,win,o={})=>({...o,kind:'order',r(){const q=w();q.k=q.k||0;q.m=q.m||mixN(items.length);return`<div class="t">${val(t)}</div><ol class="seq">${items.slice(0,q.k).map(x=>`<li>${x[0]}</li>`).join('')}</ol>${q.ok?'':`<div class="opts">${q.m.filter(i=>i>=q.k).map(i=>`<button data-e="${i}">${items[i][0]}</button>`).join('')}</div>`}`},
 on(v){const q=w();if(+v!=q.k)return miss(items[q.k][1],'[data-e]',{a:`Зарано обрано: «${items[v][0]}»`,r:`спершу «${items[q.k][0]}»`});q.k++;q.k==items.length?pass(win):(say(''),redraw('[data-e]'))}});
// ввести числа: [підпис, відповідь, підказка(x)]
const nums=(t,fs,win,o={})=>({...o,kind:'nums',r(){const q=w();q.v=q.v||[];return`<div class="t">${val(t)}</div><div class="nums">${fs.map((f,i)=>`<label>${f[0]}<input data-i="${i}" inputmode="${o.txt?'text':'numeric'}" maxlength="8" autocomplete="off" value="${esc(q.ok?f[1]:q.v[i]||'')}" ${q.ok?'disabled':''}></label>`).join('')}</div>${q.ok&&o.after?o.after():''}${q.ok?'':go('Перевірити')}`},
 on(){const q=w(),a=fs.map((f,i)=>(q.v[i]||'').trim().toUpperCase());if(a.some(x=>!x))return say(fs.length>1?'Заповніть усі поля.':'Введіть відповідь.');const b=fs.findIndex((f,i)=>a[i]!=String(f[1]));b<0?pass(win):miss((fs.length>1?`${fs[b][0]}: `:'')+val(()=>fs[b][2](a[b])),`[data-i="${b}"]`)}});
// відкрите питання: правильної відповіді немає, позиція йде у звіт
const open=(t,ps,win,o={})=>({...o,kind:'open',r(){const q=w();return`<div class="t">${t}</div><div class="opts">${ps.map((p,i)=>`<button data-e="${i}" aria-pressed="${q.p==i}" ${q.ok?'disabled':''}>${p}</button>`).join('')}</div>`},on(v){w().p=+v;S().pos=ps[v];pass(win)}});
// крок в іншому місці: точка у світі, підказка куди йти, сам крок
const at=(id,g,s,o={})=>Object.assign(s,{at:id,g},o);
// зібрати речі: [точка, назва, підказка]; підбираються самі, коли герой підходить або проїжджає крізь них
const find=(t,ids,win,hold)=>({kind:'find',ids,win,hold,t,r(){const f=w().f||{};return`<p>${t}. Підійдіть до кожної речі, і герой підбере її сам.</p><div class="opts">${ids.map(x=>`<button data-e="${x[0]}" ${f[x[0]]?'disabled':''}>${x[1]}${f[x[0]]?' (є)':''}</button>`).join('')}</div>`},on(v){K.take(v)}});
return{mixN,val,go,one,multi,sort,order,nums,open,at,find,w,S}}
