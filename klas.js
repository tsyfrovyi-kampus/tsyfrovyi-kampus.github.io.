// Мала аудиторія у Другому корпусі: чотири студенти за партами, лектор із пультом пояснює англійською, слайди за темою епізоду.
function klasWorld({DT,T,G,Z,X,std,mesh,plane,cvs,rr,FONT,P,basicM,calm}){
const SH=CAMPUS.SH,W=1280,H=736;
// [заголовок, три рядки, велике число чи слово, підпис, переклад, що каже лектор англійською]
const SL={
1:['Інформація та дані',
 ['Від даних до знань',['Дані: записані факти','Інформація: дані зі змістом','Знання: інформація в дії'],'36,6','просто число чи здоров\'я?','Саме число ще нічого не означає. Змісту йому додає запитання.','A number alone means nothing yet. The question gives it meaning.'],
 ['Біт і байт',['Біт має два стани: 0 або 1','Вісім бітів утворюють байт','Байт має 256 комбінацій'],'8 біт','= 1 байт','Один байт кодує 256 різних станів, і цього досить для літери.','One byte has 256 different states. That is enough for a letter.'],
 ['Шістнадцятковий запис',['Одна цифра замінює 4 біти','Після 9 ідуть A, B, C, D, E, F','Байт записують двома цифрами'],'4D','= 0100 1101','Шістнадцяткові цифри скорочують довгий двійковий запис учетверо.','Hexadecimal digits make a long binary number four times shorter.'],
 ['Кодування тексту',['Кожен символ має номер','Unicode охоплює всі абетки','UTF-8 зберігає ці номери'],'UTF-8','для сайтів і пошти','Якщо замість літер бачите дивні значки, програма вибрала не те кодування.','Strange symbols instead of letters? The program chose the wrong encoding.']],
2:['Історія обчислень',
 ['Програма старша за комп\'ютер',['Перфокарти керували верстатом','Беббідж задумав машину','Ада Лавлейс описала програму'],'1843','програма Ади Лавлейс','Програму написали за сто років до першої електронної машини.','The first program was written a hundred years before the first electronic computer.'],
 ['МЕСМ',['Збудована у Феофанії в Києві','Керував Сергій Лебедєв','Працювала на лампах'],'≈ 6000','ламп у машині','Наша перша електронна обчислювальна машина займала цілу залу.','Our first electronic computer filled a whole hall.'],
 ['Чотири покоління',['Лампи','Транзистори','Мікросхеми та мікропроцесори'],'4','покоління елементів','З кожним поколінням машини меншали, а рахували швидше.','With each generation, computers became smaller and faster.'],
 ['Віктор Глушков',['Очолив Інститут кібернетики','Задумав мережу для країни','Проєкт називався ОГАС'],'ОГАС','ідея мережі','Глушков думав про мережу комп\'ютерів ще у шістдесятих роках.','Glushkov was thinking about a computer network back in the 1960s.']],
3:['Будова комп\'ютера',
 ['Принципи фон Неймана',['Двійковий запис','Програма лежить у пам\'яті','Команди йдуть одна за одною'],'1945','рік опису','Програма й дані лежать в одній пам\'яті, тому машину легко переналаштувати.','The program and the data share one memory, so the computer is easy to reprogram.'],
 ['Цикл процесора',['Взяти команду','Розшифрувати її','Виконати'],'3 ГГц','3 млрд тактів за секунду','Процесор робить прості дії, зате мільярди разів на секунду.','A processor does simple things, but billions of times per second.'],
 ['Стіл і склад',['ОЗП швидка, але тимчасова','Накопичувач повільніший','Він пам\'ятає без струму'],'ОЗП','робочий стіл','Зникло світло, і зі столу все зникло. На складі файли лишилися.','The power went off and the desk is empty. The files in storage are safe.'],
 ['Плата й ноутбук',['Плата виконує одну програму','Ноутбук виконує багато різних','Обирають під завдання'],'1 задача','і досить плати','Щоб блимати лампою за розкладом, ноутбук не потрібен.','You don\'t need a laptop to blink a lamp on schedule.']],
4:['Програми та ліцензії',
 ['Три види програм',['Системні керують пристроєм','Прикладні розв\'язують задачі','Інструментальні створюють нові'],'3','полиці програм','Спершу спитайте, для чого програма, і полиця знайдеться сама.','First ask what the program is for, and you will find the right shelf.'],
 ['Чотири свободи',['Запускати й вивчати','Поширювати копії','Змінювати й ділитися змінами'],'0–3','так їх нумерують','Вільна програма дає чотири свободи. Безкоштовна дає лише ціну.','Free software gives you four freedoms. Freeware only gives you the price.'],
 ['Диспетчер завдань',['Показує, хто займає пам\'ять','Показує, хто вантажить процесор','Допомагає закрити зависле'],'Ctrl+Shift+Esc','відкрити одразу','Комп\'ютер гальмує? Спершу дивимося в диспетчер.','Is the computer slow? Open Task Manager first.'],
 ['Обираємо для коледжу',['Читаємо ліцензію','Перевіряємо, чи є оновлення','Зважуємо на старі комп\'ютери'],'Linux','для старих ПК','Легка система ще кілька років протримає старий комп\'ютерний клас.','A light system will keep the old computer lab running for a few more years.']],
5:['Мережі та хмари',
 ['Чотири масштаби',['PAN: навколо людини','LAN: будівля','MAN і WAN: місто та світ'],'LAN','мережа коледжу','Масштаб мережі визначає відстань, а не кількість дротів.','Distance defines the scale of a network, not the number of cables.'],
 ['Адреси',['IP-адреса показує, де ви','MAC-адреса належить пристрою','DNS знаходить IP за назвою'],'DNS','довідник інтернету','Ви пишете назву сайту, а DNS підказує його числову адресу.','You type the name of a site, and DNS finds its numeric address.'],
 ['Не поспішайте з листом',['Перевірте адресу відправника','Не відкривайте вкладення одразу','Увімкніть другий чинник входу'],'2FA','пароль і ще один крок','Лист квапить вас? Це перша ознака шахрайства.','Is the email rushing you? That is the first sign of a scam.'],
 ['Правило резервних копій',['Три копії даних','Два різні носії','Одна копія в іншому місці'],'3-2-1','щоб не втратити журнал','Копія на тому самому диску зникне разом із диском.','A copy on the same disk will disappear together with the disk.']],
6:['Комп\'ютерна графіка',
 ['Растр і вектор',['Растр складають пікселі','Вектор описують формули','Логотип роблять у векторі'],'×10','вектор не розмиється','Збільште фото, і побачите квадратики. З вектором такого не буде.','Enlarge a photo and you will see squares. A vector image stays sharp.'],
 ['Вага картинки',['Рахуємо пікселі','Множимо на глибину кольору','Ділимо на 8 і маємо байти'],'24 біти','на піксель RGB','Вага знімка без стиснення: ширина, висота і глибина кольору.','Image size without compression: width, height and colour depth.'],
 ['Світло і фарба',['RGB: екран, додаємо світло','CMYK: друк, накладаємо фарби','Перед друком кольори звіряють'],'RGB','CMYK','Екран світить, папір відбиває. Тому кольори трохи різняться.','A screen gives light, paper reflects it. So the colours differ a little.'],
 ['Формати',['JPEG для фото','PNG для прозорого тла','SVG для логотипів'],'SVG','вектор для сайту','Формат обираємо за тим, де житиме картинка.','Choose the format by the place where the picture will live.']],
7:['Електронні документи',
 ['Стилі',['Заголовок має роль, не лише вигляд','Зміст збирається зі стилів','Стиль змінюють один раз'],'1 клік','і зміст готовий','Жирний великий рядок ще не заголовок. Заголовком його робить стиль.','Large bold text is not a heading yet. The style makes it a heading.'],
 ['Доступний документ',['Опис до кожної картинки','Зрозумілі назви посилань','Правильний порядок читання'],'alt','опис для диктора','Заплющіть очі й послухайте свій документ. Чи все зрозуміло?','Close your eyes and listen to your document. Is everything clear?'],
 ['Контраст',['Звичайний текст: від 4,5 : 1','Великий текст: від 3 : 1','Перевіряємо лінзою контрасту'],'4,5 : 1','найменше для тексту','Світло-сірий на білому красивий, доки не сядеш в останній ряд.','Light grey on white looks nice, until you sit in the last row.'],
 ['Відповідь від ШІ',['Знайдіть першоджерело','Перевірте назву й автора','Лише тоді цитуйте'],'2 джерела','і обидва перевірені','ШІ може впевнено назвати книжку, якої ніколи не було.','AI can confidently name a book that never existed.']]};
let ep=0,deck=[],n=0,t0=0,spk=null,dn=0,k=0;
const C1=['#c9603f','#2b7a74','#40609c','#8a5a9c'],col=()=>C1[n%4];
const fit=(c,t,f,w,b=800)=>{do c.font=`${b} ${f}px ${FONT}`;while(c.measureText(t).width>w&&--f>20);return f};
const tex=cvs(W,H,()=>{}),scr=plane('kla',2.86,1.645,2.146,1.98,75.4+SH,P/2,basicM({map:tex,color:0xcccccc}));
const draw=()=>tex.redraw((c,w,h)=>{const s=deck[n];c.textBaseline='alphabetic';c.textAlign='left';
 if(!s){c.fillStyle='#22262b';c.fillRect(0,0,w,h);return}
 c.fillStyle='#fbfaf6';c.fillRect(0,0,w,h);c.fillStyle=col();c.fillRect(0,0,26,h);
 c.fillStyle='#3b4148';c.font=`700 36px ${FONT}`;c.fillText(`Лекція ${ep}. ${deck.name}`,74,72);
 c.fillStyle='#22262b';fit(c,s[0],76,w-150);c.fillText(s[0],74,168);
 s[1].forEach((t,i)=>{const y=292+i*122;c.fillStyle=col();c.beginPath();c.arc(94,y-15,13,0,7);c.fill();c.fillStyle='#22262b';fit(c,t,48,610,700);c.fillText(t,130,y)});
 c.fillStyle=col();rr(c,776,232,446,360,30);c.fill();c.fillStyle='#fff';c.textAlign='center';fit(c,s[2],128,396);c.fillText(s[2],999,432);fit(c,s[3],42,396,600);c.fillText(s[3],999,524);
 c.textAlign='left';for(let i=0;i<deck.length;i++){c.fillStyle=i==n?col():'#d5d3cc';rr(c,74+i*62,h-66,48,12,6);c.fill()}c.fillStyle='#5d6873';c.font=`600 32px ${FONT}`;c.textAlign='right';c.fillText(`${n+1} / ${deck.length}`,w-58,h-50);c.textAlign='left'});
draw();
/* --- двері й табличка --- */
const leaf=DT.door(std,'b2',0x2f4f66,null,-1,-.03);leaf.position.set(7.69,0,72.03+SH);leaf.rotation.y=-P/2;Z.b2.g.add(leaf);
const LB=[7.64,7.76,72.1+SH,73.42+SH,99,99],DB=[6.26,7.74,71.94+SH,72.12+SH,0,99];CAMPUS.solid[1].push(LB,DB);
const it={id:'kd',n:'Відчинити двері',x:7,z:72.03+SH,y:1.15,r:1.75,zn:'b2'};let op=0;
plane('b2',.56,.3,5.9,1.62,71.875+SH,P,std('b2',{roughness:.5,map:cvs(560,300,(c,w,h)=>{c.fillStyle='#22262b';c.fillRect(0,0,w,h);c.fillStyle='#ffb23a';c.fillRect(0,0,w,16);c.fillStyle='#fff';c.textAlign='center';c.font=`800 84px ${FONT}`;c.fillText('Мала',w/2,130);c.fillText('аудиторія',w/2,225)})}));
/* --- пульт для слайдів: вісь уздовж Y, кнопки дивляться вгору --- */
const pult=new T.Group();let led;{const a=std('kla',{color:0x1b1e22,roughness:.5}),b=std('kla',{color:0x3a4047,roughness:.6}),c=std('kla',{color:0xffb23a,roughness:.5}),q=new T.Shape(),w=.013,l=.052,r=.011;q.moveTo(-w+r,-l);q.lineTo(w-r,-l);q.quadraticCurveTo(w,-l,w,-l+r);q.lineTo(w,l-r);q.quadraticCurveTo(w,l,w-r,l);q.lineTo(-w+r,l);q.quadraticCurveTo(-w,l,-w,l-r);q.lineTo(-w,-l+r);q.quadraticCurveTo(-w,-l,-w+r,-l);
 const m=(g,t,y,z)=>{const o=mesh(pult,g,t,0,y,z);o.castShadow=true;return o};m(new T.ExtrudeGeometry(q,{depth:.011,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,bevelSegments:3,curveSegments:6}),a,0,-.0055);
 const z=.0085;m(new T.CylinderGeometry(.0085,.0085,.003,24).rotateX(P/2),c,.024,z);m(new T.CylinderGeometry(.0065,.0065,.0025,20).rotateX(P/2),b,.004,z);led=m(new T.SphereGeometry(.0022,10,8),std('kla',{color:0x3a0c0c,emissive:0xff2a1a,emissiveIntensity:.15}),.042,z-.001)}Z.kla.g.add(pult);
/* --- аркуші й ручки двох студентів, що ведуть конспект --- */
const PEN=[0,2].map(i=>{const[x,z]=[[5.15,74.35],0,[7.15,74.35]][i],m=std('kla',{roughness:.9,map:cvs(300,420,(c,w,h)=>{c.fillStyle='#fdfdf8';c.fillRect(0,0,w,h);c.fillStyle='#e7a19a';c.fillRect(34,0,3,h);c.fillStyle='#bcd3e6';for(let y=40;y<h;y+=26)c.fillRect(0,y,w,2);c.strokeStyle='#2b4a8a';c.lineWidth=3;for(let l=0;l<7+i;l++){c.beginPath();for(let u=48;u<270-(l*37+i*20)%90;u+=4)c.lineTo(u,34+l*26+Math.sin(u*.9+l)*5*Math.sin(u*.13+l*2));c.stroke()}})}),s=mesh(Z.kla.g,new T.PlaneGeometry(.21,.297).rotateX(-P/2).rotateY(P/2+.12),m,x+.13,.7565,z-.2+SH),g=new T.Group(),b=std('kla',{color:i?0x22262b:0x245fa8,roughness:.35});mesh(g,new T.CylinderGeometry(.0042,.0042,.125,12),b,0,.075,0);mesh(g,new T.CylinderGeometry(.0042,.0012,.013,12),b,0,.0065,0);Z.kla.g.add(g);s.receiveShadow=true;g.home=[x+.1,.762,z-.2+SH];return g});
/* --- підпис із мовою лектора --- */
const cap=document.createElement('p');cap.id='kla';cap.hidden=true;document.body.append(cap);
const ZA=new T.Vector3(.25,0,.97).normalize(),EY=new T.Vector3(),SC=new T.Vector3(2.15,2,75.4+SH),B=new T.Vector3(),ST=[];
const say=now=>{n=(n+1)%deck.length;t0=now;draw();cap.textContent='';const a=document.createElement('span'),b=document.createElement('small');a.lang='en';a.textContent=deck[n][5];b.textContent=deck[n][4];cap.append(a,b)};
return{pult,
 // студент сідає за свою парту, лектор стає біля екрана
 add(p,i){if(i<4){const[x,z]=[[5.15,74.35],[5.15,76.75],[7.15,74.35],[7.15,76.75]][i];p.g.position.set(x+.6,0,z+SH);p.g.rotation.y=-P/2;p.mode='sit';p.kl=i+1;p.eye=new T.Vector3();p.upd(i*2.1,0);ST.push(p)}
  else{p.g.position.set(3.74,0,77.02+SH);p.g.rotation.y=P/2;p.kl=5;p.eye=new T.Vector3();spk=p;p.ms={k:0,b:P/2};CAMPUS.solid[1].push([3.5,3.98,76.78+SH,77.26+SH,0,1.75])}},
 // двері відчиняє й зачиняє гравець (клавіша E або кнопка на екрані); коли він іде далеко, вони зачиняються самі
 it,use(){op=op?0:1;return op},
 door(p,dt,lvl,ok){const ins=lvl==1&&p.x>2&&p.z>72.12+SH&&p.z<79+SH&&p.x<9;if(ins)op=1;else if(lvl!=1||p.z<61+SH||p.x<-6)op=0;it.n=op?'Зачинити двері':'Відчинити двері';it.r=op?1.5:1.75;it.off=op&&p.z>71.55+SH;const w=ok&&op?1:0;k+=(w-k)*(1-Math.exp(-dt*3.2));if(Math.abs(w-k)<.002)k=w;leaf.rotation.y=-P/2*(1-k)+.03*k;LB[4]=k>.9?0:99;DB[4]=k>.8?99:0;return k},
 open:()=>k,
 upd(p,now,dt,zn,busy){const e=Math.max(1,Math.min(7,G.S.ep));if(e!=ep){ep=e;deck=SL[e].slice(1);deck.name=SL[e][0];n=-1;t0=-1e9}
  const L=11000;if(now-t0>L)say(now);const u=(now-t0)/L;cap.hidden=!(zn=='kla'&&!busy&&u>.03&&u<.94);
  if(!spk)return;const q=spk.ms,on=u>.03&&u<.8;spk.mode='idle';spk.talkT=on?.2:0;if(on)spk.mood=/\?/.test(deck[n][4])&&u<.4?'q':'l';
  // показує на екран на початку слайда, далі дивиться на студентів по черзі
  const pt=u>.05&&u<.36||u>.52&&u<.68;q.k+=((pt?1:0)-q.k)*(1-Math.exp(-dt*3.4));const s=ST.length?ST[Math.floor(now/2600)%ST.length]:null;
  const want=P/2+(pt?.42:0)+.07*Math.sin(now/2300);spk.g.rotation.y+=Math.max(-dt*.9,Math.min(dt*.9,want-spk.g.rotation.y));
  if(u>.05&&u<.16)EY.copy(SC);else if(zn=='kla'&&Math.hypot(p.x-3.74,p.z-77.02-SH)<2.2)EY.set(p.x,p.y+1.62,p.z);else if(s)s.bones.Head.getWorldPosition(EY);spk.eye.lerp(EY,Math.min(1,dt*6));
  spk.bones.Head.getWorldPosition(B);ST.forEach((o,i)=>{const c=(now/1000+i*3.7)%(13+i*2),book=i%2==0&&c>7.5;EY.copy(book?B:c<2.6?SC:B);if(book)EY.set(o.g.position.x-.62,.76,o.g.position.z);o.eye.lerp(EY,Math.min(1,dt*4));o.wr=(o.wr||0)+((book?1:0)-(o.wr||0))*Math.min(1,dt*3)})},
 pose(f,now){if(f==spk){const d=now-t0,c=Math.max(0,1-Math.abs(d<5000?d-60:d-10940)/260);led.material.emissiveIntensity=.15+2.4*c;X.pultPose(f,pult,f.ms.k,now/1000,c*c*(3-2*c))}else if(f.kl%2){const g=PEN[f.kl>>1],on=f.wr>.5;if(!on){g.position.set(...g.home);g.quaternion.setFromAxisAngle(ZA,P/2)}if(f.wr>.01)X.writePose(f,f.wr,now/1000,on?g:null)}}}
}
klasWorld.FILES=['Female_Adult_03','Male_Adult_20','Female_Adult_04','Male_Adult_01','Business_Male_06'];
