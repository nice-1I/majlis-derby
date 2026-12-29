{
'use strict';
/* ===== أدوات ===== */
const $=s=>document.querySelector(s),app=$('#app'),over=$('#over');
const h=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const ar=n=>String(n);
const lat=s=>typeof s==='string'?s.replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/٫/g,'.'):s;
for(const c in window.BANK)for(const l in window.BANK[c])window.BANK[c][l]=window.BANK[c][l].map(q=>q.map(lat));
const li=n=>n.startsWith('ال')?'لل'+n.slice(2):'لـ'+n;
const num=n=>`<bdi dir="ltr">${n<0?'−':''}${ar(Math.abs(n))}</bdi>`;
const R=n=>Math.floor(Math.random()*n),pick=a=>a[R(a.length)];
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=R(i--);[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{return JSON.parse(localStorage.getItem('mjd.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('mjd.'+k,JSON.stringify(v))}catch{}}};
const I=(p,f)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC={moon:I('<path d="M20 14.5A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>'),sun:I('<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300 7 7M17 17l1.700 1.700M18.700 5.300 17 7M7 17l-1.700 1.700"/>'),wheel:I('<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.600 5.600l12.800 12.800M18.400 5.600 5.600 18.400"/>'),pit:I('<path d="M4 6h16M6 6c0 10 2 14 6 14s6-4 6-14M12 9v6m-3-2 3 3 3-3"/>'),dbl:I('<path d="m4 8 7 8m0-8-7 8M15 9.5c0-3 5-3 5 0 0 2-5 4-5 6.500h5"/>'),two:I('<path d="M4 5h11v8H8l-4 3zM18 9h2v11l-4-3h-6"/>'),call:I('<path d="M5 4h4l2 5-3 2c1 3 2 4 5 5l2-3 5 2v4c-9 1-16-6-15-15z"/>'),rest:I('<path d="M3 18V7m0 7h18v4M21 14c0-3-2-4-5-4h-5v4M7 11.500h.01"/>'),trap:I('<path d="M12 3v5M5 20h14l-7-12zM12 12v3m0 2.500v.01"/>'),swap:I('<path d="M4 8h13l-3-4M20 16H7l3 4"/>'),
full:I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),snd:I('<path d="M4 9v6h4l5 4V5L8 9zM17 9c1.500 2 1.500 4 0 6"/>'),mute:I('<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6m0-6-5 6"/>'),home:I('<path d="m4 11 8-7 8 7v9H4z"/>'),undo:I('<path d="M8 5 4 9l4 4M4 9h10c8 0 8 10 0 10h-3"/>'),pause:I('<path d="M8 5v14M16 5v14"/>'),go:I('<path d="M7 5l12 7-12 7z"/>')};

/* ===== وسائل المساعدة ===== */
const POW={
 pit:{n:'الحفرة',t:'قبل السؤال. لو جبتوها ينقص نفس المبلغ من الفريق الثاني.',pre:1},
 dbl:{n:'دبل',t:'قبل السؤال. لو جبتوها تتضاعف نقاطكم.',pre:1},
 two:{n:'جوابين',t:'بعد السؤال. قولوا جوابين بدل واحد.'},
 call:{n:'مكالمة',t:'بعد السؤال. 45 ثانية تكلمون فيها أي أحد.'},
 rest:{n:'ارتاح',t:'بعد السؤال. اختاروا واحد منهم يسكت.'},
 trap:{n:'الكمين',t:'ما تعرفونها؟ الفريق الثاني لازم يجاوب، ولو غلط ينقص.'},
 swap:{n:'بدّل السؤال',t:'بعد السؤال. يجيكم سؤال ثاني بنفس القيمة.'},
 wheel:{n:'عجلة الحظ',t:'قبل السؤال. لفة وحدة، تكسبون أو تخسرون من 200 لين 600.',pre:1}};

/* ===== الفئات ===== */
const SEC=[...window.CATDATA.map(x=>x[0]),'فئاتكم'],MINE=SEC.length-1;
const C=(id,name,cover,sec,kind='text',rule='',ask='')=>({id,name,cover,sec,kind,rule,ask});
const CATS=window.CATDATA.flatMap(([,l],i)=>l.map(([id,n,cv,k,r,a])=>C(id,n,cv,i,k,r,a)));
if(window.WEEK){const w=CATS.find(c=>c.id==='week');if(w)w.rule+=' آخر تحديث: '+new Date(window.WEEK.at+'T12:00').toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{day:'numeric',month:'long'})+'.'}
let custom=store.get('custom',[]);
const allCats=()=>[...CATS,...custom.map(c=>C(c.id,c.name,74,MINE))];
const cat=i=>(id=>allCats().find(c=>c.id===id)||C(id,'فئة محذوفة',74,MINE))(JOIN[i]||i);
const bankOf=id=>window.BANK[id]||custom.find(c=>c.id===id)?.q||{2:[],4:[],6:[]};
const MED={photo:1,pzoom:1,pblur:1,ptile:1,sound:1,video:1};
const GEN={math:1,memory:1,odd:1,stroop:1,dots:1,timing:1,tug:1,react:1,bomb:1,race:1,simon:1,cups:1,gone:1},GAME={top:1,timing:1,tug:1,react:1,bomb:1,race:1,simon:1},MEMK={memory:1,dots:1,cups:1,gone:1},LV=[2,4,6];
const cov=c=>window.COV?.[c.cover]||`covers/${c.cover}.jpg`;

/* ===== سحب الأسئلة بدون تكرار ===== */
const JOIN={fxeng:'flagxi',fxesp:'flagxi',fxksa:'flagxi'};
let seen=store.get('seen',{}),bad=store.get('bad',[]);
for(const o in JOIN)if(seen[o]){const t=JOIN[o];seen[t]=[...new Set([...(seen[t]||[]),...seen[o]])];delete seen[o];store.set('seen',seen)}
const key=q=>q[0]+'|'+q[1];
const isBad=(id,q)=>bad.some(b=>b.c===id&&b.k===key(q)),okQ=(id,l)=>bankOf(id)[l].filter(q=>!isBad(id,q));
const fresh=(id,l)=>okQ(id,l).filter(q=>!(seen[id]||[]).includes(key(q)));
const left=id=>GEN[id]?99:Math.min(...LV.map(l=>Math.floor(fresh(id,l).length/2)));
/* نفس المعلومة بصيغة ثانية أو بفئة ثانية: إذا طلعت وحدة ما تطلع أختها */
const STOPW=new Set('مين وش كم اي من في على عن هو هي اللي الي ايش ولا او يا كان كانت اسم باسم بعد قبل مع كل فيه لها له ايهم نبي'.split(' '));
const bare=w=>w.length>4?w.replace(/^(وال|بال|لل|ال|ب|ل)/,''):w.replace(/^ال/,'');
const words=t=>[...new Set(norm(String(t??'').replace(/\(.*?\)/g,'')).replace(/[^ء-يa-z0-9 ]+/g,' ').split(' ').filter(w=>w&&!STOPW.has(w)).map(bare))];
let twI=null;
const twK=()=>{if(twI)return twI;twI=new Map();for(const c of CATS){if(c.kind!=='text'&&c.kind!=='tf'||['prov','juz','opp','seq','area'].includes(c.id))continue;for(const l of LV)for(const q of bankOf(c.id)[l]){const e={id:c.id,q,w:words(q[0]),a:words(q[1])};if(e.a.length)for(const w of e.a)twI.has(w)?twI.get(w).push(e):twI.set(w,[e])}}return twI};
const inn=(a,b)=>a.length>0&&a.every(w=>b.includes(w)),nums=a=>a.filter(w=>/^\d+$/.test(w)).sort().join();
function twins(id,q){if(!CATS.some(c=>c.id===id&&(c.kind==='text'||c.kind==='tf'))||typeof q[1]!=='string')return [];
 const w=words(q[0]),a=words(q[1]),k=key(q),hit=new Set();for(const [c,x,y] of window.TW||[])if(c===id){const o=lat(x)===q[0]?y:lat(y)===q[0]?x:null;if(o)for(const e of (a[0]&&twK().get(a[0]))||[])if(e.id===id&&e.q[0]===lat(o))hit.add(e)}if(!w.length||!a.length)return [];
 for(const x of [...a,...w])for(const e of twK().get(x)||[]){if(hit.has(e)||e.id===id&&key(e.q)===k)continue;
  const n=w.filter(x=>e.w.includes(x)).length,r=n/Math.min(w.length,e.w.length),same=(inn(a,e.a)||inn(e.a,a))&&nums(w)===nums(e.w)&&(r>=.7||n>2&&r>=.6),turn=inn(a,e.w)&&inn(e.a,w)&&w.length+e.w.length<=7;
  if(same||turn)hit.add(e)}
 return [...hit]}
const put=(id,k)=>{const a=seen[id]??=[],i=a.indexOf(k);if(i>=0)a.splice(i,1);a.push(k)};
function mark(id,q){if(GEN[id])return;put(id,key(q));for(const e of twins(id,q))if(!(seen[e.id]||[]).includes(key(e.q)))put(e.id,key(e.q));store.set('seen',seen);sync()}
/* الجديد أول، وإذا خلص الجديد يرجع أقدم شي لعبتوه */
function draw(id,l,n,not=[]){
 if(GEN[id])return Array.from({length:n},()=>make[id](l));
 const f=mix(fresh(id,l).filter(q=>!not.includes(key(q))));
 if(f.length<n){const a=seen[id]||[],old=okQ(id,l).filter(q=>a.includes(key(q))&&!not.includes(key(q))).sort((x,y)=>a.indexOf(key(x))-a.indexOf(key(y)));f.push(...mix(old.slice(0,Math.max(n,Math.ceil(old.length/2)))))}
 return f.slice(0,n);
}
const EMO=['🍎','🚗','🐪','⚽','🌙','🎁','🔑','🐟','☕','🌴','🎈','🚀','🐝','🍕','📱','👑','🎸','🧢'];
const INK=[['أحمر','#c9231f'],['أزرق','#1549b5'],['أخضر','#0b7a3b'],['أسود','#1c1510'],['بنفسجي','#7a2bb0'],['برتقالي','#d9660a']];
const bags={},bag=(k,a)=>{const b=bags[k]??=[];if(!b.length)b.push(...mix(a));return b.pop()};
const TUG={2:['بصباع واحد','بالإبهام بس','باليد اليمين كلها','بصباعين مع بعض','بأي طريقة تبونها','ولاعب واحد من كل فريق'],4:['باليد اليسار','بالخنصر بس','وانتم واقفين','بقبضة اليد','لاعبين من كل فريق، كل واحد بصباع','بظهر صباعكم'],6:['وعيونكم مغمضة','بالكوع','على رجل وحدة','بخشمكم','وانتم تعدّون بصوت عالي','ولاعب ما لعب من أول']};
const RCT={2:[['🐪','🐎🐄🐑🐐🦌'],['⚽','🏀🎾🏐🎱🏈'],['🌙','⭐☀☁⚡🌈'],['☕','🍵🥛🧃🥤🍶'],['🍎','🍌🍇🍓🍍🥕'],['🚗','🚌🚲🚜🚀🛵'],['🔑','🔒🔨✂📌💡'],['🐟','🐢🦀🐙🐳🦆']],
 4:[['🐪','🐫🦙🐎🦒'],['🍊','🍑🥭🍋🍎'],['😂','😅😆🤣😄'],['🐯','🦁🐱🐆🐶'],['🌕','🌖🌔🌝🍪'],['🚕','🚖🚗🚙🚌'],['🍩','🥯🍪🧁🍘'],['🐬','🐳🦈🐟🐋']]};
const BMB={2:['دول','فواكه','ألوان','حيوانات','ماركات سيارات','أكلات سعودية','مدن سعودية','أشياء بالمطبخ','أسماء بنات','أسماء أولاد','رياضات','أشياء تلقونها بالمدرسة'],4:['لاعبين كورة','أندية أوروبية','ماركات ملابس وجزم','أفلام أو مسلسلات','ألعاب فيديو','مهن','مطاعم وكافيهات','خضار','دول عربية','أشياء لونها أحمر','حلويات','تطبيقات جوال'],6:['عواصم','دول إفريقيا','كلمات تنتهي بحرف الراء','كلمات أولها حرف الصاد','ممثلين','أنهار أو بحار أو محيطات','عملات','أجزاء من السيارة','أشياء أصغر من صباعكم','كلمات فيها حرف الظاء','لاعبين ما يلعبون الحين (معتزلين)','سور القرآن']};
const RCE={2:[['من 1 لين 9',9,1],['من 9 لين 1',9,-1],['من 21 لين 29',9,1,20]],4:[['من 1 لين 12',12,1],['من 12 لين 1',12,-1],['الحروف من أ لين ز',11,0]],6:[['من 1 لين 16',16,1],['من 16 لين 1',16,-1],['الأرقام الزوجية من 2 لين 32',16,2]]};
const THG=[['🐪','الجمل'],['⚽','الكورة'],['🍎','التفاحة'],['🐟','السمكة'],['🌴','النخلة'],['🎈','البالون'],['☕','القهوة'],['🔑','المفتاح'],['🚗','السيارة'],['👑','التاج'],['🍕','البيتزا'],['🕌','المسجد'],['📱','الجوال'],['✈️','الطيارة'],['🌙','الهلال'],['🎁','الهدية'],['🔨','المطرقة'],['🍌','الموزة'],['🐝','النحلة'],['🎸','القيتار'],['🚲','السيكل'],['👟','الجزمة'],['🧊','الثلج'],['🔥','النار'],['🐢','السلحفاة'],['💡','اللمبة'],['📷','الكاميرا'],['🥕','الجزرة'],['⏰','المنبه'],['🚀','الصاروخ']];
const make={
 bomb(l){return [`القنبلة: ${bag('bomb'+l,BMB[l])}`,'اللي ما انفجرت عنده','',{t:{2:20,4:17,6:14}[l]+R({2:22,4:20,6:18}[l])}]},
 race(l){const [t,n,d,o]=bag('race'+l,RCE[l]);return [`سباق الأرقام: ${t}`,'الأسرع','',{l:d===0?[...'أبتثجحخدذرز']:Array.from({length:n},(_,i)=>String(d===2?i*2+2:d>0?i+1+(o||0):n-i))}]},
 simon(l){const n={2:5,4:7,6:9}[l],sq=()=>{const a=[];while(a.length<n)a.push(R(4));return a};return [`كرّروا ${n} ألوان بنفس الترتيب`,'الأكثر','',{a:[sq(),sq()],ms:{2:620,4:520,6:430}[l]}]},
 cups(l){const n=l==6?4:3,k={2:6,4:9,6:12}[l],ms={2:560,4:400,6:330}[l],st=R(n),sw=[];let p=st,z;for(let i=0;i<k;i++){let a,b;do{a=R(n);b=R(n)}while(a>=b||sw.length&&a===z[0]&&b===z[1]);z=[a,b];sw.push(z);p=p===a?b:p===b?a:p}
  return ['الكورة تحت أي كوب؟','رقم '+(p+1),'',{n,st,sw,ms,p,s:2+k*(ms+70)/1000+.4}]},
 gone(l){const n={2:6,4:9,6:12}[l],a=mix(THG).slice(0,n);return ['وش الشي اللي اختفى؟',a[0][1],'',{a:mix(a.map(x=>x[0])),b:mix(a.slice(1).map(x=>x[0])),g:a[0][0],s:{2:5,4:6,6:7}[l]}]},
 timing(l){const n=bag('timing'+l,{2:[3,4,5,6],4:[7,8,9,10,11],6:[13,14,15,16,17,18]}[l]);return [`وقّفوا الساعة عند ${n} ${n>10?'ثانية':'ثواني'} بالضبط`,String(n),'',{n}]},
 tug(l){return [`شد الحبل: ${bag('tug'+l,TUG[l])}`,'الأسرع ضغط','',{d:{2:14,4:20,6:26}[l]}]},
 react(l){if(l==6)return ['اضغطوا إذا صار لون الكلمة نفس معناها','الأسرع','',{w:1,ms:1050}];const [t,d]=bag('react'+l,RCT[l]);return [`اضغطوا أول ما يطلع ${t}`,'الأسرع','',{t,d:[...d],ms:l==2?950:750}]},
 dots(l){const n=({2:8,4:17,6:32}[l])+R({2:8,4:14,6:22}[l]),[c,r]={2:[7,4],4:[9,5],6:[12,7]}[l],e=bag('dots',['🐪','⚽','🍎','🐟','🌴','🎈','☕','🐝','🍕','🔑','🚗','👑']);
  return [`كم ${e} طلعت لكم؟`,String(n),'حبة',{e,c,r,s:l==6?5:4,p:mix(Array.from({length:c*r},(_,i)=>i)).slice(0,n).map(i=>[i,R(31)-15,R(31)-15,R(50)-25])}]},
 stroop(l){const n={2:8,4:12,6:16}[l],w=[];while(w.length<n){const a=R(6),b=R(6);if(a!==b&&b!==w.at(-1)?.[1])w.push([a,b])}return ['اقروا لون الحبر',w.map(x=>INK[x[1]][0]).join('، '),'',{w}]},
 math(l){const r=(a,b)=>a+R(b-a+1);let t,a;
  if(l==2){if(R(2)){const x=r(17,68),y=r(14,29);t=`${x} + ${y}`;a=x+y}else{const x=r(4,9),y=r(6,9);t=`${x} × ${y}`;a=x*y}}
  else if(l==4){const x=r(6,12),y=r(6,12),z=r(11,39);t=`${x} × ${y} + ${z}`;a=x*y+z}
  else if(R(2)){const x=r(13,19),y=r(6,9),z=r(12,48);t=`${x} × ${y} − ${z}`;a=x*y-z}else{const x=r(12,25)*4,p=pick([15,25,35,75]);t=`${p}% × ${x*5}`;a=p*x*5/100}
  return [ar(t),ar(a)]},
 memory(l){const n={2:6,4:9,6:12}[l],g=mix(EMO).slice(0,n),i=R(n);return [`وش كان في الخانة ${ar(i+1)}؟`,g[i],'',{g,i,s:l==6?7:5}]},
 odd(l){const P={2:[['🍎','🍅'],['🐶','🐱'],['🌕','🍪'],['O','Q'],['M','N']],4:[['٢','٣'],['ع','غ'],['ط','ظ'],['8','B'],['E','F']],6:[['س','ش'],['ص','ض'],['٦','٩'],['C','G'],['O','0'],['W','V']]}[l];
  const [a,b]=pick(P),[c,r]={2:[8,6],4:[12,8],6:[16,10]}[l],i=R(c*r);return ['وين المختلف؟',`الصف ${ar(Math.floor(i/c)+1)}، رقم ${ar(i%c+1)} من اليمين`,'',{a,b,c,n:c*r,i}]}};

/* ===== الأصوات ===== */
let AC,muted=store.get('mute',false),tuneNodes=[];
const ac=()=>{AC??=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC};
function beep(f,t=0,d=.12,v=.15,type='triangle'){if(muted)return;try{const a=ac(),o=a.createOscillator(),g=a.createGain(),s=a.currentTime+t;o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,s);g.gain.exponentialRampToValueAtTime(.001,s+d);o.connect(g).connect(a.destination);o.start(s);o.stop(s+d+.02);return o}catch{}}
const sfx={tap(){beep(520,0,.05,.06)},tick(){beep(880,0,.05,.1,'square')},buzz(){beep(150,0,.7,.25,'sawtooth')},ok(){[523,659,784,1047].forEach((f,i)=>beep(f,i*.09,.25,.18))},no(){beep(300,0,.2);beep(210,.18,.35)},pow(){[300,450,700].forEach((f,i)=>beep(f,i*.06,.15,.16,'square'))},boom(){beep(70,0,.7,.4,'sawtooth');beep(48,.08,.9,.4,'square');beep(150,0,.12,.3,'square')},vs(){beep(110,0,.5,.3,'sawtooth');beep(82,.45,.7,.3,'sawtooth');[392,523,659].forEach((f,i)=>beep(f,.95+i*.1,.35,.16))},roll(){for(let i=0;i<26;i++)beep(120+i*3,i*.07,.06,.05+i*.006,'triangle')},win(){[523,523,523,698,880,784,698,880,1047].forEach((f,i)=>beep(f,i*.15,.3,.2))}};
const NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
/* ===== صور وأصوات ومقاطع حقيقية ===== */
const T={jpg:'image/jpeg',mp3:'audio/mpeg',mp4:'video/mp4'},blobs=new Map(),got={};let sndEl=null;
const once=(k,f)=>{if(!blobs.has(k)){const p=f();blobs.set(k,p);p.catch(()=>blobs.delete(k))}return blobs.get(k)};
const file=u=>once(u,()=>fetch('mp/'+u).then(r=>{if(!r.ok)throw 0;return r.blob()}));
// الصور والأصوات محفوظة حزم، والمقاطع كل واحد بملف
const grab=k=>once('@'+k,async()=>{const [c,i]=k.split('/'),m=window.MEDIA[c],x=m.x;let b;if(m.p){const [n,o,l]=m.p[i];b=(await file(`${c}-${n}.${x}`)).slice(o,o+l)}else b=await file(`${c}-${i}.${x}`);return got[k]=URL.createObjectURL(new Blob([b],{type:T[x]}))});
const fillImg=()=>document.querySelectorAll('img[data-m]').forEach(i=>{if(!i.src)grab(i.dataset.m).then(u=>i.src=u,()=>{i.alt='ما قدرنا نحمّل الصورة، تأكدوا من النت';i.hidden=false})});
const srcM=k=>got[k]?`src="${got[k]}"`:`data-m="${k}"`;
async function preload(){if(!S)return;const g=S.id;for(const [k,q] of Object.entries(S.qs)){if(S?.id!==g)return;if(k in S.done||!MED[cat(S.cats[k.split('-')[0]]).kind])continue;try{await grab(q[0])}catch{}}}
const credit=k=>{const [c,i]=k.split('/'),m=window.MEDIA[c].c[i];return m?`<p class="cr">${h(m[0])}، ${h(m[1])}</p>`:''};
async function playSnd(k){stopTune();const id=S?.cur;try{const u=await grab(k);if(S?.cur!==id)return;sndEl=new Audio(u);sndEl.play().catch(()=>toast('اضغطوا زر التشغيل'))}catch{toast('ما قدرنا نحمّل الصوت، تأكدوا من النت')}}
async function playVid(k){const v=$('#vid');if(!v)return;try{v.src=await grab(k);v.muted=true;v.play().catch(()=>{v.controls=true})}catch{toast('ما قدرنا نحمّل المقطع، تأكدوا من النت')}}
function pixel(p){const c=$('#pix'),im=$('#pixi');if(!c||!im?.naturalWidth)return;const W=c.width=im.naturalWidth,H=c.height=im.naturalHeight,g=c.getContext('2d'),z=Math.max(1,Math.round(W/11*p**1.7));if(z<3)return g.drawImage(im,0,0);const w=Math.max(2,Math.round(W/z)),hh=Math.max(2,Math.round(H/z)),t=document.createElement('canvas');t.width=w;t.height=hh;const q=t.getContext('2d');q.imageSmoothingQuality='high';q.drawImage(im,0,0,w,hh);g.imageSmoothingEnabled=false;g.drawImage(t,0,0,W,H)}
const vidH=()=>'<div class="ph"><video id="vid" muted loop playsinline preload="auto" aria-label="المقطع"></video></div>';
const imgH=(k,x='')=>`<div class="ph"><img ${srcM(k)} alt="الصورة">${x}</div>`;
function stopTune(){sndEl?.pause();sndEl=null;tuneNodes.forEach(o=>{try{o.stop()}catch{}});tuneNodes=[]}
function playTune({bpm,s}){stopTune();let t=.05;const a=ac();for(const k of s.split(' ')){const [n,d='1']=k.split(':'),len=d*60/bpm;if(n!=='R'){const m=NOTE[n[0]]+(n[1]=='#')+12*(+n.at(-1)+1),f=440*2**((m-69)/12);
 for(const [x,v] of [[1,.22],[2,.07],[3,.03]]){const o=a.createOscillator(),g=a.createGain(),at=a.currentTime+t;o.type='sine';o.frequency.value=f*x;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.012);g.gain.exponentialRampToValueAtTime(.001,at+Math.max(len*1.25,.35));o.connect(g).connect(a.destination);o.start(at);o.stop(at+Math.max(len*1.3,.4));tuneNodes.push(o)}}t+=len}}

/* ===== الحالة ===== */
const NOPOW={top:1,bomb:1,race:1,simon:1,cups:1,tf:1,dare:1,list:1,act:1,taboo:1,auction:1,odd:1,clues:1,close:1,stroop:1,dots:1,timing:1,tug:1,react:1};
const POWDEF=['pit','two','call'];
let prefs={s2:45,s4:60,s6:80,len:36,...store.get('prefs',{})};
let U={screen:'home',sec:-1,find:'',picks:[],names:store.get('names',['الصقور','الذيابة']),pw:store.get('pw',[POWDEF,POWDEF]).map(a=>a.filter(p=>POW[p])),first:0};
let S=null,games=store.get('games',[]);
function save(){if(!S)return;S.at=Date.now();games=[S,...games.filter(g=>g.id!==S.id)].slice(0,8);store.set('games',games);try{sessionStorage.setItem('mjd.live',U.screen==='board'||U.screen==='q'?S.id:'')}catch{}}
const sides=()=>S.len==18?[0]:[0,1];
const total=()=>S.cats.length*3*sides().length;

/* ===== البداية ===== */
const NEWC=new Set(window.NEWC||[]);
function cardHTML(c){const i=U.picks.indexOf(c.id),n=left(c.id),sel=i>=0?' s'+i%2:'';
 return `<div class="cw"><button class="card${sel}" data-a="pick:${c.id}" aria-pressed="${i>=0}"><img src="${cov(c)}" alt="" loading="lazy">${NEWC.has(c.id)&&i<0?'<i class="nw">جديدة</i>':''}<b>${h(c.name)}</b><small>${i>=0?'اختيار '+h(U.names[i%2]):n>50?'ما تخلص':n?'باقي '+(n==1?'لعبة':n==2?'لعبتين':ar(n)+' ألعاب'):'لعبتوها كلها'}</small></button>${c.rule?`<button class="how" data-a="rule:${c.id}" aria-label="شرح ${h(c.name)}"><span>؟</span></button>`:c.sec===MINE?`<button class="how" data-a="edit:${c.id}" aria-label="تعديل"><span>✎</span></button>`:''}<button class="fav ${favs.includes(c.id)?'on':''}" data-a="fav:${c.id}" aria-pressed="${favs.includes(c.id)}" aria-label="مفضلة ${h(c.name)}"><svg viewBox="0 0 24 24"><path d="m12 3 2.700 5.800 6.300.8-4.600 4.400 1.200 6.300L12 17.200 6.400 20.300l1.200-6.300L3 9.600l6.300-.8z"/></svg></button></div>`}
let favs=[...new Set(store.get('favs',[]).map(f=>JOIN[f]||f))];
const norm=s=>String(s).toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[ًٌٍَُِّْ]/g,'');
function listHTML(){const f=norm(U.find.trim()),lim=innerWidth<=620?6:innerWidth<1000?10:16;let o='';
 if(U.sec===-2&&!f)return favs.length?`<div class="grid">${allCats().filter(c=>favs.includes(c.id)).map(cardHTML).join('')}</div>`:'<p class="sub">اضغطوا النجمة على أي فئة وتلقونها هنا.</p>';
 if(U.sec===-4&&!f)return `<div class="grid">${window.NEWC.map(cat).map(cardHTML).join('')}</div>`;
 SEC.forEach((s,i)=>{if(U.sec>=0&&U.sec!==i&&!f)return;const cs=allCats().filter(c=>c.sec===i&&(U.sec!==-3||f||!(seen[c.id]?.length)&&!GEN[c.id]&&i!==MINE)&&(!f||norm(c.name).includes(f)||norm(s).includes(f)));if(i!==MINE)cs.sort((a,b)=>!left(a.id)-!left(b.id));/* اللي خلصت تنزل تحت */
  if(!cs.length&&(i!==MINE||f||U.sec===-3))return;const cut=U.sec<0&&U.sec!==-3&&!f&&cs.length>lim&&i!==MINE;
  o+=`<div class="sech"><h2 class="sec">${s}</h2>${cut?`<button data-a="sec:${i}">كلها (${cs.length})</button>`:''}</div><div class="grid">${(cut?cs.slice(0,lim):cs).map(cardHTML).join('')}${i===MINE?`<div class="cw"><button class="card" data-a="edit:"><img src="covers/74.jpg" alt=""><b>سوّوا فئة</b><small>عن أي موضوع تبونه</small></button></div>`:''}</div>`});
 return o||'<p class="sub">ما لقينا فئة بهالاسم. تقدرون تسوونها من قسم «فئاتكم».</p>'}
const packsHTML=()=>U.sec!==-1||U.find?'':`<div class="sech"><h2 class="sec">تشكيلات جاهزة</h2></div><div class="packs">${window.PACKS.map((p,i)=>`<button data-a="pack:${i}"><span>${p[2].slice(0,4).map(id=>`<img src="${cov(cat(id))}" alt="" loading="lazy">`).join('')}</span><b>${lat(p[0])}</b></button>`).join('')}</div>`;
function dockHTML(){const n=U.picks.length;const sl=t=>`<div class="slots t${t}">${[0,1,2].map(k=>{const i=k*2+t,id=U.picks[i];return id?`<button class="slot" data-a="pick:${id}" aria-label="شيل ${h(cat(id).name)}"><img src="${cov(cat(id))}" alt=""></button>`:`<div class="slot${i===n?' next':''}"></div>`}).join('')}</div>`;
 return `<div class="sadu"></div><div class="wrap">${sl(0)}${sl(1)}<p>${n<6?`دور ${h(U.names[n%2])} يختار`:'اكتملت الفئات'}</p>${n<6?`<button class="btn y" data-a="rand">عشوائي</button>`:`<button class="btn y" data-a="setup">الفريقين</button>`}</div>`}
function home(){U.screen='home';vh();clock.stop();stopTune();const g=games.find(g=>!g.end);
 app.innerHTML=`<div class="sadu"></div><div class="wrap"><header class="top"><h2 class="logo">ديربي المجلس</h2><button class="btn" data-a="guide">كيف نلعب</button><button class="btn" data-a="cup">بطولة</button><button class="btn" data-a="games">ألعابي</button><button class="btn thm" data-a="thm" aria-label="${thmL()}">${thmH(1)}</button><button class="btn" data-a="share">أرسلها</button></header>
 ${g?`<div class="resume"><b>عندكم لعبة ما خلصت: ${h(g.names[0])} ${num(g.sc[0])} ضد ${h(g.names[1])} ${num(g.sc[1])}</b><button class="btn y" data-a="load:${g.id}">كمّلوها</button></div>`:''}
 <div class="lead"><h1>${cup&&U.cup?`${h(U.names[0])} ضد ${h(U.names[1])}`:'اختاروا ست فئات'}</h1><div class="find"><input id="find" type="search" placeholder="دوّر بين ${allCats().length} فئة" value="${h(U.find)}" aria-label="دوّر على فئة"></div></div>
 <button class="hxb" data-a="hx"><i aria-hidden="true"><b>ح</b><b>ر</b><b>و</b><b>ف</b></i><span><strong>لعبة حروف</strong>اختاروا حرف، والجواب يبدأ فيه. وصّلوا طرفين اللوحة قبل الفريق الثاني</span></button>
 <nav class="chips"><button data-a="sec:-1" class="${U.sec===-1?'on':''}">الكل</button><button data-a="sec:-4" class="${U.sec===-4?'on':''}">الجديدة</button><button data-a="sec:-2" class="${U.sec===-2?'on':''}">المفضلة</button><button data-a="sec:-3" class="${U.sec===-3?'on':''}">ما لعبتوها</button>${SEC.map((s,i)=>`<button data-a="sec:${i}" class="${U.sec===i?'on':''}">${s}</button>`).join('')}</nav>
 <div id="packs">${packsHTML()}</div><main id="list">${listHTML()}</main><p class="sub" style="padding:8px 0 20px"><button class="lnk" data-a="move">انقل تقدمي لجهاز ثاني</button><button class="lnk" data-a="credits" style="margin-inline-start:18px">مصادر الصور والأصوات والمقاطع</button>${bad.length?` <button class="lnk" data-a="bads" style="margin-inline-start:18px">أسئلة بلّغتوا عنها (${bad.length})</button>`:''}</p></div><footer class="dock" id="dock">${dockHTML()}</footer>`}
function refresh(){const y=scrollY;$('#list').innerHTML=listHTML();$('#dock').innerHTML=dockHTML();scrollTo(0,y)}

/* ===== التجهيز ===== */
function setup(){U.screen='setup';scrollTo(0,0);
 const tm=t=>`<section class="team"><label for="n${t}">اسم الفريق</label><input id="n${t}" data-name="${t}" maxlength="16" value="${h(U.names[t])}"><p style="margin:14px 0 0;font-weight:700">اختاروا 3 وسائل مساعدة (${ar(U.pw[t].length)} من 3)</p><div class="pw">${Object.entries(POW).map(([k,p])=>`<button data-a="pw:${t}:${k}" class="${U.pw[t].includes(k)?'on':''}" aria-pressed="${U.pw[t].includes(k)}"><b>${IC[k]}${p.n}</b><small>${p.t}</small></button>`).join('')}</div></section>`;
 const seg=(l,k,o)=>`<div><b>${l}</b><div class="seg">${o.map(([v,n])=>`<button data-a="pref:${k}:${v}" class="${(k==='first'?U.first:prefs[k])==v?'on':''}">${n}</button>`).join('')}</div></div>`;
 app.innerHTML=`<div class="sadu"></div><div class="teams">${tm(0)}${tm(1)}</div><div class="wrap"><div class="opts">
 ${seg('طول اللعبة','len',[[36,'كاملة، 36 سؤال'],[18,'سريعة، 18 بنص الوقت']])}${seg('مين يبدأ؟','first',[[0,h(U.names[0])],[1,h(U.names[1])],[2,'قرعة']])}${LV.map(l=>seg('وقت سؤال '+l*100,'s'+l,[[30,'30 ث'],[45,'45 ث'],[60,'دقيقة'],[80,'1:20'],[120,'دقيقتين']])).join('')}</div><p style="padding:10px 0 4px">إذا خلص الوقت يروح السؤال للفريق الثاني، ومعه نص الوقت. وبالتمثيل معه 15 ثانية على 200، و20 على 400، و30 على 600.</p>
 <details class="box"><summary>قسّموا الناس على فريقين</summary><p>اكتبوا الأسماء، كل اسم بسطر.</p><textarea id="ppl" rows="4"></textarea><button class="btn" style="margin:10px 0" data-a="split">قسّمهم عشوائي</button><p id="splitOut" style="font-weight:600;padding-bottom:12px"></p></details>
 <div class="row" style="padding:20px 0 34px"><button class="btn p big" data-a="home">رجوع للفئات</button><button class="btn big" data-a="start" ${U.pw.some(p=>p.length!=3)?'disabled':''}>ابدؤوا اللعب</button></div></div>`}
function start(){U.cup||store.set('names',U.names);store.set('pw',U.pw);store.set('prefs',prefs);
 const f=U.first==2?R(2):+U.first;
 S={id:'g'+Date.now(),names:U.names.map((n,i)=>n.trim()||['الأزرق','الأحمر'][i]),cats:[...U.picks],pw:U.pw.map(a=>[...a]),used:[[],[]],turn:f,sc:[0,0],len:prefs.len,tm:{2:prefs.s2,4:prefs.s4,6:prefs.s6},qs:{},done:{},st:[{ok:0,steal:0},{ok:0,steal:0}],cur:null,undo:null,arm:null,xt:[0,0],cup:U.cup&&cup?U.cup:null};U.cup=null;
 const not=[];S.cats.forEach((id,i)=>LV.forEach(l=>{for(let s=0;s<sides().length;s++){const q=draw(id,l,1,not)[0]||draw(id,l,1)[0];if(!q)continue;if(!GEN[id]){not.push(key(q));for(const e of twins(id,q))not.push(key(e.q))}S.qs[`${i}-${l}-${s}`]=q}}));
 U.picks=[];board();preload();intro()}

/* ===== اللوحة ===== */
const plate=t=>`<button class="plate t${t} ${S.turn===t?'on':''}" data-a="score" aria-label="تعديل النقاط"><span>${h(S.names[t])}${S.turn===t?`<small>دوركم${S.xt?.[t]?`، <bdi dir="ltr">${S.xt[t]>0?'+':'−'}${ar(Math.abs(S.xt[t]))}</bdi> ث`:''}</small>`:''}</span><b>${num(S.sc[t])}</b></button>`;
function board(){U.screen='board';S.cur=null;clock.stop();stopTune();save();
 if(Object.keys(S.done).length>=total())return finish();
 const t=S.turn,av=S.pw[t].filter(p=>!S.used[t].includes(p));
 app.innerHTML=`<div class="board"><div class="sadu"></div><div class="score">${plate(0)}${plate(1)}</div><div class="cats">${S.cats.map((id,i)=>{const c=cat(id),col=s=>`<div class="col">${LV.map(l=>{const k=`${i}-${l}-${s}`,w=S.done[k];return `<button class="cell ${w===undefined?'':w<0?'wn':'w'+w}" ${w===undefined?`data-a="open:${k}"`:'disabled'} aria-label="${h(c.name)} ${ar(l*100)}">${ar(l*100)}</button>`}).join('')}</div>`;
  const face=`<div class="face"><img src="${cov(c)}" alt=""><b>${h(c.name)}</b></div>`;return S.len==18?`<div class="cat one">${face}${col(0)}</div>`:`<div class="cat">${col(0)}${face}${col(1)}</div>`}).join('')}</div>
 <div class="bar">${av.filter(p=>POW[p].pre).map(p=>p==='wheel'?`<button class="chip" data-a="wheel" aria-label="عجلة الحظ">${IC.wheel}<span>العجلة</span></button>`:`<button class="chip ${S.arm===p?'on':''}" data-a="arm:${p}" aria-label="شغّلوا ${POW[p].n}" aria-pressed="${S.arm===p}">${IC[p]}${POW[p].n+(S.arm===p?' شغّالة':'')}</button>`).join('')||`<b>${h(S.names[t])}، اختاروا سؤالكم</b>`}<span class="sp"></span>${S.undo?`<button class="chip ic" data-a="undo" aria-label="تراجع">${IC.undo}</button>`:''}<button class="chip" data-a="quit">إنهاء اللعبة</button>${tools()}</div></div>`}
const quit=()=>{const n=Object.keys(S.done).length,[a,b]=S.sc;sheet(`<h2>تنهون اللعبة؟</h2><p>لعبتوا ${ar(n)} من ${ar(total())} سؤال. ${a===b?'النتيجة تعادل':h(S.names[a>b?0:1])+' متقدمين'}، ${ar(Math.max(a,b))} مقابل ${ar(Math.min(a,b))}.</p><button class="btn y" data-a="finish">أعلنوا الفايز الحين</button><button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="home">احفظوها ونكمّلها بعدين</button><button class="btn" data-a="close">كمّلوا اللعب</button>`)};
// الوضع الداكن: يتحفظ مع إعدادات اللعبة على الجهاز
const thmH=t=>(prefs.dark?IC.sun:IC.moon)+(t?(prefs.dark?'فاتح':'داكن'):''),thmL=()=>prefs.dark?'الوضع الفاتح':'الوضع الداكن';
document.documentElement.classList.toggle('dk',!!prefs.dark);
const tools=()=>`<button class="chip ic" data-a="thm" aria-label="${thmL()}">${thmH()}</button><button class="chip ic" data-a="mute" aria-label="الصوت">${muted?IC.mute:IC.snd}</button><button class="chip ic" data-a="full" aria-label="ملء الشاشة">${IC.full}</button><button class="chip ic" data-a="home" aria-label="الرئيسية">${IC.home}</button>`;

/* ===== عجلة الحظ: آخر رقم هو الفرصة من 100، وحجم الخانة على قدها ===== */
const WH=[['+200','لكم','g',200,0,14],['−400','عليكم','r',-400,0,5],['وسيلة','ترجع','g','p',0,12],['−200','عليكم','r',-200,0,14],['+600','لكم','y',600,0,2],['−10','ثواني','r','t',-10,11],['+400','لكم','g',400,0,7],['+200','للخصم','r',0,200,8],['+15','ثانية','g','t',15,11],['−600','عليكم','k',-600,0,2],['هاردلك','ولا شي','n','n',0,14]];
const WHD=(()=>{let a=-WH[0][5]*1.8;return WH.map(w=>{const d=w[5]*3.6,o={a,m:a+d/2,d};a+=d;return o})})();
const wheelSvg=()=>`<svg class="whl" viewBox="-106 -114 212 220" aria-hidden="true"><circle r="104" fill="var(--ink)"/><g id="whg">${WH.map(([a,b,c],i)=>{const {a:s0,m,d}=WHD[i],p=t=>{t=(t-90)*Math.PI/180;return (99*Math.cos(t)).toFixed(1)+' '+(99*Math.sin(t)).toFixed(1)},ltr=/\d/.test(a)?'ltr':'rtl';
 return `<path class="${c}" d="M0 0L${p(s0)}A99 99 0 0 1 ${p(s0+d)}Z"/><g class="${c}" transform="rotate(${m.toFixed(2)})">${d>40?`<text y="-69" class="a" direction="${ltr}">${a}</text><text y="-54" direction="rtl">${b}</text>`:`<g transform="rotate(90)"><text x="${d<15?-72:-76}" y="${d<15?4:6.500}" class="a ${d<15?'s':'m'}" direction="${ltr}">${a}</text>${d<15?'':`<text x="-40" y="3.500" class="s2" direction="rtl">${b}</text>`}</g>`}</g>`}).join('')}</g><circle r="15" fill="var(--ink)"/><circle r="6" fill="var(--sun)"/><path d="M-12-113h24L0-90z" fill="var(--sun)" stroke="var(--ink)" stroke-width="4" stroke-linejoin="round"/></svg>`;
const hasWh=t=>S?.pw[t].includes('wheel')&&!S.used[t].includes('wheel');
const wheelS=()=>{if(!S||!hasWh(S.turn)||U.screen!=='board')return;sheet(`<div class="whs"><div>${wheelSvg()}</div><div class="whb" id="whb" role="status"><h2>عجلة الحظ</h2><p>لفة وحدة بس. الخانة الأصغر فرصتها أقل، وبعدها تختارون سؤالكم عادي.</p><button class="btn y big" data-a="spin">لفّوها</button><button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="close">مو الحين</button></div></div>`)};
let whBusy=false;
function spin(){const t=S.turn,g=S;if(whBusy||!hasWh(t))return;let i=0,rn=Math.random()*100;while(i<WH.length-1&&(rn-=WH[i][5])>=0)i++;const [,,c,a,b]=WH[i],good=c==='g'||c==='y',was=[...S.sc],d=[0,0];let msg;
 S.used[t].push('wheel');
 if(a==='t'){(S.xt??=[0,0])[t]=b;msg=b>0?'سؤالكم الجاي معه 15 ثانية زيادة':'سؤالكم الجاي ينقص وقته 10 ثواني'}
 else if(a==='p'){const l=S.used[t].filter(p=>p!=='wheel');if(l.length){const p=pick(l);S.used[t]=S.used[t].filter(x=>x!==p);msg=`رجعت لكم وسيلة «${POW[p].n}»`}else{d[t]=200;msg='ما استخدمتوا ولا وسيلة، فخذوا 200 بدالها'}}
 else if(a==='n')msg='ما كسبتوا ولا خسرتوا شي';
 else{d[t]=a;d[1-t]=b;msg=b?`${b} نقطة راحت لفريق ${h(S.names[1-t])}`:a>0?`كسبتوا ${a} نقطة`:`راحت عليكم ${-a} نقطة`}
 d.forEach((v,k)=>{S.sc[k]+=v;if(S.undo)S.undo.sc[k]+=v});save();
 const end=2160-WHD[i].m+(Math.random()-.5)*WHD[i].d*.7,ms=window.__fast||matchMedia('(prefers-reduced-motion:reduce)').matches?0:4200,G=$('#whg'),bx=$('#whb'),s0=performance.now();let last=0;whBusy=true;
 bx.innerHTML='<h2>تلف...</h2>';
 const f=n=>{if(!G.isConnected)return;const p=ms?Math.min(1,(n-s0)/ms):1,v=end*(1-(1-p)**4),u=(360-v%360+360-WHD[0].a)%360,k=WHD.findIndex(w=>u<w.a-WHD[0].a+w.d);G.setAttribute('transform',`rotate(${v.toFixed(2)})`);if(k!==last){last=k;p<1&&beep(700,0,.03,.07,'square')}if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f);
 setTimeout(()=>{whBusy=false;if(S!==g)return;if(U.screen==='board'){board();countUp(was)}good?sfx.ok():sfx.no();if(bx.isConnected){G.setAttribute('transform',`rotate(${end})`);bx.innerHTML=`<h2>${good?(a===600?'يا سلام!':'حظكم حلو'):a==='n'?'هاردلك':'حظ أوفر'}</h2><p class="whr ${good?'up':a==='n'?'':'dn'}">${msg}</p><button class="btn y big" data-a="whok">اختاروا سؤالكم</button>`;bx.querySelector('button').focus({preventScroll:true})}else toast(msg)},ms+150)}

/* ===== المؤقت ===== */
const clock={left:0,max:1,id:0,end:0,on:false,
 start(s,cb){this.stop();this.max=this.left=s;this.cb=cb;this.run()},
 run(){if(this.on||this.left<=0)return;this.on=true;this.end=performance.now()+this.left*1000;let last=Math.ceil(this.left);this.id=setInterval(()=>{this.left=Math.max(0,(this.end-performance.now())/1000);const c=Math.ceil(this.left);if(c!==last){last=c;if(c<=5&&c>0)sfx.tick();if(S?.cur)S.cur.left=c}this.show();if(this.left<=0){this.stop();sfx.buzz();this.cb?.()}},100);this.show()},
 stop(){clearInterval(this.id);this.on=false},
 show(){const e=$('#clk');if(!e)return;e.textContent=ar(Math.ceil(this.left));e.classList.toggle('hot',this.left<=10&&this.on);const rv=S?.cur&&(S.cur.side===S.turn&&!S.cur.trap?.4+.6*this.left/this.max:.4*this.left/this.max);if($('#pix')&&(this.pv??9)!==Math.round(rv*60)){this.pv=Math.round(rv*60);pixel(rv)}const tl=document.querySelectorAll('#til i');tl.forEach((e,i)=>e.classList.toggle('off',+e.dataset.n>=Math.ceil(rv*tl.length)));const zr=$('#zr');if(zr)zr.style.transform=`scale(${1+(zr.dataset.k-1)*rv**1.5})`;const b=$('#tl');if(b)b.style.width=this.left/this.max*100+'%';document.querySelectorAll('#clu .hid').forEach((c,i,a)=>{if(this.on&&this.left/this.max<=1-(4-a.length)*.2&&i===0)nextClue()});const z=$('#zoom');if(z&&z.dataset.k){const p=this.left/this.max;z.style.transform=`translate(${z.dataset.x*p}%,${z.dataset.y*p}%) scale(${1+(z.dataset.k-1)*p})`}}};

/* ===== السؤال ===== */
const SHARED={top:1,bomb:1,race:1,simon:1,odd:1,clues:1,close:1,dots:1,timing:1,tug:1,react:1};
const READY={top:1,bomb:1,race:1,simon:1,cups:1,gone:1,dots:1,timing:1,tug:1,react:1,sound:1,video:1,stroop:1,clues:1,dare:1,act:1,taboo:1,memory:1,odd:1,auction:1,count:1,math:1,tune:1};
const cur=()=>{const c=S.cur,[i,l,s]=c.k.split('-');return {...c,cat:cat(S.cats[i]),l:+l,pts:l*100,q:S.qs[c.k]}};
function open_(k){const [i,l]=k.split('-'),c=cat(S.cats[i]);if(S.arm&&c.kind==='top')/* المجموع هناك كبير، فما نضاعفه ولا نخصمه */{toast(`${POW[S.arm].n} ما ${S.arm==='dbl'?'يشتغل':'تشتغل'} بتوب 10، رجّعناها لكم`);S.arm=null}if(S.arm){S.used[S.turn].push(S.arm);sfx.pow()}else sfx.tap();
 S.cur={k,side:S.turn,arm:S.arm,phase:READY[c.kind]?'ready':'ask',bid:5,xt:S.xt?.[S.turn]||0};if(S.xt)S.xt[S.turn]=0;S.arm=null;mark(c.id,S.qs[k]);if(c.kind==='order'||c.kind==='scramble')S.cur.sh=shuf(S.qs[k],c.kind);
 if(S.cur.phase==='ask')go();else show()}
const shuf=(q,k)=>{const a=k==='scramble'?[...q[0]]:q[1].split(' > ');let m;do m=mix(a);while(m.join()===a.join());return m};
const T1=()=>S.tm?.[S.cur.k.split('-')[1]]||S.t1||60,T2=()=>Math.max(15,Math.round(T1()/2));
const nextClue=()=>{const a=document.querySelectorAll('#clu .hid');if(!a.length)return;a[0].classList.remove('hid');sfx.tap();S.cur.cl=5-a.length;save();if(a.length===1)$('#hnt')?.remove()};
// بالتمثيل: إذا خلص وقت الفريق الأول، الثاني معه ثواني على قد السؤال
const T3=()=>({2:15,4:20,6:30})[S.cur.k.split('-')[1]];
const times=k=>k==='math'?[Math.max(20,Math.round(T1()/2)),15]:k==='act'?[75,T3()]:k==='taboo'?[75,0]:k==='count'?[30,20]:k==='auction'?[45,0]:k==='list'?[Math.max(45,T1()),30]:k==='tf'?[Math.min(30,T1()),0]:k==='dare'?[60,0]:k==='order'||k==='scramble'||k==='rebus'?[T1()+15,T2()]:SHARED[k]?[Math.max(k==='clues'?45:30,T1()),0]:k==='stroop'?[25,0]:[T1(),T2()];
const own=x=>Math.max(10,times(x.cat.kind)[0]+(x.xt||0));
function go(){const x=cur();S.cur.phase='ask';if(GAME[x.cat.kind]){delete S.cur.who;delete S.cur.g;clock.stop();show();save();return PLAY[x.cat.kind](x)}show();save();
 if(x.cat.kind==='tune')playTune(x.q[3]);if(x.cat.kind==='sound')playSnd(x.q[0]);clock.start(own(x),timeUp);if(x.xt)toast(x.xt>0?'معكم 15 ثانية زيادة':'وقتكم أقل بـ10 ثواني')}
function timeUp(){const x=cur(),t2=times(x.cat.kind)[1];if(S.cur.phase!=='ask')return;if(x.cat.kind==='order'&&!x.call&&x.od?.[x.side]?.length===x.sh.length)return ordLock();if(x.call){delete S.cur.call;S.cur.left2?clock.start(S.cur.left2,timeUp):0;show();return}
 if(x.side===S.turn&&t2&&!x.trap)pass();else toast('خلص الوقت')}
function ordPick(i){const c=S.cur,a=(c.od??={})[c.side]??=[],n=a.indexOf(+i);n<0?a.push(+i):a.splice(n,1);sfx.tap();show();save()}
function ordLock(){const x=cur(),s=x.side,mine=(x.od?.[s]||[]).map(i=>x.sh[i]);if(mine.length!==x.sh.length)return;(S.cur.tr??={})[s]=mine;
 if(mine.join()===x.q[1].split(' > ').join()){S.cur.who=s;reveal();toast('ترتيب صحيح');return}
 sfx.no();if(x.two&&s===S.turn&&!x.two2){S.cur.two2=1;S.cur.od[s]=[];show();save();return toast('مو صحيح، باقي لكم محاولة')}
 if(s===S.turn&&!x.trap){pass();return toast('مو صحيح، الفرصة عند '+S.names[1-s])}
 S.cur.who=-1;reveal()}
function pass(){const x=cur();S.cur.side=1-S.turn;show();toast('الفرصة عند '+S.names[S.cur.side]);clock.start(times(x.cat.kind)[1]||T2(),timeUp);save()}
const noDots=s=>[...s].map((c,i,a)=>{const n=a[i+1],end=!n||n===' ';return {'ب':'ٮ','ت':'ٮ','ث':'ٮ','ن':end?'ں':'ٮ','ي':end?'ى':'ٮ','ئ':'ٮ','ج':'ح','خ':'ح','ذ':'د','ز':'ر','ش':'س','ض':'ص','ظ':'ط','غ':'ع','ف':'ڡ','ق':end?'ٯ':'ڡ','ة':'ه','أ':'ا','إ':'ا','آ':'ا','ؤ':'و'}[c]||c}).join('');
const pitchF=(q,ans)=>`<div class="pitch fx${ans?' nm':''}" dir="ltr">${q[3].map(r=>`<div>${[...r].reverse().map(([c,n])=>`<span dir="rtl"><i>${window.XF[c]}</i>${ans?h(n):''}</span>`).join('')}</div>`).join('')}</div>`;
const pitch=(q,ans)=>`<div class="pitch" dir="ltr">${q[3].map(r=>`<div>${[...r].reverse().map(n=>`<span dir="rtl" class="${n==='؟'?'x':''}">${n==='؟'?(ans?h(q[1]):'مين؟'):h(n)}</span>`).join('')}</div>`).join('')}</div>`;
const memG=(m,mode)=>`<div class="mem" style="grid-template-columns:repeat(${m.g.length==6?3:m.g.length==9?3:4},auto)">${m.g.map((e,i)=>mode==='show'||mode==='ans'?`<span class="${mode==='ans'&&i===m.i?'hit':''}">${e}</span>`:`<span class="n">${ar(i+1)}</span>`).join('')}</div>`;
const oddG=(o,ans)=>{const f=`min(calc(76vw / ${o.c}),calc(${ans?34:54}vh / ${o.n/o.c}))`;return `<div class="odd" style="grid-template-columns:repeat(${o.c},${f});font-size:calc(${f} * .72)">${Array.from({length:o.n},(_,i)=>`<span class="${ans&&i===o.i?'hit':''}">${i===o.i?o.b:o.a}</span>`).join('')}</div>`};
const gsH=x=>`<div class="row gs">${[0,1].map(i=>`<label class="t${i}">${h(S.names[i])}<input data-g="${i}" inputmode="decimal" autocomplete="off" value="${h(x.g?.[i]??'')}"></label>`).join('')}</div>`;
/* العلم الصحيح: أربع نسخ وألوان ثلاثة منها متبدّلة */
const recol=(c,m)=>window.FLAGS[c].replace(/#(?:[0-9a-f]{6}|[0-9a-f]{3})\b/gi,x=>m?.[x.toLowerCase()]||x);
const fourF=(q,ans)=>`<div class="fp">${q[3].v.map((m,i)=>`<span class="${ans?(m?'no':'yes'):''}"><i>${recol(q[3].c,m)}</i><b>${ar(i+1)}</b></span>`).join('')}</div>`;
const dotsH=(m,s)=>`<div class="dots ${s||''}" style="grid-template-columns:repeat(${m.c},1fr);aspect-ratio:${m.c}/${m.r};--c:${m.c}">${Array.from({length:m.c*m.r},(_,i)=>{const p=m.p.find(p=>p[0]===i);return `<span>${p?`<i style="transform:translate(${p[1]}%,${p[2]}%) rotate(${p[3]}deg)">${m.e}</i>`:''}</span>`}).join('')}</div>`;
/* ===== ألعاب الشاشة: توقيت، شد الحبل، أسرع يد ===== */
const secs=v=>v.toFixed(2);
const gameH=x=>x.cat.kind==='top'?topH(x):x.cat.kind==='simon'?`<p class="sub" id="gs"></p><div class="sim" id="sm">${[0,1,2,3].map(i=>`<button class="p${i}" data-p="${i}" aria-label="${['أزرق','أحمر','أصفر','أخضر'][i]}"></button>`).join('')}</div><button class="btn y big smb" id="tb"></button>`:x.cat.kind==='race'?`<div class="duel rcd" id="du">${[0,1].map(t=>{const L=x.q[3].l;return `<div class="hf t${t}" data-h="${t}"><b>${h(S.names[t])}</b><div class="rcg n${L.length>12?16:L.length>9?12:9}">${mix(L).map(v=>`<button data-v="${v}">${v}</button>`).join('')}</div></div>${t?'':`<div class="mid"><p class="gi">${h(x.q[0].replace('سباق الأرقام: ',''))}</p><div id="gm" role="status"></div></div>`}`}).join('')}</div>`:x.cat.kind==='timing'?`<p class="sub" id="gs">${h(x.q[0])}</p><div class="tmr" id="td">0.00</div><button class="btn y big tmb" id="tb"></button>`
 :`<div class="duel" id="du"><button class="hf t0" data-h="0"><b>${h(S.names[0])}</b><small></small></button><div class="mid"><p class="gi">${h(x.q[0].replace(/^(شد الحبل|القنبلة): /,''))}</p><div id="gm" role="status"></div>${x.cat.kind==='tug'?'<div class="rope" aria-hidden="true"><i id="rp"></i></div>':''}</div><button class="hf t1" data-h="1"><b>${h(S.names[1])}</b><small></small></button></div>`;
/* توب 10: كل فريق يكتب جواب واحد، والمركز يحدد النقاط. القائمة 13 مركز، وآخر ثلاثة بالسالب */
const TPL=x=>x.q[1].split('؛').map(s=>s.split('/')),TPS=30,TPX=3,tpV=i=>i<10?(i+1)*100:-(i-8)*100;
const tpK=s=>norm(lat(s)).replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/ـ/g,'').replace(/[^ء-يa-z0-9 ]+/g,' ').trim().split(/ +/).map(w=>w.length>3?w.replace(/^ال/,''):w).join('');
const lev=(a,b)=>{let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]};
/* يتسامح مع غلط حرف أو حرفين بالكتابة، والمطابق تمامًا أول */
let tpN=null;const tpKnown=k=>(tpN??=new Set([...LV.flatMap(l=>window.BANK.flag[l].map(q=>tpK(q[1]))),...LV.flatMap(l=>window.BANK.listtop[l].flatMap(q=>q[1].split(/[؛\/]/).map(tpK)))])).has(k);
function tpFind(L,g){const k=tpK(g);if(!k)return -1;const kn=tpKnown(k);let b=[99,-1];/* اسمين بنفس القرب: نرجّع -2 ونطلب منهم يوضحون بدل ما نخمّن */L.forEach((al,i)=>{for(const a of al){const t=tpK(a),n=Math.min(k.length,t.length),d=k===t?0:kn||n<4||/\d/.test(k+t)?99:lev(k,t);if(d<=(n>=8?2:n>=4?1:0)){if(d<b[0]||d===b[0]&&!d&&a===al[0]&&!b[2])b=[d,i,!d&&a===al[0]];else if(d===b[0]&&b[1]!==i&&!b[2])b[1]=-2}}});return b[1]}
/* f: مين جاب كل مركز، s: السترايكات، o: مين اكتفى، w: الأجوبة اللي برا القائمة */
const tpN0=t=>({f:{},s:[0,0],o:[0,0],w:[[],[]],t}),tpO=x=>x.tp?.s?x.tp:tpN0(S.turn),tpGot=(tp,t)=>Object.keys(tp.f).filter(i=>tp.f[i]===t).map(Number),tpAll3=(tp,t)=>[10,11,12].every(i=>tp.f[i]===t),
 /* اللي يجمع 11 و12 و13 كلها ياخذ 500 بدال الخصم */tpSum=(tp,t)=>{const b=tpAll3(tp,t);return tpGot(tp,t).reduce((n,i)=>n+(b&&i>9?0:tpV(i)),b?500:0)};
const tpBar=tp=>[0,1].map(t=>`<div class="t${t} ${tp.t===t?'on':''} ${tp.s[t]>=TPX||tp.o[t]?'out':''}"><b>${h(S.names[t])}</b><span dir="ltr">${num(tpSum(tp,t))}</span><i role="img" aria-label="${tp.s[t]} من ${TPX} سترايك">${Array.from({length:TPX},(_,i)=>`<u class="${i<tp.s[t]?'x':''}">✕</u>`).join('')}</i></div>`).join('');
const tpRows=(x,an)=>{const tp=tpO(x),e=an?'button':'span';return TPL(x).map((al,i)=>{const t=tp.f[i]??-1;return `<${e} class="${t>=0?'w'+t:''} ${i>9?'mn':''}" ${an?`style="--d:${(12-i)*.13}s" data-a="tpfix:${i}"`:''} data-i="${i}"><bdi>${i+1}</bdi><em dir="auto">${t>=0||an?h(al[0]):''}</em><small>${num(tpV(i))}</small></${e}>`}).join('')};
const topH=x=>`<div class="tp"><h2 class="tpq">${h(x.q[0])}</h2><form class="tpf" id="tpf" autocomplete="off"><input id="tpi" type="text" enterkeyhint="send" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="40" aria-label="اكتبوا جوابكم"><button class="btn y" type="submit">ثبّتوه</button><button class="btn p" type="button" id="tpt" aria-label="الوقت، اضغطوا توقفونه"></button></form><div class="tps" id="tps">${tpBar(tpO(x))}</div><p class="tpm" id="tpm" role="status"></p><div class="tpl">${tpRows(x)}</div></div>`;
const cupsH=(m,ph)=>`<div class="cups" id="cps" style="--n:${m.n}">${Array.from({length:m.n},(_,i)=>`<span style="--i:${i}" class="${ph==='ans'&&i===m.p?'up':''}">${ph==='ans'?(i===m.p?'<em></em>':''):ph==='mem'&&i===m.st?'<em></em>':''}<i></i>${ph==='mem'?'':`<b>${i+1}</b>`}</span>`).join('')}</div>`;
function cupsRun(x){const m=x.q[3],bx=$('#cps');if(!bx)return;const sp=[...bx.children],cur0=S.cur,ok=()=>S?.cur===cur0&&S.cur.phase==='mem'&&bx.isConnected;const at=[...sp];sp[m.st].classList.add('up');bx.style.setProperty('--ms',m.ms+'ms');
 setTimeout(()=>ok()&&sp[m.st].classList.remove('up'),1200);m.sw.forEach(([a,b],i)=>setTimeout(()=>{if(!ok())return;const p=at[a],q=at[b];p.style.setProperty('--i',b);q.style.setProperty('--i',a);p.style.zIndex=2;q.style.zIndex=1;[at[a],at[b]]=[q,p];beep(300+i*18,0,.04,.05)},1800+i*(m.ms+70)))}
const goneH=(a,g)=>`<div class="gone n${a.length>9?12:a.length>6?9:6}">${a.map(e=>`<i class="${g?(e===g?'yes':'no'):''}">${e}</i>`).join('')}</div>`;
const live=x=>()=>S?.cur&&S.cur.k===x.k&&S.cur.phase==='ask'&&U.screen==='q';
const gameEnd=(x,w)=>{if(w===null)delete S.cur.who;else S.cur.who=w;setTimeout(()=>live(x)()&&reveal(),window.__fast?0:650)};
const onHalf=f=>document.querySelectorAll('.hf').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();f(+b.dataset.h,b)})});
const count3=(ok,cb)=>{const g=$('#gm');let n=3;const t=()=>{if(!ok()||!g.isConnected)return;if(!n){g.textContent='يلا!';sfx.ok();return cb()}g.textContent=n--;sfx.tick();setTimeout(t,window.__fast?5:800)};t()};
const PLAY={
 top(x){const ok=live(x),keep=()=>{if(ok()&&f.isConnected){tp.l=Math.max(1,Math.ceil(left));save()}else removeEventListener('pagehide',keep)},L=TPL(x);if(!S.cur.tp?.s)S.cur.tp=tpN0(S.turn);const tp=S.cur.tp,f=$('#tpf'),inp=$('#tpi'),bt=$('#tpt'),ms=$('#tpm'),fast=window.__fast||matchMedia('(prefers-reduced-motion:reduce)').matches;let left=tp.l||TPS,id=0,end=0,busy=false;delete tp.l;addEventListener('pagehide',keep);
  const here=()=>ok()&&f.isConnected,rows=[...document.querySelectorAll('.tpl>*')],say=(m,c='')=>{ms.className='tpm '+c;ms.textContent=m},out=t=>tp.s[t]>=TPX||tp.o[t],bar=()=>{$('#tps').innerHTML=tpBar(tp)};
  const put=()=>{document.querySelector('.q').className='q gmq t'+tp.t;inp.placeholder=`جواب ${S.names[tp.t]}`;bar()};
  const run=()=>{clearInterval(id);busy=false;inp.disabled=false;end=performance.now()+left*1000;bt.textContent=Math.ceil(left);id=setInterval(()=>{if(!here())return clearInterval(id);const w=Math.ceil(left);left=Math.max(0,(end-performance.now())/1000);const n=Math.ceil(left);bt.textContent=n;bt.classList.toggle('hot',n<=10);if(n!==w&&n<=5&&n)sfx.tick();/* الوقت ينبّه بس، وهم اللي يثبّتون أو يحوّلون الدور */if(!left){clearInterval(id);id=0;sfx.buzz();navigator.vibrate?.(200);say('خلص الوقت! ثبّتوا جوابكم أو حوّلوا الدور','bad')}},200)};
  const over=()=>out(0)&&out(1)||Object.keys(tp.f).length===L.length,stop=()=>{clearInterval(id);id=0;busy=true;inp.disabled=true};
  /* الدور يروح للفريق الثاني، إلا إذا طلع من القائمة */const next=()=>{if(over()){stop();S.cur.g=1;save();return gameEnd(x,null)}if(!out(1-tp.t))tp.t=1-tp.t;left=TPS;put();save();run();if(!window.__fast)inp.focus({preventScroll:true})};
  const lock=g=>{const t=tp.t,i=g?tpFind(L,g):-1;if(i===-2){inp.select();return say(`«${g}» تجي على أكثر من واحد، كمّلوا الاسم`)}if(i>=0&&tp.f[i]!==undefined){inp.value='';return say(`«${L[i][0]}» انقالت، هاتوا غيرها`)}
   stop();inp.value='';if(g)say(`«${g}»...`);
   const fin=()=>{if(!here())return;rows.forEach(r=>r.classList.remove('sc'));if(i>=0){tp.f[i]=t;const v=tpV(i),r=rows[i],b=i>9&&tpAll3(tp,t);r.classList.add('w'+t,'nw2');r.querySelector('em').textContent=L[i][0];say(b?`${S.names[t]} جمعوا 11 و12 و13! 500 نقطة بدال الخصم`:`${L[i][0]} بالمركز ${i+1}، ${v>0?`${v} نقطة ${li(S.names[t])}`:`ناقص ${-v} على ${S.names[t]}`}`,v>0||b?'good':'bad');sfx[v>0||b?'ok':'no']()}
     else{const n=++tp.s[t];if(g)tp.w[t].push(g);sfx.buzz();navigator.vibrate?.(200);say(`${g?`«${g}» برا القائمة`:`${S.names[t]} حوّلوا الدور`}، سترايك ${n} على ${S.names[t]}${n>=TPX?' وطلعوا':''}`,'bad');if(!fast){const X=document.createElement('div');X.className='tpX';X.textContent='✕'.repeat(n);X.setAttribute('aria-hidden','true');document.querySelector('.tp').append(X);setTimeout(()=>X.remove(),1000)}}
     bar();save();setTimeout(()=>here()&&next(),fast?0:i>=0?1500:1300)};
   if(fast||!g)return fin();let n=0;const st=()=>{if(!here())return;rows.forEach((r,j)=>r.classList.toggle('sc',j===n));const dz=n>9,Q=document.querySelector('.q');Q.classList.toggle('dz',dz);if(dz){say('منطقة الخطر!','bad');beep(n%2?170:230,0,.3,.22,'sawtooth');navigator.vibrate?.(60)}else beep(340+n*45,0,.05,.08,'square');if(n===i)return setTimeout(()=>{fin();if(dz&&here()){sfx.boom();Q.classList.add('hit');navigator.vibrate?.([120,60,200])}setTimeout(()=>Q.classList.remove('dz','hit'),1000)},dz?600:350);n++;/* وقفة عند العاشر: يا برا القائمة يا منطقة الخطر */setTimeout(i<0&&n===10?fin:st,n===10?750:dz?420:80)};st()};
  f.addEventListener('submit',e=>{e.preventDefault();const g=inp.value.trim();if(busy||!here()||!g)return;if(!id&&left)return say('شغّلوا الوقت أول');lock(g)});
  $('#tpx').addEventListener('click',()=>{if(!busy&&here())lock('')});
  $('#tpe').addEventListener('click',()=>{if(busy||!here())return;tp.o[tp.t]=1;sfx.tap();say(`${S.names[tp.t]} اكتفوا باللي جابوه`);stop();bar();save();setTimeout(()=>here()&&next(),fast?0:900)});
  bt.addEventListener('click',()=>{if(busy||!here()||!left)return;if(id){clearInterval(id);id=0;bt.innerHTML=IC.go;say('الوقت موقّف')}else{run();say('')}});
  if(over())return next();if(out(tp.t)){tp.t=1-tp.t;left=TPS}put();run();if(!window.__fast)inp.focus({preventScroll:true})},
 bomb(x){const ok=live(x),gm=$('#gm'),hs=[...document.querySelectorAll('.hf')],n=[0,0];let w=S.turn,on=false,lk=0;gm.classList.add('bm');
  const put=()=>hs.forEach((e,i)=>{e.classList.toggle('off',i!==w);e.querySelector('small').textContent=i===w&&on?'قولوا واضغطوا':''});put();
  const boom=()=>{if(!ok()||!on)return;on=false;gm.textContent='💥';sfx.buzz();navigator.vibrate?.(400);hs[w].querySelector('small').textContent='انفجرت عندكم!';S.cur.g=[...n];const v=1-w;setTimeout(()=>ok()&&gameEnd(x,v),window.__fast?0:900)};
  onHalf((t,b)=>{if(!on||!ok()||t!==w||performance.now()<lk)return;n[w]++;w=1-w;lk=performance.now()+350;sfx.tap();put()});
  count3(ok,()=>{on=true;gm.textContent='💣';put();const tk=()=>{if(!ok()||!on||!gm.isConnected)return;beep(700,0,.03,.07,'square');setTimeout(tk,620)};tk();setTimeout(boom,window.__fast?20:x.q[3].t*1000)})},
 race(x){const ok=live(x),L=x.q[3].l,at=[0,0],lk=[0,0],gm=$('#gm');let on=false;
  document.querySelectorAll('.rcg button').forEach(b=>b.addEventListener('pointerdown',e=>{e.preventDefault();const t=+b.closest('.hf').dataset.h,now=performance.now();if(!on||!ok()||now<lk[t]||b.classList.contains('hit'))return;
   if(b.dataset.v===L[at[t]]){b.classList.add('hit');at[t]++;beep(500+at[t]*30,0,.04,.07);if(at[t]===L.length){on=false;S.cur.g=[...at];gm.textContent=`${S.names[t]}!`;sfx.ok();gameEnd(x,t)}}else{lk[t]=now+600;b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad');sfx.no()}}));
  document.querySelector('.rcd').classList.add('wait');count3(ok,()=>{on=true;document.querySelector('.rcd')?.classList.remove('wait')})},
 simon(x){const ok=live(x),m=x.q[3],P=[...document.querySelectorAll('.sim button')],b=$('#tb'),gs=$('#gs'),g=[null,null],TN=[330,392,494,587];let t=S.turn,i=0,st='idle';
  const fl=(k,d)=>{P[k].classList.add('lit');beep(TN[k],0,.22,.16,'triangle');setTimeout(()=>P[k].classList.remove('lit'),d)};
  const pre=()=>{st='idle';i=0;b.style.visibility='';b.className='btn big smb '+(t?'r':'b');b.textContent=`${S.names[t]}، ورّونا الترتيب`;gs.textContent=g[1-t]===null?x.q[0]:`${S.names[1-t]} جابوا ${g[1-t]}. دور ${S.names[t]}، وترتيبكم غير`};
  const done=()=>{g[t]=i;st='end';if(g[1-t]===null){setTimeout(()=>{if(ok()){t=1-t;pre()}},window.__fast?0:900)}else{S.cur.g=[...g];gameEnd(x,g[0]===g[1]?null:g[0]>g[1]?0:1)}};
  b.addEventListener('click',()=>{if(st!=='idle'||!ok())return;st='show';b.style.visibility='hidden';gs.textContent='ركّزوا';m.a[t].forEach((k,j)=>setTimeout(()=>ok()&&gs.isConnected&&fl(k,m.ms*.6),500+j*m.ms));setTimeout(()=>{if(ok()&&gs.isConnected){st='play';gs.textContent=`${S.names[t]}، كرّروها`}},600+m.a[t].length*m.ms)});
  P.forEach((p,k)=>p.addEventListener('pointerdown',e=>{e.preventDefault();if(st!=='play'||!ok())return;fl(k,160);if(k===m.a[t][i]){i++;if(i===m.a[t].length){gs.textContent='صح كلها!';sfx.ok();done()}}else{gs.textContent=`غلط، جبتوا ${i}`;sfx.no();done()}}));pre()},
 timing(x){const ok=live(x),n=x.q[3].n,b=$('#tb'),d=$('#td'),g=[null,null];let t=S.turn,s0=0,run=false,lock=0;
  const pre=()=>{document.querySelector('.q').className='q shared';b.className='btn big tmb '+(t?'r':'b');b.textContent=`${S.names[t]}، اضغطوا وتبدأ`;d.textContent='0.00';d.classList.remove('hid');run=false};
  const f=()=>{if(!run||!ok()||!d.isConnected)return;const v=(performance.now()-s0)/1000;if(v>1.7){d.textContent='؟';d.classList.add('hid')}else d.textContent=secs(v);if(v>60)return stop();requestAnimationFrame(f)};
  const stop=()=>{g[t]=(performance.now()-s0)/1000;run=false;lock=performance.now()+700;sfx.pow();if(g[1-t]===null){t=1-t;pre();$('#gs').textContent=`انحفظ وقت ${S.names[1-t]}. ${x.q[0]}`}else{S.cur.g=g.map(secs);const e=g.map(v=>Math.abs(+secs(v)-n));b.disabled=true;b.textContent='...';gameEnd(x,Math.abs(e[0]-e[1])<.005?null:e[0]<e[1]?0:1)}};
  b.addEventListener('pointerdown',e=>{e.preventDefault();if(!ok()||performance.now()<lock)return;if(!run){run=true;s0=performance.now();lock=s0+300;b.textContent='وقّفوها!';sfx.tap();f()}else stop()});b.addEventListener('keydown',e=>{if(e.code==='Space'||e.key==='Enter'){e.preventDefault();e.stopPropagation();e.repeat||b.dispatchEvent(new PointerEvent('pointerdown',{cancelable:true}))}});b.focus({preventScroll:true});pre()},
 tug(x){const ok=live(x),D=x.q[3].d,n=[0,0],rp=$('#rp'),gm=$('#gm');let on=false,t0=0;
  const upd=()=>{const p=Math.max(-1,Math.min(1,(n[0]-n[1])/D));rp.style.setProperty('--p',50+p*50+'%')};upd();
  const end=w=>{on=false;S.cur.g=[...n];gm.textContent=w===null?'تعادل!':`${S.names[w]}!`;w===null?sfx.no():sfx.ok();gameEnd(x,w)};
  onHalf((h2,b)=>{if(!on||!ok())return;n[h2]++;b.classList.remove('pp');void b.offsetWidth;b.classList.add('pp');upd();if(Math.abs(n[0]-n[1])>=D)end(n[0]>n[1]?0:1)});
  count3(ok,()=>{on=true;t0=performance.now();const tk=()=>{if(!on||!ok()||!gm.isConnected)return;const l=20-(performance.now()-t0)/1000;if(l<=0)return end(n[0]===n[1]?null:n[0]>n[1]?0:1);if(l<19)gm.textContent=ar(Math.ceil(l));setTimeout(tk,120)};tk()})},
 react(x){const ok=live(x),m=x.q[3],gm=$('#gm'),sc=[0,0],fast=window.__fast;let hot=0,on=false,T;const pips=()=>document.querySelectorAll('.hf small').forEach((e,i)=>e.textContent='●'.repeat(sc[i])+'○'.repeat(2-sc[i]));pips();
  const put=(txt,c)=>{gm.innerHTML=`<span class="sg" ${c?`style="color:${c}"`:''}>${txt}</span>`};
  const win=(w,msg)=>{on=false;hot=0;clearTimeout(T);sc[w]++;pips();gm.innerHTML=`<span>${h(msg)}</span>`;sfx[msg.startsWith('بدري')?'no':'ok']();if(sc[w]>=2){S.cur.g=[...sc];return gameEnd(x,w)}T=setTimeout(round,fast?5:1500)};
  const round=()=>{if(!ok()||!gm.isConnected)return;on=true;let k=2+R(6),prev;const st=()=>{if(!ok()||!on||!gm.isConnected)return;if(k--<=0){hot=performance.now();if(m.w){const i=R(6);put(INK[i][0],INK[i][1])}else put(m.t);sfx.tap();T=setTimeout(()=>{hot=0;k=1+R(5);st()},2200);return}
    if(m.w){let a,b;do{a=R(6);b=R(6)}while(a===b||a===prev);prev=a;put(INK[a][0],INK[b][1])}else{let e;do e=pick(m.d);while(e===prev);prev=e;put(e)}T=setTimeout(st,fast?5:m.ms)};st()};
  onHalf((w,b)=>{if(!on||!ok())return;b.classList.remove('pp');void b.offsetWidth;b.classList.add('pp');hot?win(w,`${S.names[w]} أسرع`):win(1-w,`بدري يا ${S.names[w]}! الجولة ${li(S.names[1-w])}`)});
  count3(ok,round)}};
const shapeS=c=>`<svg class="shape" viewBox="0 0 600 450" role="img" aria-label="شكل دولة"><path d="${window.SHAPES[c]}"/></svg>`;
const locS=c=>`<svg class="loc" viewBox="0 0 600 420" role="img" aria-label="خريطة"><path class="o" d="${window.LOCS[c][0]}"/><path class="m" d="${window.LOCS[c][1]}"/></svg>`;
const toN=s=>parseFloat(lat(String(s??'')).replace(/[,،\s]/g,''));
const near=x=>{const a=toN(x.q[1]),d=[0,1].map(i=>Math.abs(toN(x.g?.[i])-a));return S.cur.who===undefined&&GAME[x.cat.kind]?null:d.some(isNaN)?(isNaN(d[0])?(isNaN(d[1])?null:1):0):d[0]===d[1]?null:d[0]<d[1]?0:1};
const hash=s=>[...s].reduce((a,c)=>(a*31+c.charCodeAt(0))%997,7);
function body(x){const q=x.q,k=x.cat.kind,t=(s,c='')=>`<div class="qt ${c}" data-fit>${s}</div>`;
 const ask=`<p class="sub">${h(q[3]||x.cat.ask)}</p>`;
 switch(k){
 case'photo':return ask+imgH(q[0]);
 case'pzoom':{const n=hash(q[0]);return ask+`<div class="ph sq"><img id="zr" ${srcM(q[0])} alt="الصورة" data-k="${{2:7,4:9,6:11}[x.l]}" style="transform-origin:${45+n%11}% ${45+n%9}%"></div>`}
 case'pblur':return ask+`<div class="ph"><canvas id="pix" role="img" aria-label="صورة مغبشة"></canvas><img id="pixi" hidden ${srcM(q[0])} alt=""></div>`;
 case'ptile':{const o=Array.from({length:24},(_,i)=>i).sort((a,b)=>hash(q[0]+a+'z')-hash(q[0]+b+'z'));return ask+imgH(q[0],`<div id="til">${o.map((_,i)=>`<i data-n="${o.indexOf(i)}"></i>`).join('')}</div>`)}
 case'video':return ask+vidH();
 case'sound':return ask+`<button class="play" data-a="snd" aria-label="شغّل الصوت">${IC.go}</button><p>اضغطوا عشان ينعاد</p>`;
 case'flag':return `<p class="sub">${h(x.cat.ask||'علم أي دولة؟')}</p><div class="flag">${window.FLAGS[q[0]]}</div>`;
 case'map':return `<p class="sub">وش هالدولة؟</p>${shapeS(q[0])}`;
 case'zoom':{const n=hash(q[0]),z={2:4,4:5,6:6}[x.l];return `<p class="sub">وش هالشي؟</p><div class="lens"><div id="zoom" style="height:100%" data-k="${z}" data-x="${(n%7-3)*38}" data-y="${(n%5-2)*42}">${window.PICS[q[0]]}</div></div>`}
 case'locate':return `<p class="sub">وش الدولة الملوّنة؟</p>${locS(q[0])}`;
 case'scramble':return `<p class="sub">رتّبوا الحروف</p><div class="tiles">${x.sh.map(c=>`<span>${h(c)}</span>`).join('')}</div>`;
 case'stroop':return `<p class="sub">لون الحبر، مو الكلمة</p><div class="stroop">${q[3].w.map(([a,b])=>`<span style="color:${INK[b][1]}">${INK[a][0]}</span>`).join('')}</div>`;
 case'clues':return `<p class="sub">مين أنا؟</p><div class="ord" id="clu">${q[0].split(' / ').map((s,i)=>`<span class="${i>=(x.cl||1)?'hid':''}"><b>${i+1}</b><em>${h(s)}</em></span>`).join('')}</div>`;
 case'close':return `${t(h(q[0]))}<p class="sub">بال${h(q[2])}. كل فريق يقول رقم، واكتبوها هنا</p>${gsH(x)}`;
 case'career':return `<p class="sub">مين اللاعب اللي مرّ على هالأندية؟</p><div class="path">${q[0].split('، ').map(c=>`<span>${h(c)}</span>`).join('<i>←</i>')}</div>`;
 case'cups':return `<p class="sub">${h(q[0])}</p>${cupsH(q[3],'ask')}`;
 case'gone':return `<p class="sub">${h(q[0])}</p>${goneH(q[3].b)}`;
 case'flagok':return `<p class="sub">${h(q[0])}</p>${fourF(q)}`;
 case'dots':return `<p class="sub">${h(q[0])} كل فريق يقول رقم، واكتبوها هنا</p>${gsH(x)}`;
 case'lineup':return `<p class="sub">${h(q[0])}</p>${pitch(q)}`;
 case'flagxi':return `<p class="sub">${h(q[0])}. وش الفريق؟</p>${pitchF(q)}`;
 case'rebus':return `<p class="sub">${h(x.cat.ask)}</p>${rebH(q)}`;
 case'emoji':return `<p class="sub">${h(x.cat.ask)}</p><div class="emo">${q[0]}</div>`;
 case'order':{const o=x.od?.[x.side]||[];return `<p class="sub">${h(q[0])}</p><div class="ord pick">${x.sh.map((s,i)=>{const n=o.indexOf(i);return `<button data-a="od:${i}" class="${n<0?'':'on'}" aria-pressed="${n>=0}"><bdi>${n<0?'':ar(n+1)}</bdi>${h(s)}</button>`}).join('')}</div><p class="sub">${o.length?'اضغطوا الخيار مرة ثانية يرجع':`${h(S.names[x.side])}، اضغطوها بالترتيب`}</p>`}
 case'nodots':return `<p class="sub">وش الكلمة؟</p>${t(noDots(q[0]),'dotless')}`;
 case'reverse':return `<p class="sub">اقروها بالعكس</p>${t([...q[0]].reverse().join('\u200c'))}`;
 case"math":return t(`<bdi dir="ltr" style="white-space:nowrap">${q[0]}</bdi>`);
 case'memory':return `<p class="sub">${h(q[0])}</p>${memG(q[3])}`;
 case'odd':return oddG(q[3]);
 case'tune':return `<p class="sub">وش اسم المقطوعة؟</p><button class="play" data-a="tune" aria-label="شغّل اللحن">${IC.go}</button><p>اضغطوا عشان ينعاد</p>`;
 case'act':return x.side!==S.turn?t('دوركم، وش الكلمة؟')+`<p class="sub">${h(S.names[S.turn])} وقفوا، وأنتم جاوبوا من اللي شفتوه</p>`:t(AT(x)[0])+peek(x,1);
 case'taboo':return t('أوصفها بدون الكلمات الممنوعة')+peek(x,1);
 case'list':{const L=LS(x),a=x.lt?.[x.side]||{},n=L.filter((_,i)=>a[i]).length;return t(h(q[0]))+`<div class="lst ${L.length>6?'two':''}">${L.map((_,i)=>`<button data-a="lt:${i}" class="${a[i]?'on':''}" aria-pressed="${!!a[i]}"><bdi>${ar(i+1)}</bdi>${a[i]?'قالوها':''}</button>`).join('')}</div><p class="sub">${n===L.length?'كملت، شوفوا الجواب':`لازم تجيبونها كلها، ${ar(L.length)} أجوبة، عشان تاخذون ${ar(x.pts)}. اضغطوا خانة مع كل جواب`}</p>`}
 case'tf':return (x.cat.id.startsWith('tf')?'<p class="sub">صح ولا غلط؟</p>':'')+t(h(q[0]));
 case'auction':return `<p class="sub">${h(S.names[x.side])} قالوا بيعدّون ${ar(x.bid)}</p>${t(h(q[0]))}`;
 default:{const L=ltQ(x);return L?lmH(t(h(L.t)),ltMap(q[0],L.l)):t(h(q[0]))}}}
const ACTT={draw:['ارسمها بدون كلام ولا حروف','اللي بيرسم','يرسم','رسم'],hum:['دندن اللحن بدون كلام','اللي بيدندن','يدندن','دندن'],three:['أوصفها بثلاث كلمات بس','اللي بيوصف','يوصف','وصف']},AT=x=>ACTT[x.cat.id]||['مثّلها بدون ولا كلمة','اللي بيمثّل','يمثّل','مثّل'];
// الباركود لازم يكون رابط: كاميرا الآيفون تبحث عن الكلام العادي بسفاري. الأسماء تفتح صور قوقل، والباقي يفتح صفحة الكلمة w.html
const PICW={act:'',actfilm:'',mimic:'',actgame:'',acthome:'',draw:'',actfoot:'لاعب',actwwe:'مصارع',actstar:'ممثل',actanime:'أنمي',actanimal:'حيوان',actjobs:'',actsport:'رياضة',kidsact:'',three:''},picU=x=>{const w=PICW[x.cat.id],q=x.q[0];return w===undefined||/^أغنية:/.test(q)?'':'https://www.google.com/search?udm=2&safe=active&q='+encodeURIComponent((q.replace(/^(\S+): /,'$1 ').replace(/[()]/g,'')+' '+w).trim())};
const APK={acthome:1,draw:1,actanimal:1,actsport:1,actjobs:1,kidsact:1},apic=x=>APK[x.cat.id]&&window.AP?.[x.q[0]]||'';
const secret=x=>x.cat.kind==='act'?`${x.q[0]}\n${AT(x)[0]}`:`خلهم يقولون: ${x.q[0]}\nممنوع تقول: ${x.q[1]}`;
const peek=(x,z)=>`<button class="btn p" data-peek>${z?'نسيت الكلمة؟':'ما معك جوال؟'} اضغط باستمرار وشوفها</button><p id="pk" class="sub" style="min-height:3.200em;white-space:pre-line" data-t="${h(secret(x))}"></p>`;
const wordU=x=>{const k=x.cat.kind==='taboo'?4:{draw:1,hum:2,three:3}[x.cat.id]||0,s=k+x.q[0]+(k===4?'\n'+x.q[1]:'');let o='';for(const ch of s)for(let i=0;i<ch.length;i++){const c=ch.charCodeAt(i);o+=c<128?ch[i]:c>=0x600&&c<0x680?String.fromCharCode(c-0x580):'\x1b'+String.fromCharCode(c>>8,c&255)}return SITE+'w.html#'+btoa(o).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
function qr(txt){try{qrcode.stringToBytes=qrcode.stringToBytesFuncs?.['UTF-8']||qrcode.stringToBytes;const q=qrcode(0,'L');q.addData(txt,'Byte');q.make();return `<div class="qr">${q.createSvgTag({cellSize:4,margin:0,scalable:true})}</div>`}catch{return ''}}
const rebH=(q,a)=>{const P=q[0].split('+');return `<div class="rb ${a?'a':''}" style="--n:${P.length}">${P.map(p=>{if(p[0]==='=')return `<div><span class="tx" style="--c:${Math.max(2,p.length-1)}"><b>${h(p.slice(1))}</b></span></div>`;const [c,n]=p.split(':'),L=c.split(',');return `<div><span class="g${L.length}">${L.map(i=>window.RB[i]).join('')}</span>${a?`<small>${h(n)}</small>`:''}</div>`}).join('<i>+</i>')}</div>`};
function readyBody(x){const k=x.cat.kind,q=x.q;
 if(k==='act'||k==='taboo'){const v=k==='act'?AT(x):[,,'يوصف','وصف'];return `<div class="qt" data-fit data-max="28">اقروا القوانين، وبعدها جاهز</div><div class="qrl"><ol><li><bdi>١</bdi>واحد منكم ${v[2]}، ومو نفس اللي ${v[3]} قبل</li><li><bdi>٢</bdi>يصوّر الباركود لحاله، ${k==='act'&&picU(x)?'ويطلع له الاسم وصوره':'وتطلع له الكلمة'}</li><li><bdi>٣</bdi>إذا جهز اضغطوا جاهز، ويبدأ الوقت</li>${k==='act'?`<li><bdi>٤</bdi>إذا ما عرفتوها، ${h(S.names[1-S.turn])} معهم ${ar(T3())} ثانية يجاوبون</li>`:''}</ol><div class="qrw">${qr(k==='act'&&picU(x)||wordU(x))}</div></div><div class="pkr">${peek(x)}</div>`}
 if(k==='auction')return `<div class="qt" data-fit data-max="64">${h(q[0])}</div><p class="sub">زايدوا على بعض. على مين رسى، وبكم؟</p><div class="row" style="width:min(560px,100%)">${[0,1].map(t=>`<button class="btn ${x.side===t?'p':''}" aria-pressed="${x.side===t}" data-a="bidder:${t}">${h(S.names[t])}</button>`).join('')}</div><div class="row" style="align-items:center"><button class="btn p" style="flex:none;width:64px" data-a="bid:-1" aria-label="نقص">−</button><b class="d" style="font-size:64px;min-width:1.6em">${ar(x.bid)}</b><button class="btn p" style="flex:none;width:64px" data-a="bid:1" aria-label="زيد">+</button></div>`;
 if(GAME[k])return `<div class="qt" data-fit data-max="60">${h(q[0])}</div><p class="sub" style="max-width:760px">${h(x.cat.rule)}${(k==='tug'||k==='react'||k==='bomb')&&matchMedia('(hover:hover) and (pointer:fine)').matches?' على الكمبيوتر: زر L للفريق الأول وزر A للثاني.':''}</p>`;
 return `<div class="qt" data-fit data-max="${k==='count'||k==='dare'?72:44}">${h(k==='count'||k==='dare'?q[0]:x.cat.rule)}</div>`}
const LS=x=>x.q[1].split('؛');
const deltas=w=>{const x=cur(),o=S.turn,r=1-o,d=[0,0];
 if(x.cat.kind==='top'){return [0,1].map(t=>tpSum(tpO(x),t))}
 if(x.trap){d[r]=w==='ok'?x.pts:-x.pts;return d}
 if(x.cat.kind==='auction'){d[w==='ok'?x.side:1-x.side]=x.pts;return d}
 if(w==='no')return d;if(w==='ok')w=o;w=+w;d[w]=x.pts*(w===o&&x.arm==='dbl'?2:1);if(w===o&&x.arm==='pit')d[r]-=x.pts;return d};
function show(){U.screen='q';const x=cur(),k=x.cat.kind,ask=x.phase==='ask',an=x.phase==='ans',o=S.turn,shared=SHARED[k]&&!an;
 const av=S.pw[o].filter(p=>!POW[p].pre&&!S.used[o].includes(p)&&!(p==='trap'&&(x.arm||NOPOW[k]))&&!(NOPOW[k]&&p!=='swap'));
 const tag=[x.arm&&POW[x.arm].n,x.two&&'جوابين',x.trap&&'الكمين',x.call&&'مكالمة'].filter(Boolean).join('، ');
 let main,foot;
 if(an){const q=x.q,pic=k==='flag'?`<div class="flag" style="width:min(32vh,60vw,280px)">${window.FLAGS[q[0]]}</div>`:k==='map'?shapeS(q[0]):k==='zoom'?`<div style="width:min(28vh,220px)">${window.PICS[q[0]]}</div>`:k==='lineup'?pitch(q,1):k==='flagxi'?pitchF(q,1):k==='flagok'?fourF(q,1):k==='dots'?dotsH(q[3],'sm'):k==='cups'?cupsH(q[3],'ans'):k==='gone'?goneH(q[3].a,q[3].g):k==='memory'?memG(q[3],'ans'):k==='odd'?oddG(q[3],1):k==='rebus'?rebH(q,1):k==='act'&&apic(x)?`<div class="apic">${apic(x)}</div>`:k==='emoji'?`<div class="emo" style="font-size:64px">${q[0]}</div>`:k==='locate'?locS(q[0]):MED[k]&&k!=='sound'?(k==='video'?vidH():imgH(q[0]))+credit(q[0]):k==='stroop'?`<div class="stroop">${q[3].w.map(([,b])=>`<span style="color:${INK[b][1]}">${INK[b][0]}</span>`).join('')}</div>`:'';
  const A=k==='close'||k==='dots'?`${q[1]} ${q[2]}`:GAME[k]?(x.who===undefined?'تعادل':S.names[x.who]):0?'':k==='flagxi'?`${q[1]} ${lat(q[0]).replace(/\D/g,'')}`:k==='scramble'||k==='nodots'||k==='reverse'||k==='act'||k==='taboo'||k==='dare'?q[0]:q[1];
  main=k==='top'?`<p class="sub">${h(q[0])}</p><div class="tpl a ${x.tpv?'':'rv'}">${tpRows(x,1)}</div><p class="sub">${[0,1].filter(t=>tpAll3(tpO(x),t)).map(t=>`${h(S.names[t])} جمعوا 11 و12 و13، ولهم 500 بدال الخصم. `).join('')}${(w=>w.length?`برا القائمة: ${w.map(g=>`«${h(g)}»`).join('، ')}. `:'')(tpO(x).w.flat())}غلطنا بشي؟ اضغطوا على المركز وغيّروا صاحبه</p>`:k==='list'?`<p class="sub">${h(q[0])}</p><div class="lst a ${LS(x).length>6?'two':''}">${LS(x).map((s,i)=>`<span><bdi>${ar(i+1)}</bdi>${h(s)}</span>`).join('')}</div><p class="sub">اللي جابها كلها ياخذ ${ar(x.pts)}</p>`:pic+(pic?'':`<p class="sub">${h(k==='nodots'||k==='reverse'||k==='scramble'?'الكلمة':k==='clues'?'الجواب':GAME[k]?q[0]:k==='act'||k==='taboo'?'الكلمة كانت':k==='dare'?'التحدي':k==='tune'||k==='career'||k==='sound'?'الجواب':q[0])}</p>`)+(k==='order'?`<div class="ord">${A.split(' > ').map((s,i)=>`<span><bdi>${ar(i+1)}</bdi>${h(s)}</span>`).join('')}</div>${[0,1].filter(t=>x.tr?.[t]).map(t=>`<p class="sub">${h(S.names[t])} ${x.who===t?'رتّبوها صح':`رتّبوها: ${x.tr[t].map(h).join('، ')}`}</p>`).join('')}`:k==='stroop'?'':`<div class="ansT" data-fit data-max="${k==='lineup'||k==='flagxi'||k==='flagok'||k==='dots'||k==='cups'||k==='gone'?40:pic?64:120}">${h(A)}</div>`)+(k==='act'&&picU(x)?`<a class="lnk" href="${h(picU(x))}" target="_blank" rel="noopener">شوفوا الصور</a>`:'')+(GAME[k]?`<p class="sub">${x.g?[0,1].map(i=>`${h(S.names[i])}: ${k==='timing'?`<bdi dir="ltr">${h(x.g[i])}</bdi> ث`:k==='tug'?ar(x.g[i])+' ضغطة':k==='bomb'?ar(x.g[i])+' كلمة':k==='race'?ar(x.g[i])+' من '+q[3].l.length:k==='simon'?ar(x.g[i])+' من '+q[3].a[0].length:ar(x.g[i])+' جولات'}`).join('، '):'ما كملتوا اللعبة، احكموا بينكم'}</p>`:k==='close'||k==='dots'?`<p class="sub">${(w=>w===null?(x.g?'ما فيه أقرب واضح، احكموا بينكم':'مين قال الرقم الأقرب؟'):`الأقرب: ${h(S.names[w])}`)(near(x))}${x.g?` (${[0,1].map(i=>h(S.names[i])+' '+h(x.g[i]||'-')).join('، ')})`:''}</p>`:q[2]&&k!=='taboo'?`<p class="sub">${h(q[2])}</p>`:'')+(k==='sound'?`<button class="btn p" data-a="snd">اسمعوه مرة ثانية</button>${credit(q[0])}`:'');
  const b=(w,t,c)=>{const d=deltas(w),s=d.map((v,i)=>v?`${v>0?'+':''}${num(v)} ${h(S.names[i])}`:'').filter(Boolean).join('، ');return `<button class="btn big ${c}" style="flex-direction:column;gap:2px" data-a="win:${w}">${h(t)}<small style="font:600 14px/1.3 Readex Pro">${s||'بدون نقاط'}</small></button>`};
  const C2=['b','r'];
  foot=k==='top'?`<div class="row">${(()=>{const d=deltas('ok');return `<button class="btn big" style="flex-direction:column;gap:2px" data-a="win:ok">احسبوها<small style="font:600 14px/1.3 Readex Pro">${[0,1].map(i=>`${h(S.names[i])} ${d[i]>0?'+':''}${num(d[i])}`).join('، ')}</small></button>`})()}</div><button class="lnk" data-a="wrongs" style="padding:4px 0;min-height:36px;font-size:14px;font-weight:600">بدّلوا السؤال</button>`:`<div class="row">${x.who!==undefined?(x.who<0?b('no',x.trap?S.names[1-o]+' غلطوا':'محد رتّبها صح',''):b(x.trap?'ok':x.who,S.names[x.who]+({timing:' الأقرب',tug:' سحبوا الحبل',react:' الأسرع',race:' الأسرع',bomb:' نجوا من القنبلة',simon:' الأقوى ذاكرة'}[k]||' رتّبوها صح'),C2[x.who])) : x.trap?b('ok',S.names[1-o]+' جابوها',C2[1-o])+b('no','غلطوا','') : k==='auction'?b('ok','قدّوها',C2[x.side])+b('no','ما قدّوها',C2[1-x.side]) : k==='taboo'||k==='stroop'||k==='tf'||k==='dare'?b('ok',k==='stroop'?'صح كلها':k==='tf'?'جاوبوا صح':k==='dare'?'قدّوها':'عرفوها',C2[o])+b('no',k==='stroop'||k==='tf'?'غلطوا':k==='dare'?'ما قدّوها':'ما عرفوها','') : b(0,S.names[0]+' جابوها','b')+b(1,S.names[1]+' جابوها','r')+b('no','ولا أحد','')}</div>${x.who!==undefined?'<button class="lnk" data-a="odman" style="padding:4px 0;min-height:36px;font-size:14px;font-weight:600">نحسبها بأنفسنا</button>':''}${GEN[x.cat.id]?'':'<button class="lnk" data-a="wrongs" style="padding:4px 0;min-height:36px;font-size:14px;font-weight:600">بدّلوا السؤال</button>'}`}
 else if(ask&&GAME[k]){main=gameH(x);foot=k==='top'?`<div class="tpe"><button class="lnk" id="tpx">حوّلوا الدور (سترايك)</button><button class="lnk" id="tpe">نكتفي باللي جبناه</button></div>`:`<button class="lnk" data-a="reveal" style="padding:4px 0;min-height:36px;font-size:14px;font-weight:600">نحسبها بأنفسنا</button>`}
 else if(ask){main=body(x);
  foot=`${av.length&&x.side===o?`<div class="pows">${av.map(p=>`<button class="chip" data-a="use:${p}">${IC[p]}${POW[p].n}</button>`).join('')}</div>`:''}<div class="row">${times(k)[1]&&x.side===o&&!x.trap?`<button class="btn p big" data-a="pass">حوّلوه ${h(li(S.names[1-o]))}</button>`:''}${k==='clues'&&(x.cl||1)<4?'<button class="btn p big" id="hnt" data-a="hint">التلميح اللي بعده</button>':''}${k==='order'?`<button class="btn y big" data-a="odok" ${x.od?.[x.side]?.length===x.sh.length?'':'disabled'}>ثبّتوا الترتيب</button></div><button class="lnk" data-a="reveal" style="padding:4px 0;min-height:36px;font-size:14px;font-weight:600">ورّونا الجواب</button>`:'<button class="btn y big" data-a="reveal">الجواب</button></div>'}`}
 else if(x.phase==='mem'){main=k==='dots'?dotsH(x.q[3]):k==='cups'?`<p class="sub">عينكم على الكورة</p>${cupsH(x.q[3],'mem')}`:k==='gone'?`<p class="sub">احفظوها كلها</p>${goneH(x.q[3].a)}`:`<p class="sub">احفظوا الأماكن</p>${memG(x.q[3],'show')}`;foot=''}
 else{main=readyBody(x);foot=`<div class="row"><button class="btn y big" data-a="go">${k==='memory'?'ورّنا الصور':k==='cups'?'ابدؤوا الخلط':k==='gone'?'ورّونا الأشياء':k==='dots'?'ورّوني':GAME[k]?'يلا':k==='clues'?'أول تلميح':k==='tune'?'شغّل اللحن':k==='sound'?'شغّل الصوت':k==='video'?'شغّل المقطع':k==='act'||k==='taboo'?'جاهز':'ابدؤوا الوقت'}</button></div>`}
 if(an){const L=ltQ(x);if(L)main=lmH(main,ltMap(x.q[0],L.l))}
 app.innerHTML=`<div class="q t${x.side} ${an?'ans':''} ${shared?'shared':''}"><div class="qh"><img src="${cov(x.cat)}" alt=""><div><b dir="auto" style="unicode-bidi:isolate">${h(x.cat.name)}</b> ${k==='top'?({2:'سهلة',4:'متوسطة',6:'صعبة'})[x.l]:ar(x.pts)+' نقطة'}${an?'':k==='top'?'، 3 سترايكات لكل فريق':shared?'، مع بعض':'، عند '+h(S.names[x.side])}${tag?`، <strong>${tag}</strong>`:''}</div>${ask&&!GAME[k]?`<div class="clock" id="clk" role="timer"></div><button class="chip ic" data-a="hold" aria-label="وقّف الوقت">${IC.pause}</button>`:''}<button class="chip ic" data-a="back" aria-label="رجوع للوحة">${IC.undo}</button></div><div class="tl">${ask?'<i id="tl"></i>':''}</div><main class="qb ${ask&&GAME[k]?'gm':main.startsWith('<div class="lmq')?'lm':''}">${main}</main><footer class="qf">${foot}</footer></div>`;
 clock.pv=null;clock.show();if(k==='video'&&(ask||an))playVid(x.q[0]);const pi=$('#pixi');if(pi)pi.onload=()=>{clock.pv=null;clock.show()};document.querySelectorAll('.ph img').forEach(i=>i.addEventListener('load',fitAll));fillImg();fitAll()}
function fitAll(){document.querySelectorAll('[data-fit]').forEach(e=>{const box=e.closest('.lmq')||e.closest('.qb');if(!box)return;let s=+(e.dataset.max||(e.textContent.length<15?Math.min(170,innerWidth*.19):Math.min(120,innerWidth*.11)));const m=20;for(;s>m;s-=2){e.style.fontSize=s+'px';if(box.scrollHeight<=box.clientHeight+1&&box.scrollWidth<=box.clientWidth+1&&e.scrollWidth<=e.clientWidth+1)break}})}
function reveal(){clock.stop();stopTune();S.cur.phase='ans';sfx.tap();show();save()}
/* ===== لحظات اللعب ===== */
let popT;function splash(cls,html,ms){document.querySelector('.splash')?.remove();if(window.__fast)return;const e=document.createElement('div');e.className='splash '+cls;e.innerHTML=html;e.setAttribute('role','status');e.onclick=()=>e.remove();document.body.append(e);clearTimeout(popT);popT=setTimeout(()=>{e.classList.add('bye');setTimeout(()=>e.remove(),260)},ms)}
const intro=()=>{sfx.vs();splash('vs0',`<div class="s0"><small>الفريق الأول</small><b>${h(S.names[0])}</b></div><div class="s1"><small>الفريق الثاني</small><b>${h(S.names[1])}</b></div><i>ضد</i><em>يبدأ ${h(S.names[S.turn])}</em>`,2600)};
const boom=(g,pts,steal,run)=>splash('bm t'+g,`<div><small>${steal?'خطفوها':run>2?`${run} ورا بعض`:'صح عليكم'}</small><b>${h(S.names[g])}</b><strong><bdi dir="ltr">+${pts}</bdi></strong></div>`,1150);
function countUp(from){const to=S.sc;if(window.__fast||matchMedia('(prefers-reduced-motion:reduce)').matches)return;document.querySelectorAll('.plate b').forEach((e,t)=>{if(from[t]===to[t])return;const s0=performance.now();e.classList.add('bump');const f=n=>{if(!e.isConnected)return;const p=Math.min(1,(n-s0-250)/700);e.innerHTML=num(Math.round((from[t]+(to[t]-from[t])*Math.max(0,p))/10)*10);p<1?requestAnimationFrame(f):e.innerHTML=num(to[t])};requestAnimationFrame(f)})}
const clap=()=>{if(muted)return;const id=S;grab('athing/18').then(u=>{if(S===id&&U.screen==='end'){sndEl=new Audio(u);sndEl.volume=.7;sndEl.play().catch(()=>{})}},()=>{})};
function win(w){const d=deltas(w),x=cur();S.undo={sc:[...S.sc],k:x.k,turn:S.turn,st:JSON.parse(JSON.stringify(S.st))};
 d.forEach((v,i)=>S.sc[i]+=v);const g=Math.max(...d)<=0?-1:d[0]===d[1]?S.turn:d[0]>d[1]?0:1;S.done[x.k]=g;if(!GEN[x.cat.id]&&!GAME[x.cat.kind]&&x.cat.kind!=='auction'){lvR[fp(x.cat.id+'|'+key(x.q)).toString(36)]=g===S.turn?2:g>=0?1:0;store.set('lvr',lvR)}if(g>=0){S.st[g].ok++;if(g!==S.turn&&x.cat.kind!=='top')S.st[g].steal++;sfx.ok()}else sfx.no();
 const st=g!==S.turn&&!x.trap&&x.cat.kind!=='auction'&&x.cat.kind!=='top';S.run=g<0?null:S.run?.g===g?{g,n:S.run.n+1}:{g,n:1};const was=S.undo.sc;S.turn=1-S.turn;board();if(g>=0)boom(g,d[g],st,S.run.n);countUp(was)}
/* السؤال غلط: نبدّله ونحفظ البلاغ */
const wrongS=()=>{const x=cur();clock.on&&ACT.hold();sheet(`<h2>تبدّلون السؤال؟</h2><p>نعطيكم سؤال ثاني بنفس القيمة، والوقت يبدأ من جديد.</p><button class="btn y" data-a="wrong:0">السؤال سليم، بس نبي غيره</button><button class="btn" data-a="wrong:1">فيه غلط، بلّغوا عنه وبدّلوه</button><div class="row"><button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="close">كمّلوا عادي</button></div>`)};
function wrong(rep){const x=cur(),id=x.cat.id,not=Object.values(S.qs).map(key),n=draw(id,x.l,1,not)[0];close();if(!n)return toast('ما بقى سؤال ثاني في هالفئة');
 const b={c:id,k:key(x.q),n:x.cat.name,l:x.pts,q:MED[x.cat.kind]?(x.q[3]||x.cat.ask):x.q[0],a:x.cat.kind==='act'||x.cat.kind==='taboo'?'':x.q[1]||'',at:Date.now()};
 if(+rep&&!isBad(id,x.q)){bad.push(b);store.set('bad',bad);sendBad()}
 S.qs[x.k]=n;mark(id,n);if(MED[x.cat.kind])grab(n[0]).catch(()=>{});stopTune();clock.stop();S.cur={k:x.k,side:S.turn,arm:x.arm,phase:'ready',bid:x.bid||5,xt:x.xt||0};if(x.cat.kind==='order'||x.cat.kind==='scramble')S.cur.sh=shuf(n,x.cat.kind);
 if(READY[x.cat.kind]){show();save()}else go();toast('هذا سؤال بداله')}
let db=null;
/* حفظ التقدم مع حسابكم داخل كلود، عشان ما يضيع لو التطبيق مسح ذاكرته أو فتحتوها من جهاز ثاني */
let me=null,syT,syB=false;
const sync=()=>{if(!me)return;clearTimeout(syT);syT=setTimeout(push,2500)};
async function push(){if(!me)return;if(syB)return sync();syB=true;
 try{const s={};for(const c of XC)if(!GEN[c.id]&&seen[c.id]?.length)s[c.id]=seen[c.id].map(k=>fp(c.id+'|'+k).toString(36)).join(' ');await me.set({v:1,lvr:JSON.stringify(lvR).slice(0,200000),seen:s,favs,custom:JSON.stringify(custom).slice(0,200000),at:Date.now()})}catch{}syB=false}
async function pull(){try{const u=await window.claude.use('user'),id=await u?.id();if(!id||!db)return;const doc=db.doc('data/users/'+id+'/progress'),snap=await doc.get();
  if(!snap.exists&&snap.metadata?.fromCache)return;let ch=false;
  if(snap.exists){const d=snap.data();for(const c of XC){const s=d.seen?.[c.id];if(!s||GEN[c.id])continue;const m=new Map();for(const l of LV)for(const q of bankOf(c.id)[l])m.set(fp(c.id+'|'+key(q)).toString(36),key(q));
    const had=seen[c.id]||[],add=String(s).split(' ').map(x=>m.get(x)).filter(k=>k&&!had.includes(k));if(add.length){seen[c.id]=[...add,...had];ch=true}}
   if(Array.isArray(d.favs)){const n=d.favs.filter(f=>typeof f==='string'&&CATS.some(c=>c.id===f)&&!favs.includes(f));if(n.length&&!favs.length){favs=n;store.set('favs',favs);ch=true}}
   if(!custom.length&&typeof d.custom==='string'){try{const a=JSON.parse(d.custom);if(Array.isArray(a)&&a.length&&a.every(c=>c&&/^u\w+$/.test(c.id)&&typeof c.name==='string'&&LV.every(l=>Array.isArray(c.q?.[l])))){custom=a;store.set('custom',custom);ch=true}}catch{}}}
  me=doc;if(ch){store.set('seen',seen);if(U.screen==='home'&&!over.innerHTML&&document.activeElement?.id!=='find')refresh()}sync()}catch{}}
async function sendBad(){if(!db)return;for(const b of bad.filter(b=>!b.sent&&!b.c.startsWith('u'))){try{await db.doc('reports/r'+hash(b.c+b.k)+'x'+b.k.length+'x'+hash([...b.k].reverse().join(''))).set({cat:b.c,name:b.n,level:b.l,q:b.q.slice(0,300),a:String(b.a).slice(0,200),key:b.k.slice(0,400),at:b.at});b.sent=1;store.set('bad',bad)}catch{return}}}
const badS=()=>sheet(`<h2>أسئلة بلّغتوا عنها</h2>${bad.length?`<p>ما ترجع تطلع لكم.</p>${bad.slice().reverse().map(b=>`<div class="g"><div><b>${h(b.n)}</b><br>${h(b.q)}<br><small>${h(b.a)}</small></div></div>`).join('')}<button class="btn y" data-a="badcopy">انسخوها</button><button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="badclear">رجّعوها للعب</button>`:'<p>ما فيه شي. إذا شفتوا سؤال غلط وقت اللعب، اضغطوا «بدّلوا السؤال» تحت الجواب.</p>'}<button class="btn" data-a="close">إغلاق</button>`);
function use(p){const o=S.turn,x=cur();S.used[o].push(p);sfx.pow();
 if(p==='swap'){const [i,l,s]=x.k.split('-'),not=Object.values(S.qs).map(q=>q[1]!==undefined?key(q):q[0]+'|undefined');const n=draw(x.cat.id,+l,1,not)[0];if(!n){S.used[o].pop();return toast('ما بقى سؤال ثاني في هالفئة')}S.qs[x.k]=n;delete S.cur.od;delete S.cur.tr;delete S.cur.lt;mark(x.cat.id,n);if(MED[x.cat.kind])grab(n[0]).catch(()=>{});if(x.cat.kind==='order'||x.cat.kind==='scramble')S.cur.sh=shuf(n,x.cat.kind);stopTune();clock.stop();if(READY[x.cat.kind]){S.cur.phase='ready';show();save()}else go();return toast('سؤال جديد')}
 if(p==='call'){S.cur.left2=Math.max(5,Math.ceil(clock.left));S.cur.call=1;show();clock.start(45,timeUp);save();return toast('اتصلوا الحين، معكم 45 ثانية')}
 if(p==='trap'){S.cur.trap=1;S.cur.side=1-o;show();clock.start(T2(),timeUp);save();return toast('كمين! '+S.names[1-o]+' لازم يجاوبون')}
 if(p==='two')S.cur.two=1;const L=clock.left;show();save();toast(p==='two'?'معكم جوابين':'اختاروا واحد من '+S.names[1-o]+' يرتاح')}

/* ===== النهاية ===== */
function finish(go){S.end=1;S.cur=null;U.screen='end';clock.stop();stopTune();save();const [a,b]=S.sc,w=a===b?-1:a>b?0:1;
 if(!go&&!window.__fast){const id=S;sfx.roll();document.querySelector('.splash')?.remove();app.innerHTML=`<div class="end tie wait"><div class="sadu"></div><div class="in"><p class="sub">خلصت اللعبة</p><h1>والفايز...</h1></div></div>`;const nx=()=>{if(S===id&&U.screen==='end'&&document.querySelector('.wait'))finish(1)};document.querySelector('.wait').onclick=nx;setTimeout(nx,2100);return}
 sfx.win();clap();
 const col=['#f3b229','#fff7e4','#1c1510','#0c5c52'];
 app.innerHTML=`<div class="end ${w<0?'tie':'t'+w}"><div class="sadu"></div><div class="conf" aria-hidden="true">${w<0?'':Array.from({length:44},()=>`<i style="left:${R(100)}%;background:${pick(col)};animation-duration:${2.5+Math.random()*3}s;animation-delay:-${Math.random()*5}s"></i>`).join('')}</div><div class="in"><p class="sub">${w<0?'محد أحسن من أحد':'الفوز لفريق'}</p><h1>${w<0?'تعادل':h(S.names[w])}</h1><div class="vs"><div><small>${h(S.names[0])}</small>${num(a)}</div><div><small>${h(S.names[1])}</small>${num(b)}</div></div>${versus(w)}
 <div class="map">${S.cats.map((id,i)=>`<div><b>${h(cat(id).name)}</b>${LV.flatMap(l=>sides().map(s=>{const v=S.done[`${i}-${l}-${s}`];return `<i class="${v>=0?'w'+v:''}"></i>`})).join('')}</div>`).join('')}</div>
 <div class="st"><span>${ar(S.st[0].ok)}</span><span>إجابات صحيحة</span><span>${ar(S.st[1].ok)}</span><span>${ar(S.st[0].steal)}</span><span>خطفوها من الثاني</span><span>${ar(S.st[1].steal)}</span><span>${h(bestC(0))||'-'}</span><span>أقوى فئة لهم</span><span>${h(bestC(1))||'-'}</span></div>
 <div class="row" style="width:min(640px,100%)">${S.cup&&cup?(w<0?`<button class="btn b big" data-a="cupwin:0">يتأهل ${h(S.names[0])}</button><button class="btn r big" data-a="cupwin:1">يتأهل ${h(S.names[1])}</button>`:`<button class="btn y big" data-a="cupwin:${w}">كمّلوا البطولة</button>`):`<button class="btn y big" data-a="again">لعبة جديدة</button>`}<button class="btn p big" data-a="recap">راجعوا الأسئلة</button><button class="btn p big" data-a="card">صورة النتيجة</button><button class="btn p big" data-a="copy">انسخ النتيجة</button></div></div></div>`}

/* ===== البطولة ===== */
let cup=store.get('cup',null);
const cupSave=()=>store.set('cup',cup);
function cupNew(){const n=$('#cupT').value.split(/[\n,،]/).map(s=>s.trim().slice(0,16)).filter((s,i,a)=>s&&a.indexOf(s)===i);if(n.length<3||n.length>8)return $('#cerr').textContent='اكتبوا من 3 إلى 8 فرق، كل فريق بسطر.';
 const t=mix(n),z=t.length>4?8:4,b=z-t.length,r=[];let k=0;for(let i=0;i<z/2;i++){const solo=i<b;r.push({a:t[k++],b:solo?null:t[k++],w:null});if(solo)r[i].w=r[i].a}
 cup={r:[mixPairs(r)]};let m=z/4;while(m>=1){cup.r.push(Array.from({length:m},()=>({a:null,b:null,w:null})));m/=2}cupFlow();close();cupView()}
const mixPairs=r=>{const s=r.filter(m=>m.b===null),f=r.filter(m=>m.b!==null),o=[];while(s.length||f.length){if(s.length)o.push(s.shift());if(f.length)o.push(f.shift())}return o};
function cupFlow(){cup.r.forEach((rd,i)=>{const nx=cup.r[i+1];if(nx)rd.forEach((m,j)=>{nx[j>>1][j%2?'b':'a']=m.w})});cupSave()}
function cupView(){if(!cup)return sheet(`<h2>بطولة المجلس</h2><p>من 3 إلى 8 فرق، خروج المغلوب. كل مواجهة لعبة لحالها.</p><textarea id="cupT" rows="6" aria-label="أسماء الفرق" placeholder="الصقور&#10;الذيابة&#10;النمور&#10;الأسود"></textarea><p id="cerr" role="alert" style="color:var(--red);font-weight:700"></p><button class="btn y" data-a="cupnew">اسحبوا القرعة</button><button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="close">إلغاء</button>`);
 U.screen='cup';scrollTo(0,0);const n=cup.r.length,champ=cup.r[n-1][0].w,nm=['النهائي','نصف النهائي','ربع النهائي'];
 app.innerHTML=`<div class="sadu"></div><div class="wrap"><header class="top"><h2 class="logo">بطولة المجلس</h2><button class="btn" data-a="cupdel">بطولة جديدة</button><button class="btn" data-a="home">الرئيسية</button></header>${champ?`<div class="champ"><p class="sub">بطل المجلس</p><h1>${h(champ)}</h1></div>`:''}<div class="bracket">${cup.r.map((rd,i)=>`<section><h3>${nm[n-1-i]}</h3>${rd.map((m,j)=>`<div class="mt">${['a','b'].map(k=>`<span class="${m.w&&m.w===m[k]?'won':m.w?'lost':''}">${m[k]?h(m[k]):i===0&&k==='b'&&m.w?'تأهل مباشر':'بانتظار الفايز'}</span>`).join('')}${m.a&&m.b&&!m.w?`<button class="btn" data-a="cupgo:${i}:${j}">العبوها</button>`:''}</div>`).join('')}</section>`).join('')}</div></div>`;if(champ)sfx.win()}
function cupWin(n){const [i,j]=S.cup;cup.r[i][j].w=S.names[n];cupFlow();S=null;U.cup=null;cupView()}

/* ===== النوافذ ===== */
const sheet=x=>{over.innerHTML=`<div class="veil"><div class="sheet" role="dialog" aria-modal="true">${x}</div></div>`;over.querySelector('button,input')?.focus({preventScroll:true})},close=()=>over.innerHTML='';
let tt;function toast(t){document.querySelector('.toast')?.remove();const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;document.body.append(e);clearTimeout(tt);tt=setTimeout(()=>e.remove(),1700)}
const guide=()=>sheet(`<h2>كيف نلعب</h2><ul><li>كل فريق يختار ثلاث فئات وثلاث وسائل مساعدة.</li><li>الدور يتبدّل بعد كل سؤال، ولكم تختارون من أي فئة.</li><li>يبدأ الوقت على صاحب الدور، وإذا خلص يروح السؤال للفريق الثاني بنص الوقت.</li><li>بالتمثيل والرسم والدندنة: إذا ما عرفها الفريق، الثاني معه 15 ثانية على 200، و20 على 400، و30 على 600.</li><li>كل ما صعب السؤال زاد وقته: 200 له 45 ثانية، و400 دقيقة، و600 دقيقة و20 ثانية، وتقدرون تغيّرونها قبل اللعب.</li><li>تبون توقفون بدري؟ زر «إنهاء اللعبة» تحت اللوحة.</li><li>بفئات الترتيب اضغطوا الخيارات بالترتيب وثبّتوها، واللعبة تقول لكم صح ولا غلط. إذا غلطتوا يرتبها الفريق الثاني.</li><li>لون الشاشة يقول لكم الجواب عند مين.</li><li>اضغطوا «الجواب» وبعدها حددوا مين جابها.</li><li>السؤال اللي ينفتح ما يرجع لكم لين تخلص أسئلة الفئة على هالجهاز. بتلعبون من جهاز ثاني؟ «ألعابي» ثم «انقل تقدمي».</li></ul><p><b>بطولة:</b> من 3 إلى 8 فرق خروج مغلوب، كل مواجهة لعبة. <b>النجمة</b> تحفظ فئاتكم المفضلة، و<b>التشكيلات الجاهزة</b> تختار لكم ست فئات بضغطة.</p><p><b>وسائل المساعدة:</b> كل وحدة مرة وحدة بس.</p><ul>${Object.values(POW).map(p=>`<li><b>${p.n}:</b> ${p.t}</li>`).join('')}</ul><p><b>من الكمبيوتر:</b> المسافة للجواب، P للتحويل، 1 و2 و0 لتحديد الفايز.</p><p style="font-size:13px">صور «زووم» ورسومات بعض الفئات من Twemoji (CC BY 4.0)، والأعلام من flag-icons، والخرائط من Natural Earth.</p><button class="btn" data-a="close">تمام</button>`);
const credits=()=>sheet(`<h2>مصادر الصور والأصوات والمقاطع</h2><p>كلها من ويكيميديا كومنز وبرخص حرة، وقصّيناها وصغّرناها عشان اللعبة، والمعدّل منها يبقى بنفس رخصة الأصل. أصوات الآلات من مكتبة tonejs-instruments برخصة CC BY 3.0.</p>${Object.entries(window.MEDIA).filter(([c])=>c!=='ainstr').map(([c,m])=>`<details class="box"><summary>${h(cat(c).name)}</summary>${Object.values(m.c).map(a=>`<p class="crl"><a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(a[2])}" target="_blank" rel="noopener"><bdi>${h(a[2])}</bdi></a><br><bdi>${h(a[0])}</bdi>، <bdi>${h(a[1])}</bdi></p>`).join('')}</details>`).join('')}<button class="btn" data-a="close">إغلاق</button>`);
/* ===== نقل التقدم بين الأجهزة: بصمات الأسئلة المفتوحة، مضغوطة في رابط ===== */
const SITE='https://nice-1i.github.io/majlis-derby/',onSite=location.href.startsWith(SITE);
const fp=t=>{let x=2166136261;for(let i=0;i<t.length;i++){x^=t.charCodeAt(i);x=Math.imul(x,16777619)}x^=x>>>15;x=Math.imul(x,2246822519);x^=x>>>13;return x>>>0};
const B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
window.BANK.huruf={2:Object.values(window.HURUF).flat(),4:[],6:[]};const XC=[...CATS,{id:'huruf'}];
/* صورة للنتيجة تنرسل */
let cardF=null;
/* أكثر فئة جمعوا منها */
const bestC=t=>{const p=S.cats.map((id,i)=>[LV.reduce((n,l)=>n+sides().filter(s=>S.done[`${i}-${l}-${s}`]===t).length*l,0),cat(id).name]).sort((a,b)=>b[0]-a[0])[0];return p&&p[0]?p[1]:''};
async function cardS(){await Promise.all(['64px Lalezar','700 34px "Readex Pro"','600 30px "Readex Pro"'].map(f=>document.fonts.load(f,'ديربي 123'))).catch(()=>{});
 const c=document.createElement('canvas'),g=c.getContext('2d'),W=1080,H=1080;c.width=W;c.height=H;const [a,b]=S.sc,w=a===b?-1:a>b?0:1,col=['#1846b4','#c8211f'],T=(t,x,y,f,k,m)=>{g.font=f;g.fillStyle=k;g.fillText(t,x,y,m)};g.direction='rtl';g.textAlign='center';g.textBaseline='middle';
 g.fillStyle='#f3b229';g.fillRect(0,0,W,H);for(let i=0;i<36;i++)for(const [y,k] of [[0,1],[H,-1]]){g.fillStyle='#1c1510';g.beginPath();g.moveTo(i*30,y);g.lineTo(i*30+30,y);g.lineTo(i*30+15,y+k*34);g.fill();g.fillStyle='#c8211f';g.beginPath();g.moveTo(i*30+8,y);g.lineTo(i*30+22,y);g.lineTo(i*30+15,y+k*16);g.fill()}
 T('ديربي المجلس',W/2,112,'74px Lalezar','#1c1510');T(w<0?'تعادل':`الفوز لفريق ${S.names[w]}`,W/2,220,'92px Lalezar','#1c1510',940);
 [0,1].forEach(t=>{const x=t?60:555;g.fillStyle=col[t];g.beginPath();g.roundRect(x,300,465,352,28);g.fill();if(t===w){g.lineWidth=12;g.strokeStyle='#fff7e4';g.stroke()}T(S.names[t],x+232,376,'56px Lalezar','#fff',410);T('\u200e'+(S.sc[t]<0?'\u2212':'')+ar(Math.abs(S.sc[t])),x+232,484,'130px Lalezar','#fff',410);T(`إجابات صحيحة: ${ar(S.st[t].ok)}`,x+232,566,'600 30px "Readex Pro"','#fff',410);const bc=bestC(t);if(bc)T(`أقوى فئة: ${bc}`,x+232,614,'600 26px "Readex Pro"','#fff',430)});
 const n=S.cats.map(i=>cat(i).name);[0,1,2,3,4,5].forEach(i=>{if(!n[i])return;const x=i%2?60:555,y=690+(i>>1)*82;g.fillStyle='#fff7e4';g.beginPath();g.roundRect(x,y,465,66,16);g.fill();T(n[i],x+232,y+35,'700 30px "Readex Pro"','#1c1510',430)});
 T('nice-1i.github.io/majlis-derby',W/2,985,'600 30px "Readex Pro"','#1c1510');
 const url=c.toDataURL('image/png'),bl=await new Promise(r=>c.toBlob(r,'image/png'));cardF=new File([bl],'majlis-derby.png',{type:'image/png'});let sh=false;try{sh=!!navigator.canShare?.({files:[cardF]})}catch{}
 sheet(`<h2>صورة النتيجة</h2><img src="${url}" alt="نتيجة اللعبة" style="max-width:100%;max-height:52vh;margin:auto;border-radius:14px;display:block"><p>${sh?'':'اضغطوا مطوّل على الصورة واحفظوها أو أرسلوها.'}</p>${sh?'<button class="btn y" data-a="cardgo">أرسلوها</button>':`<a class="btn y" style="display:grid;place-items:center;text-decoration:none" href="${url}" download="majlis-derby.png">نزّلوها</a>`}<button class="btn" data-a="close">إغلاق</button>`)}
const lvR=store.get('lvr',{});
const seenN=()=>XC.reduce((a,c)=>a+(GEN[c.id]?0:(seen[c.id]||[]).length),0);
function pack(){const all=XC.filter(c=>!GEN[c.id]).flatMap(c=>(seen[c.id]||[]).map(k=>fp(c.id+'|'+k))),n=all.length,m=n*1024||1024,v=[...new Set(all.map(x=>x%m))].sort((a,b)=>a-b);
 let out='',acc=0,nb=0;const put=b=>{acc=acc<<1|b;if(++nb===6){out+=B64[acc];acc=nb=0}};let p=0;
 for(const x of v){const d=x-p;p=x;for(let i=Math.floor(d/1024);i--;)put(1);put(0);for(let i=9;i>=0;i--)put(d>>i&1)}
 while(nb)put(0);return `1.${m.toString(36)}.${v.length.toString(36)}.${out}.${favs.filter(id=>CATS.some(c=>c.id===id)).join('-')}`}
function unpack(t){const g=/(?:#p=)?\b(1\.[0-9a-z]+\.[0-9a-z]+\.[\w-]*\.[\w-]*)/.exec(t.trim());if(!g)return null;const [,M,N,d,f]=g[1].split('.'),m=parseInt(M,36),n=parseInt(N,36);
 if(!(m>0)||n>60000)return null;let i=0,ok=true;const bit=()=>{const c=B64.indexOf(d[i/6|0]??'');if(c<0){ok=false;return 0}const b=c>>5-i%6&1;i++;return b};
 const set=new Set();let p=0;for(let k=0;k<n&&ok;k++){let q=0;while(ok&&bit())q++;let x=0;for(let j=0;j<10;j++)x=x<<1|bit();p+=q*1024+x;set.add(p)}
 if(!ok)return null;const add=[];for(const c of XC){if(GEN[c.id])continue;const had=new Set(seen[c.id]||[]);for(const l of LV)for(const q of bankOf(c.id)[l]){const k=key(q);if(!had.has(k)&&set.has(fp(c.id+'|'+k)%m))add.push([c.id,k])}}
 return {n,add,favs:f?f.split('-').filter(id=>CATS.some(c=>c.id===id)&&!favs.includes(id)):[]}}
let inc=null;
function moveS(){const n=seenN(),code=pack(),url=SITE+'#p='+code;
 sheet(`<h2>انقل تقدمي</h2><p>${n?`لعبتوا ${ar(n)} سؤال على هالجهاز. انقلوها لأي جهاز ثاني عشان ما تتكرر عليكم هناك.`:'ما انفتح ولا سؤال على هالجهاز للحين. تقدرون تجيبون تقدمكم من جهاز ثاني.'}</p>${n?`${url.length<=900?`<div style="display:grid;place-items:center;gap:6px">${qr(url)}<small>صوّروه من الجهاز الثاني</small></div>`:'<p>لعبتوا كثير والباركود ما يكفي، أرسلوا الرابط.</p>'}<button class="btn y" data-a="mvsend">أرسلوا الرابط</button>`:''}<label for="mvin"><b>وصلك رابط من جهاز ثاني؟ الصقه هنا</b></label><input id="mvin" class="mvin" dir="ltr" autocomplete="off" placeholder="الرابط أو الكود"><button class="btn" data-a="mvin">ضيفوه لهالجهاز</button><p style="font-size:14px">التقدم ينضاف على الموجود وما يمسح شي. الفئات اللي سويتوها ما تنتقل.</p>${onSite?'<p style="font-size:14px"><b>من الآيفون:</b> أضيفوا الموقع للشاشة الرئيسية والعبوا من الأيقونة، عشان سفاري ما يمسح تقدمكم. وإذا كنتم تلعبون من الأيقونة، الصقوا الرابط هنا بدل ما تفتحونه.</p>':''}<button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="close">إغلاق</button>`)}
function moveIn(t){inc=unpack(t);if(!inc)return toast('الرابط ناقص أو مو صحيح. انسخوه كامل مرة ثانية');
 const n=inc.add.length;sheet(`<h2>وصل تقدم من جهاز ثاني</h2><p>${n?`فيه ${ar(n)} سؤال انلعبت هناك وما انلعبت هنا. نضيفها عشان ما تطلع لكم؟`:'كل اللي فيه موجود عندكم من قبل.'}</p>${n||inc.favs.length?'<button class="btn y" data-a="mvok">ضيفوها</button>':''}<button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="close">${n?'لا، خلوها':'تمام'}</button>`)}
function moveOk(){if(!inc)return;const n=inc.add.length;for(const [id,k] of inc.add)(seen[id]??=[]).push(k);store.set('seen',seen);favs.push(...inc.favs);store.set('favs',favs);sync();inc=null;close();if(U.screen==='home')home();toast(`انضاف ${ar(n)} سؤال، ما راح تتكرر عليكم`)}
const fromHash=()=>{const t=location.hash;if(!t.startsWith('#p='))return;try{history.replaceState(null,'',location.href.split('#')[0])}catch{}moveIn(t)};
/* مراجعة أسئلة اللعبة */
const recapS=()=>{const kq=(c,q)=>MED[c.kind]?(q[3]&&typeof q[3]==='string'?q[3]:c.ask||''):c.kind==='flagok'?q[0]:c.kind==='flag'||c.kind==='map'||c.kind==='locate'||c.kind==='zoom'?c.ask||c.name:c.kind==='act'||c.kind==='taboo'||c.kind==='dare'?'':String(q[0]),ka=(c,q)=>c.kind==='act'||c.kind==='taboo'||c.kind==='dare'||c.kind==='scramble'||c.kind==='nodots'||c.kind==='reverse'?q[0]:c.kind==='close'?`${q[1]} ${q[2]}`:c.kind==='top'?q[1].split('؛').map((s,i)=>`${i+1}. ${s.split('/')[0]}`).join('، '):String(q[1]).replaceAll('؛','، ');
 sheet(`<h2>أسئلة هاللعبة</h2>${S.cats.map((id,i)=>{const c=cat(id);if(GEN[id])return '';const rows=LV.flatMap(l=>sides().map(s=>`${i}-${l}-${s}`)).filter(k=>S.done[k]!==undefined);return rows.length?`<h3>${h(c.name)}</h3>${rows.map(k=>{const q=S.qs[k],w=S.done[k];return `<div class="g rc ${w>=0?'w'+w:''}"><div>${h(kq(c,q))}<br><b>${h(ka(c,q))}</b></div><small>${w>=0?h(S.names[w]):'محد'}</small></div>`}).join('')}`:''}).join('')||'<p>ما لعبتوا ولا سؤال.</p>'}<button class="btn" data-a="close">إغلاق</button>`)};
/* سجل المواجهات بين نفس الفريقين */
const hhKey=()=>[...S.names].sort().join('|');
function versus(w){const all=store.get('h2h',{}),k=hhKey();if(!S.hh&&w>=0&&S.names[0]!==S.names[1]){S.hh=1;(all[k]??={})[S.names[w]]=(all[k][S.names[w]]||0)+1;store.set('h2h',all);save()}const o=all[k]||{},a=o[S.names[0]]||0,b=o[S.names[1]]||0;return a+b>1?`<p class="sub">المواجهات بينكم: ${h(S.names[0])} ${ar(a)}، ${h(S.names[1])} ${ar(b)}</p>`:''}
const gamesS=()=>sheet(`<h2>ألعابي</h2><button class="btn y" data-a="move">انقل تقدمي لجهاز ثاني</button>${games.length?games.map(g=>`<div class="g"><div><b>${h(g.names[0])} ${num(g.sc[0])} - ${num(g.sc[1])} ${h(g.names[1])}</b><br><small>${new Date(g.at).toLocaleDateString('ar-SA-u-ca-gregory',{day:'numeric',month:'long'})}، ${g.end?'خلصت':'باقي '+ar(g.cats.length*(g.len==18?3:6)-Object.keys(g.done).length)+' سؤال'}</small></div>${g.end?'':`<button class="btn" data-a="load:${g.id}">كمّلوها</button>`}</div>`).join(''):'<p>ما لعبتوا للحين. اختاروا ست فئات وابدؤوا.</p>'}<button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="close">إغلاق</button>`);
const scoreS=()=>sheet(`<h2>عدّلوا النقاط</h2>${[0,1].map(t=>`<div class="g"><div><b>${h(S.names[t])}</b><br><span class="d" style="font-size:34px">${num(S.sc[t])}</span></div><button class="btn ${t?'r':'b'}" data-a="adj:${t}:-100">−${ar(100)}</button><button class="btn ${t?'r':'b'}" data-a="adj:${t}:100">+${ar(100)}</button></div>`).join('')}<button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="flip">بدّلوا الدور إلى ${h(S.names[1-S.turn])}</button><button class="btn" data-a="close">تم</button>`);
let sample=null,ed=null,aiBusy=false,sure=false;
const QN=n=>`${n} ${n>10?'سؤال':'أسئلة'}`,edCount=()=>LV.reduce((a,l)=>a+ed.q[l].filter(q=>q[0].trim()&&q[1].trim()).length,0);
function editor(id){if(aiBusy)return;const c=custom.find(c=>c.id===id);ed=c?JSON.parse(JSON.stringify(c)):{id:'u'+Date.now(),name:'',q:{2:[['',''],['','']],4:[['',''],['','']],6:[['',''],['','']]}};ed.old=!!c;ed.hide=!!c;edShow()}
function edShow(msg=''){sure=false;const old=ed.old,n=edCount(),line='style="box-shadow:inset 0 0 0 2px"';
 const form=`${LV.map(l=>`<b>أسئلة ${ar(l*100)}</b>${ed.q[l].map((q,i)=>`<div style="display:grid;grid-template-columns:2fr 1fr;gap:6px"><input data-e="${l}:${i}:0" placeholder="السؤال" aria-label="السؤال" value="${h(q[0])}"><input data-e="${l}:${i}:1" placeholder="الجواب" aria-label="الجواب" value="${h(q[1])}"></div>`).join('')}`).join('')}`;
 sheet(`<h2>${old?'تعديل الفئة':'سوّوا فئتكم'}</h2><label>اسم الفئة أو الموضوع<input id="ename" maxlength="24" value="${h(ed.name)}" placeholder="مثلًا: مسلسل شباب البومب"></label>
 ${ed.hide?`<div class="hush"><b>${QN(n)} جاهزة ومخبّية</b><span>ما راح تشوفونها إلا وقت اللعب، عشان تلعبون كلكم.</span></div>`:''}
 ${sample?`<button class="btn ${ed.hide?'p':'y'}" ${ed.hide?line:''} data-a="ai" id="aib">${ed.hide?'زيدوا أسئلة جديدة':'خلوا كلود يكتب الأسئلة'}</button><p id="aim" role="status" style="font-size:14px">${h(msg)||(ed.hide?'':'يكتب 24 سؤال ويراجعها، وما تطلع لكم لا الأسئلة ولا الأجوبة. ياخذ له دقيقة أو أكثر.')}</p>`:''}
 ${ed.hide?`<button class="btn p" ${line} data-a="unhide" id="unh">اكشفوا الأسئلة وعدّلوها</button>`:sample&&!n?`<details class="box"><summary>أو اكتبوها بأنفسكم</summary><div style="display:grid;gap:14px;padding-bottom:12px">${form}</div></details>`:form}
 <p id="eerr" role="alert" style="color:var(--red);font-weight:700"></p><div class="row"><button class="btn ${ed.hide?'y':''}" data-a="esave" id="esv">احفظوها</button><button class="btn p" ${line} data-a="close">إلغاء</button>${old?'<button class="btn r" data-a="edel">احذفوها</button>':''}</div>`);if(ed.name)document.activeElement?.blur?.()}
const qList=a=>(Array.isArray(a)?a:[]).filter(q=>Array.isArray(q)&&q[0]&&q[1]).map(q=>[String(q[0]).trim(),String(q[1]).trim()]);
const aiForm='رد بـJSON فقط بهالشكل: {"easy":[["السؤال","الجواب"]],"medium":[["السؤال","الجواب"]],"hard":[["السؤال","الجواب"]]}';
async function ai(){if(aiBusy)return;const n=ed.name.trim();if(!n)return $('#eerr').textContent='اكتبوا الموضوع أول.';
 const me=ed,had=LV.flatMap(l=>ed.q[l]).filter(q=>q[0].trim()&&q[1].trim()),say=t=>{const m=$('#aim');if(m&&ed===me)m.textContent=t};
 document.activeElement?.blur?.();$('#eerr').textContent='';aiBusy=true;document.querySelectorAll('.sheet button,.sheet input').forEach(b=>b.disabled=true);say('يكتب الأسئلة...');
 const pack=r=>({2:qList(r?.easy),4:qList(r?.medium),6:qList(r?.hard)}),good=o=>LV.every(l=>o[l].length>=2);let msg='',o;
 try{o=pack(await sample.json(`اكتب أسئلة مسابقات بالعربي بلهجة سعودية بيضاء عن موضوع: ${JSON.stringify(n)}.
ثمان أسئلة سهلة، ثمان متوسطة، ثمان صعبة، ومتنوعة وما يتكرر فيها جواب.
القواعد:
- كل سؤال له جواب واحد قصير ومؤكد وما يتغير مع الوقت.
- لا تكتب سؤال إذا ما كنت متأكد من جوابه.
- لا تذكر الجواب داخل السؤال، ولا يكون جواب أي سؤال هو اسم الموضوع نفسه.
- السؤال أقل من 90 حرف، والجواب من كلمة إلى أربع كلمات.${had.length?`\n- هذي أسئلة عندنا، لا تكررها: ${JSON.stringify(had.map(q=>q[0]))}`:''}
${aiForm}`,{cache:false}));
  if(!good(o))throw 0;
  say('يراجع الأجوبة...');
  try{const web=!!(await sample.limits?.())?.webSearch;
   const c=pack(await sample.json(`هذي أسئلة مسابقات عن ${JSON.stringify(n)}. اللاعبين ما راح يشوفونها قبل اللعب، فلازم تكون صحيحة.
راجع كل سؤال وجوابه${web?'، وابحث في الويب عن أي معلومة ما أنت متأكد منها':''}. صحّح الغلط، واحذف أي سؤال ما تأكدت منه أو له أكثر من جواب صحيح أو جوابه مكتوب فيه أو جوابه هو اسم الموضوع. لا تضيف أسئلة جديدة.
${JSON.stringify({easy:o[2],medium:o[4],hard:o[6]})}
${aiForm}`,{cache:false,...(web?{webSearch:true}:{})}));
   if(good(c))o=c;else msg='انكتبت، بس ما قدر يراجع الأجوبة. ممكن تلقون فيها غلط.'}
  catch{msg='انكتبت، بس ما قدر يراجع الأجوبة. ممكن تلقون فيها غلط.'}
  if(ed!==me)return;const seenQ=new Set(had.map(q=>norm(q[0])));
  for(const l of LV)ed.q[l]=[...ed.q[l].filter(q=>q[0].trim()&&q[1].trim()),...o[l].filter(q=>!seenQ.has(norm(q[0]))&&seenQ.add(norm(q[0])))];
  ed.hide=true;aiBusy=false;edShow(msg||'خلصت وراجعها. احفظوها والعبوا.')}
 catch(e){aiBusy=false;if(ed===me){edShow(e?.code==='rate_limited'?'وصلتوا حد الاستخدام، جرّبوا بعد شوي أو اكتبوها بأنفسكم.':e?.code==='not_granted'?'لازم توافقون إن اللعبة تستخدم كلود. جرّبوا مرة ثانية.':'ما زبطت هالمرة. جرّبوا مرة ثانية أو اكتبوها بأنفسكم.')}}
 finally{aiBusy=false}}


/* ===== الأوامر ===== */
const ACT={
 pick(id){const i=U.picks.indexOf(id);if(i>=0)U.picks.splice(i,1);else if(U.picks.length<6){U.picks.push(id);if(!left(id))toast(`لعبتوا كل أسئلة «${cat(id).name}»، بيرجع لكم أقدمها`)}else return toast('اخترتوا ست فئات خلاص');sfx.tap();refresh()},
 fav(id){favs=favs.includes(id)?favs.filter(x=>x!==id):[...favs,id];store.set('favs',favs);sync();sfx.tap();refresh()},
 pack(i){U.picks=window.PACKS[i][2].filter(id=>cat(id).name);sfx.pow();refresh();toast(lat(window.PACKS[i][0])+' جاهزة')},
 /* نص الفئات من الأقسام اللي يحبونها والنص الثاني من أي قسم، واللي ما انلعبت أول، وما يتكرر قسم */rand(){const p=mix(allCats().filter(c=>!U.picks.includes(c.id)&&left(c.id)>0)),old=c=>GEN[c.id]||seen[c.id]?.length?1:0,lk={};for(const c of XC)lk[c.sec]=(lk[c.sec]||0)+(GEN[c.id]?0:seen[c.id]?.length||0)+(favs.includes(c.id)?15:0);const top=Object.keys(lk).filter(s=>lk[s]>0).sort((a,b)=>lk[b]-lk[a]).slice(0,6).map(Number);p.sort((a,b)=>old(a)-old(b));
  while(U.picks.length<6&&p.length){const u=U.picks.map(id=>cat(id).sec),fit=c=>!u.includes(c.sec)&&SEC[c.sec]!=='للصغار';let i=U.picks.length%2?-1:p.findIndex(c=>fit(c)&&top.includes(c.sec));if(i<0)i=p.findIndex(fit);U.picks.push(p.splice(i<0?0:i,1)[0].id)}sfx.pow();refresh()},
 sec(i){U.sec=+i;U.find='';home();scrollTo(0,0);$('.chips .on')?.scrollIntoView({inline:'center',block:'nearest'})},
 rule(id){const c=cat(id);sheet(`<h2>${h(c.name)}</h2><p>${h(c.rule)}</p><button class="btn" data-a="close">تمام</button>`)},
 guide,thm(){prefs.dark=!prefs.dark;store.set('prefs',prefs);document.documentElement.classList.toggle('dk',prefs.dark);document.querySelectorAll('[data-a=thm]').forEach(b=>{b.innerHTML=thmH(b.classList.contains('thm'));b.setAttribute('aria-label',thmL())})},games:gamesS,close,setup,start,home(){if(S&&!S.end)save();S=null;U.cup=null;try{sessionStorage.removeItem('mjd.live')}catch{}home();scrollTo(0,0)},
 load(id){S=JSON.parse(JSON.stringify(games.find(g=>g.id===id)));close();preload();delete S.fin;if(S.cur){if(GAME[cur().cat.kind]&&S.cur.phase==='ask')S.cur.phase='ready';const x=cur();if(x.phase==='ask'){show();const a=own(x),b=times(x.cat.kind)[1],m=x.call?45:x.side===S.turn?a:(b||T2());clock.start(m,timeUp);clock.stop();clock.left=Math.min(m,S.cur.left??m);clock.show();toast('الوقت موقّف، كمّلوه إذا جهزتوا')}else{if(x.phase==='mem')S.cur.phase='ready';show()}}else board()},
 pw(t,k){const a=U.pw[t],i=a.indexOf(k);if(i>=0)a.splice(i,1);else if(a.length<3)a.push(k);else return toast('ثلاث بس، شيلوا وحدة أول');const y=scrollY;setup();scrollTo(0,y)},
 pref(k,v){if(k==='first')U.first=+v;else prefs[k]=+v;const y=scrollY,p=$('#ppl').value;setup();$('#ppl').value=p;scrollTo(0,y)},
 split(){const p=mix($('#ppl').value.split(/[\n,،]/).map(s=>s.trim()).filter(Boolean));$('#splitOut').textContent=p.length<2?'اكتبوا اسمين على الأقل.':[0,1].map(t=>U.names[t]+': '+p.filter((_,i)=>i%2===t).join('، ')).join(' | ')},
 arm(p){S.arm=S.arm===p?null:p;sfx.pow();board()},open:open_,go(){const x=cur();if(MEMK[x.cat.kind]){S.cur.phase='mem';show();if(x.cat.kind==='cups')cupsRun(x);const id=S.cur;setTimeout(()=>{if(S?.cur===id&&id.phase==='mem')go()},x.q[3].s*1000)}else go()},
 pass,reveal,win,use,wrongs:wrongS,wrong,bads:badS,badcopy(){(navigator.clipboard?.writeText(bad.map(b=>`${b.n} (${b.l}): ${b.q} = ${b.a}`).join('\n'))||Promise.reject()).then(()=>toast('انتسخت'),()=>toast('ما قدرنا ننسخ من هالمتصفح'))},badclear(){bad=[];store.set('bad',bad);close();home()},tune(){playTune(cur().q[3])},snd(){playSnd(cur().q[0])},credits,
 bidder(t){S.cur.side=+t;show()},bid(d){S.cur.bid=Math.max(1,S.cur.bid+ +d);show()},
 hold(){const v=$('#vid');if(clock.on){clock.stop();stopTune();v?.pause()}else{clock.run();v?.play().catch(()=>{})}const b=document.querySelector('[data-a=hold]');b.innerHTML=clock.on?IC.pause:IC.go;b.setAttribute('aria-label',clock.on?'وقّف الوقت':'كمّل الوقت')},
 back(){const x=cur();clock.on&&ACT.hold();sheet(`<h2>ترجعون للوحة؟</h2><p>السؤال ما ينحسب وتقدرون تفتحونه مرة ثانية.</p><div class="row"><button class="btn" data-a="leave">رجّعونا</button><button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="close">كمّلوا السؤال</button></div><button class="lnk" data-a="quit">أنهوا اللعبة كلها</button>`)},
 leave(){close();if(S.cur?.xt&&S.xt)S.xt[S.turn]=S.cur.xt;if(S.cur?.arm)S.used[S.turn]=S.used[S.turn].filter(p=>p!==S.cur.arm);board()},
 wheel:wheelS,spin,whok(){close();if(U.screen==='board')board()},
 undo(){const u=S.undo;S.sc=u.sc;S.turn=u.turn;S.st=u.st;delete S.done[u.k];S.undo=null;S.arm=null;board();toast('رجّعنا آخر سؤال')},
 score:scoreS,adj(t,v){S.sc[t]+=+v;board();scoreS()},flip(){S.turn=1-S.turn;S.arm=null;close();board()},
 mute(){muted=!muted;store.set('mute',muted);board()},full(){const d=document;try{(d.fullscreenElement?d.exitFullscreen():d.documentElement.requestFullscreen())?.catch?.(()=>toast('المتصفح ما يسمح بملء الشاشة هنا'))}catch{toast('المتصفح ما يسمح بملء الشاشة هنا')}},
 quit,od:ordPick,odok:ordLock,odman(){delete S.cur.who;show()},hint:nextClue,/* نبدّل صاحب المركز: محد، ثم الأول، ثم الثاني */tpfix(i){const tp=S.cur.tp=tpO(cur()),t=tp.f[i];if(t===undefined)tp.f[i]=0;else if(t===0)tp.f[i]=1;else delete tp.f[i];S.cur.tpv=1;sfx.tap();show();save()},move:moveS,recap:recapS,mvin(){moveIn($('#mvin').value)},mvok:moveOk,mvsend(){const url=SITE+'#p='+pack(),cp=()=>(navigator.clipboard?.writeText(url)||Promise.reject()).then(()=>toast('انتسخ الرابط، أرسلوه للجهاز الثاني'),()=>{const i=$('#mvin');if(i){i.value=url;i.select()}toast('انسخوا الرابط من المربع')});navigator.share?navigator.share({title:'تقدمي في ديربي المجلس',url}).catch(e=>e?.name==='AbortError'?0:cp()):cp()},lt(i){const a=(S.cur.lt??={})[S.cur.side]??={};a[i]=a[i]?0:1;sfx.tap();show();save()},finish(){close();finish()},
 card:cardS,cardgo(){navigator.share({files:[cardF]}).catch(()=>{})},again(){S=null;home();scrollTo(0,0)},copy(){const t=`ديربي المجلس\n${S.names[0]} ${ar(S.sc[0])} - ${ar(S.sc[1])} ${S.names[1]}\nالفئات: ${S.cats.map(i=>cat(i).name).join('، ')}`;(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>toast('انتسخت النتيجة'),()=>toast('ما قدرنا ننسخ من هالمتصفح'))},
 share(){const u=location.href.split(/[?#]/)[0];navigator.share?navigator.share({title:'ديربي المجلس',url:u}).catch(()=>{}):(navigator.clipboard?.writeText(u)||Promise.reject()).then(()=>toast('انتسخ الرابط'),()=>toast('انسخوا الرابط من المتصفح'))},cup:cupView,cupnew:cupNew,cupwin:cupWin,cupdel(){cup=null;cupSave();home();cupView()},cupgo(i,j){const m=cup.r[i][j];U.names=[m.a,m.b];U.cup=[+i,+j];U.sec=-1;U.picks=[];home();scrollTo(0,0);toast('اختاروا فئات المواجهة')},
 edit:editor,ai,unhide(){if(!sure){sure=true;$('#unh').textContent='بتنحرق عليكم. متأكدين؟ اضغطوا مرة ثانية';return}ed.hide=false;edShow()},esave(){const n=ed.name.trim();const q={};for(const l of LV)q[l]=ed.q[l].map(a=>a.map(s=>s.trim())).filter(a=>a[0]&&a[1]);if(!n)return $('#eerr').textContent='ناقص اسم الفئة.';if(LV.some(l=>q[l].length<2))return $('#eerr').textContent='لازم سؤالين كاملين على الأقل لكل مستوى.';custom=[...custom.filter(c=>c.id!==ed.id),{id:ed.id,name:n,q}];store.set('custom',custom);sync();if(!ed.old)delete seen[ed.id];close();U.sec=MINE;U.find='';home();toast('انحفظت الفئة')},
 edel(){custom=custom.filter(c=>c.id!==ed.id);U.picks=U.picks.filter(p=>p!==ed.id);store.set('custom',custom);sync();close();home()}};
/* ===== لعبة حروف: خلية 5 في 5، كل حرف سؤال جوابه يبدأ فيه ===== */
const HXN=5,HXCATS='gen,first,hist,invent,space,sci,body,med,animal,sea,plant,capital,cap2,land,nature,islands,worldfood,weather,gems,leaders,ksa,cities,where,islam,quran,prophets,sahaba,sira,islhist,tales,myth,sport,ksafood,food,arabs,travel,flagcol,customs,scholars,novels,jobs,camels,desert,coffee,letters,letislam,letfoot,sateam,wc,nick,weird,origin,tabarak'.split(',');
let HX=store.get('hx',null),hxPool=null;const hxP={r:1,lv:0,t:30,...store.get('hxp',{})};
const hxSave=()=>store.set('hx',HX),hx0=a=>{let t=a.replace(/\([^)]*\)/g,'').replace(/[«»"ًٌٍَُِّْـ]/g,'').trim();if(!t||/[A-Za-z0-9٠-٩\/،؛+٪٫.]/.test(t)||t.split(/\s+/).length>3||/ (أو|ولا|و) | و[ء-ي]+$/.test(t)||/^(غزوة|غار|جزيرة|جزر|جبل|نهر|بحيرة|شلالات|سورة|مدينة|حرب|معركة|بحر|دولة|قلعة|برج|مسجد|صلاة|يوم|شهر|ليلة|النبي|الملك|الشيخ|الأمير|مهرجان|منطقة) /.test(t))return null;t=t.replace(/^ال(?=[ء-ي]{2})/,'');const c=t[0].replace(/[أإآ]/,'ا');return window.HURUF[c]?c:null};
function hxAll(){if(hxPool)return hxPool;hxPool={};for(const l in window.HURUF)hxPool[l]=window.HURUF[l].map(q=>({c:'huruf',l:2,q}));
 for(const id of HXCATS)for(const l of LV)for(const q of window.BANK[id]?.[l]||[]){if(/^(كم|سم[ّو]|كم[ّل])/.test(q[0]))continue;const m=/^حرف [ء-ي]+: /.exec(q[0]),c=hx0(String(q[1]));if(c)hxPool[c].push({c:id,l,q,t:m?q[0].slice(m[0].length):q[0]})}return hxPool}
const hxAns=a=>a.replace(/\([^)]*\)/g,'').replace(/^ال/,'').trim();
function hxDraw(L){const lv=HX.lv,ok=e=>!isBad(e.c,e.q)&&!HX.used.includes(L+hxAns(e.q[1])),fit=e=>lv==1?e.l===2:lv==2?e.l>2:true,un=e=>!(seen[e.c]||[]).includes(key(e.q)),all=hxAll()[L].filter(ok);
 const pool=[all.filter(e=>fit(e)&&un(e)),all.filter(un),all.filter(fit),all,hxAll()[L]].find(a=>a.length),e=pick(pool);HX.used.push(L+hxAns(e.q[1]));mark(e.c,e.q);return {c:e.c,k:key(e.q),q:e.t||e.q[0],a:e.q[1],n:e.q[2]||'',l:e.l}}
function hxSetup(){U.screen='hset';clock.stop();stopTune();scrollTo(0,0);const seg=(l,k,o)=>`<div><b>${l}</b><div class="seg">${o.map(([v,n])=>`<button data-a="hxpref:${k}:${v}" class="${hxP[k]==v?'on':''}">${n}</button>`).join('')}</div></div>`;
 app.innerHTML=`<div class="sadu"></div><div class="wrap"><header class="top"><h2 class="logo">لعبة حروف</h2><button class="btn" data-a="home">الرئيسية</button></header>${HX&&!HX.end?`<div class="resume"><b>لعبة ما خلصت: ${h(HX.names[0])} ضد ${h(HX.names[1])}</b><button class="btn y" data-a="hxres">كمّلوها</button></div>`:''}
 <div class="hxs"><div>${hxSvg({cells:[...'محبردفسكطلنتعقجشهزخاصيثغو'],own:[0,0,-1,1,-1,-1,0,-1,1,-1,-1,-1,0,1,-1,-1,1,-1,0,-1,-1,1,-1,-1,0]},0)}</div><div class="hxf"><ol><li>اختاروا حرف، ويطلع سؤال جوابه يبدأ فيه («ال» ما تنحسب).</li><li>أول فريق يعرف يضغط زره ويجاوب خلال 10 ثواني.</li><li>صح، الحرف لكم. غلط، ياخذ الفريق الثاني سؤال لحاله على نفس الحرف.</li><li><b style="color:var(--blue)">الأزرق</b> يوصّل من اليمين لليسار، و<b style="color:var(--red)">الأحمر</b> من فوق لتحت. أول من يوصّل يفوز.</li></ol>
 ${[0,1].map(t=>`<label><b>الفريق ${t?'الأحمر':'الأزرق'}</b><input class="mvin" data-name="${t}" maxlength="16" value="${h(U.names[t])}"></label>`).join('')}
 ${seg('كم جولة؟','r',[[1,'جولة'],[2,'أفضل من 3'],[3,'أفضل من 5']])}${seg('الأسئلة','lv',[[1,'سهلة'],[0,'منوّعة'],[2,'أصعب']])}${seg('وقت السؤال','t',[[20,'20 ث'],[30,'30 ث'],[45,'45 ث'],[60,'دقيقة']])}<button class="btn big" data-a="hxgo">ابدؤوا</button></div></div></div>`}
function hxNew(){const L=[...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'],rare=mix([...'ثذظضويغخط']).slice(0,3);return mix(L.filter(l=>!rare.includes(l)))}
function hxGo(){store.set('names',U.names);store.set('hxp',hxP);S=null;HX={names:U.names.map((n,i)=>n.trim()||['الأزرق','الأحمر'][i]),w:[0,0],need:hxP.r,lv:hxP.lv,t:hxP.t,cells:hxNew(),own:Array(25).fill(-1),turn:R(2),cur:null,used:[],end:0};hxBoard()}
const hxNb=i=>{const r=i/HXN|0,c=i%HXN,o=r%2;return [[r,c-1],[r,c+1],[r-1,c-1+o],[r-1,c+o],[r+1,c-1+o],[r+1,c+o]].filter(([a,b])=>a>=0&&b>=0&&a<HXN&&b<HXN).map(([a,b])=>a*HXN+b)};
function hxPath(own,t){const st=[],pr={};for(let i=0;i<25;i++)if(own[i]===t&&(t?i<HXN:i%HXN===0)){st.push(i);pr[i]=-1}while(st.length){const i=st.shift();if(t?i>=20:i%HXN===HXN-1){const p=[];for(let j=i;j>=0;j=pr[j])p.push(j);return p}for(const j of hxNb(i))if(own[j]===t&&!(j in pr)){pr[j]=i;st.push(j)}}return null}
const HXD=(()=>{const P=[[0,-59],[50,-13],[50,13],[0,59],[-50,13],[-50,-13]],o=[];P.forEach((p,i)=>{const a=P[(i+5)%6],b=P[(i+1)%6],t=(q,k)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);return [p[0]+(q[0]-p[0])*k/d,p[1]+(q[1]-p[1])*k/d].map(v=>v.toFixed(1)).join(' ')},k=i%3?9:17;o.push((i?'L':'M')+t(a,k)+'Q'+p.join(' ')+' '+t(b,k))});return o.join('')+'z'})();
const hxCh=l=>l==='ا'?'أ':l==='ه'?'هـ':l;
function hxSvg(g,live,path=[],hi=-1){const w=100,W=550,H=406,m=g.own?24:16,A=-m,B=W+m,C=-m,D=H+m,mx=W/2,my=H/2,cell=(l,i)=>{const r=i/HXN|0,c=i%HXN,x=w/2+c*w+(r%2)*w/2,y=59+r*72,o=g.own?g.own[i]:-1;return `<g class="hc o${o} ${path.includes(i)?'win':''} ${i===hi?'hi':''}" transform="translate(${x} ${y})" ${live&&o<0?`data-a="hxpick:${i}" role="button" tabindex="0" aria-label="حرف ${l}"`:''}><path d="${HXD}"/><text y="15">${hxCh(l)}</text></g>`};
 return `<svg class="hx" viewBox="${A} ${C} ${W+2*m} ${H+2*m}" role="${live?'group':'img'}" aria-label="${hi<0?'خريطة الحروف':'خريطة الحروف، والمطلوب حرف '+g.cells[hi]}">${g.own?`<clipPath id="hc"><rect x="${A}" y="${C}" width="${W+2*m}" height="${H+2*m}" rx="26"/></clipPath><g clip-path="url(#hc)"><path fill="#1549b5" d="M${A} ${C}L${mx} ${my}L${A} ${D}zM${B} ${C}L${mx} ${my}L${B} ${D}z"/><path fill="#c9231f" d="M${A} ${C}L${mx} ${my}L${B} ${C}zM${A} ${D}L${mx} ${my}L${B} ${D}z"/></g>`:`<rect class="pn" x="${A}" y="${C}" width="${W+2*m}" height="${H+2*m}" rx="22"/>`}${g.cells.map((l,i)=>i===hi?'':cell(l,i)).join('')}${hi<0?'':cell(g.cells[hi],hi)}</svg>`}
const LTC={letters:1,letislam:1,letfoot:1},LTN={'الألف':'ا','الباء':'ب','التاء':'ت','الثاء':'ث','الجيم':'ج','الحاء':'ح','الخاء':'خ','الدال':'د','الذال':'ذ','الراء':'ر','الزاي':'ز','السين':'س','الشين':'ش','الصاد':'ص','الضاد':'ض','الطاء':'ط','الظاء':'ظ','العين':'ع','الغين':'غ','الفاء':'ف','القاف':'ق','الكاف':'ك','اللام':'ل','الميم':'م','النون':'ن','الهاء':'ه','الواو':'و','الياء':'ي'};
const ltQ=x=>{if(!LTC[x.cat.id])return null;const q=String(x.q[0]),m=/حرف (ال[ء-ي]+)(: )?/.exec(q),l=m&&LTN[m[1]];return l?{l,t:m[2]?q.slice(m.index+m[0].length):q}:null};
const lmH=(top,map)=>`<div class="lmq">${top}</div><div class="lmb">${map}</div>`;
const ltMap=(q,l)=>{const o=[...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'].filter(c=>c!==l).sort((a,b)=>hash(a+q)-hash(b+q)).slice(0,24);o.splice(hash(q)%25,0,l);return hxSvg({cells:o},0,[],o.indexOf(l))};
const hxPlate=t=>`<div class="plate t${t} ${HX.turn===t&&!HX.win?'on':''}"><span>${h(HX.names[t])}<small>${t?'من فوق لتحت':'من اليمين لليسار'}</small></span>${HX.need>1?`<b>${num(HX.w[t])}</b>`:''}</div>`;
function hxBoard(){U.screen='hb';vh();HX.cur=null;clock.stop();hxSave();const p=HX.win?hxPath(HX.own,HX.win-1)||[]:[];
 app.innerHTML=`<div class="hbd"><div class="sadu"></div><div class="score">${hxPlate(0)}${hxPlate(1)}</div><div class="hbx">${hxSvg(HX,!HX.win,p)}</div><div class="bar">${HX.win?`<b>${h(HX.names[HX.win-1])} وصّلوا الطرفين</b><span class="sp"></span><button class="btn" data-a="${HX.end?'hxend':'hxnext'}">${HX.end?'النتيجة':'الجولة الجاية'}</button>`:`<b>${h(HX.names[HX.turn])}، اختاروا حرف</b><span class="sp"></span><button class="chip" data-a="hxflip">بدّلوا الدور</button><button class="chip" data-a="hxquit">إنهاء اللعبة</button>`}</div></div>`}
function hxPick(i){HX.cur={i:+i,...hxDraw(HX.cells[i]),ph:'ask',side:-1,tried:[],solo:0};sfx.tap();hxShow();clock.start(HX.t,()=>{toast('خلص الوقت');hxRev()});hxSave()}
function hxBuzz(t,s=10){const c=HX.cur;c.ph='buzz';c.side=+t;c.tried.push(+t);sfx.pow();hxShow();clock.start(s,()=>{toast('خلص وقت '+HX.names[c.side]);c.solo||c.tried.length>1?hxRev():hxBuzz(1-c.side,15)});hxSave()}
function hxRev(){clock.stop();HX.cur.ph='ans';sfx.tap();hxShow();hxSave()}
function hxShow(){U.screen='hq';const c=HX.cur,L=HX.cells[c.i],an=c.ph==='ans',bz=c.ph==='buzz',t=c.side,o=1-t,N=HX.names,big=(a,x,k)=>`<button class="btn big ${k}" data-a="${a}">${x}</button>`;
 const foot=c.ph==='ask'?`<div class="row">${big('hxbuzz:0',h(N[0])+' عرفوها','b')}${big('hxbuzz:1',h(N[1])+' عرفوها','r')}</div><button class="lnk" data-a="hxrev">محد يعرف، ورّونا الجواب</button>`
 :bz?`<div class="row">${!c.solo&&c.tried.length<2?big('hxpass','ما عرفوا، حوّلوه '+h(li(N[o])),'p'):''}${big('hxrev','الجواب','y')}</div>`
 :t<0?`<div class="row">${big('hxmore','سؤال ثاني لنفس الحرف','y')}${big('hxback','ارجعوا للحروف','p')}</div>`
 :`<div class="row">${big('hxok','صح، الحرف '+h(li(N[t])),t?'r':'b')}${big('hxno',c.solo||c.tried.length>1?'غلط، الحرف يبقى فاضي':'غلط، سؤال ثاني '+h(li(N[o])),'')}</div>`;
 app.innerHTML=`<div class="q ${an?'ans':bz?'t'+t:'shared'}"><div class="qh"><span class="hxl">${L==='ا'?'أ':L==='ه'?'هـ':L}</span><div><b>الجواب يبدأ بحرف ${L==='ا'?'الألف':L}</b>${c.ph==='ask'?'أول من يعرف يضغط زره':t>=0?`عند ${h(N[t])}${c.solo?'، لحالهم':''}`:''}</div>${an?'':'<div class="clock" id="clk" role="timer"></div>'}</div><div class="tl">${an?'':'<i id="tl"></i>'}</div><main class="qb lm">${lmH(an?`<p class="sub">${h(c.q)}</p><div class="ansT" data-fit data-max="120">${h(c.a)}</div>${c.n?`<p class="sub">${h(c.n)}</p>`:''}`:`<div class="qt" data-fit>${h(c.q)}</div>${bz?`<p class="sub">${h(N[t])}، وش الجواب؟</p>`:''}`,hxSvg(HX,0,[],c.i))}</main><footer class="qf">${foot}${an?'<button class="lnk" data-a="hxsw" style="padding:4px 0;min-height:36px;font-size:14px;font-weight:600">بدّلوا السؤال</button>':''}</footer></div>`;clock.show();fitAll()}
function hxOk(){const c=HX.cur,t=c.side;HX.own[c.i]=t;HX.turn=t;sfx.ok();if(hxPath(HX.own,t)){HX.win=t+1;HX.w[t]++;if(HX.w[t]>=HX.need)HX.end=1;sfx.win()}hxBoard();splash('bm t'+t,`<div><small>${HX.win?'وصّلوا الطرفين':'الحرف لكم'}</small><b>${h(HX.names[t])}</b><strong>${HX.cells[c.i]}</strong></div>`,HX.win?1600:950);if(HX.end){const g=HX;setTimeout(()=>{if(HX===g&&U.screen==='hb')hxEnd()},window.__fast?50:3200)}}
function hxNo(){const c=HX.cur,o=1-c.side;sfx.no();if(c.solo||c.tried.length>1){HX.turn=1-HX.turn;hxBoard();return toast('الحرف يبقى فاضي، والدور عند '+HX.names[HX.turn])}HX.cur={i:c.i,...hxDraw(HX.cells[c.i]),ph:'buzz',side:o,tried:[],solo:1};hxBuzz(o,HX.t);toast('سؤال جديد '+li(HX.names[o])+' لحالهم')}
function hxEnd(){U.screen='hend';const w=HX.win-1,col=['#f3b229','#fff7e4','#1c1510','#0c5c52'];clap();const n=[0,1].map(t=>HX.own.filter(o=>o===t).length);
 app.innerHTML=`<div class="end t${w}"><div class="sadu"></div><div class="conf" aria-hidden="true">${Array.from({length:40},()=>`<i style="left:${R(100)}%;background:${pick(col)};animation-duration:${2.5+Math.random()*3}s;animation-delay:-${Math.random()*5}s"></i>`).join('')}</div><div class="in"><p class="sub">بطل الحروف</p><h1>${h(HX.names[w])}</h1><div class="vs">${[0,1].map(t=>`<div><small>${h(HX.names[t])}</small>${num(HX.need>1?HX.w[t]:n[t])}</div>`).join('')}</div><p class="sub">${HX.need>1?'جولات':'حروف'}</p><div class="row" style="width:min(560px,100%)"><button class="btn y big" data-a="hxgo">لعبة ثانية</button><button class="btn p big" data-a="home">الرئيسية</button></div></div></div>`}
Object.assign(ACT,{hx(){U.cup=null;hxSetup()},hxpref(k,v){hxP[k]=+v;const y=scrollY;hxSetup();scrollTo(0,y)},hxgo:hxGo,hxres(){S=null;if(HX.end)return hxEnd();HX.cur=null;hxBoard()},hxpick:hxPick,hxbuzz:t=>hxBuzz(t),hxrev:hxRev,hxok:hxOk,hxno:hxNo,hxend:hxEnd,hxpass(){hxBuzz(1-HX.cur.side,15)},hxmore(){close();const t=HX.turn;hxPick(HX.cur.i);HX.turn=t},hxback(){HX.turn=1-HX.turn;hxBoard()},hxflip(){HX.turn=1-HX.turn;hxBoard()},
 hxnext(){HX.turn=2-HX.win;HX.win=0;HX.cells=hxNew();HX.own=Array(25).fill(-1);hxBoard()},hxquit(){sheet(`<h2>تنهون اللعبة؟</h2><p>${h(HX.names[0])} معهم ${ar(HX.own.filter(o=>o===0).length)} حروف، و${h(HX.names[1])} معهم ${ar(HX.own.filter(o=>o===1).length)}.</p><button class="btn y" data-a="hxstop">أنهوها</button><button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="hxlater">احفظوها ونكمّلها بعدين</button><button class="btn" data-a="close">كمّلوا اللعب</button>`)},hxstop(){close();HX=null;hxSave();home();scrollTo(0,0)},hxlater(){close();hxSave();home();scrollTo(0,0)},
 hxsw(){sheet(`<h2>تبدّلون السؤال؟</h2><p>نعطيكم سؤال ثاني لنفس الحرف.</p><button class="btn y" data-a="hxmore">السؤال سليم، بس نبي غيره</button><button class="btn" data-a="hxbad">فيه غلط، بلّغوا عنه وبدّلوه</button><button class="btn p" style="box-shadow:inset 0 0 0 2px" data-a="close">كمّلوا عادي</button>`)},hxbad(){const c=HX.cur;if(!bad.some(b=>b.c===c.c&&b.k===c.k)){bad.push({c:c.c,k:c.k,n:'حروف '+HX.cells[c.i],l:c.l*100,q:c.q,a:c.a,at:Date.now()});store.set('bad',bad);sendBad()}ACT.hxmore();toast('هذا سؤال بداله')}});

addEventListener('click',e=>{document.querySelector('.toast')?.remove();if(e.target.classList?.contains('veil'))return aiBusy?toast('انتظروا لين يخلص كلود'):close();const b=e.target.closest?.('[data-a]');if(!b||b.disabled)return;const [a,...r]=b.dataset.a.split(':');ACT[a]?.(...r)});
addEventListener('input',e=>{const t=e.target;if(t.id==='find'){U.find=t.value;$('#packs').innerHTML=packsHTML();$('#list').innerHTML=listHTML()}else if(t.dataset.g){(S.cur.g??=['',''])[t.dataset.g]=t.value}else if(t.dataset.name)U.names[t.dataset.name]=t.value;else if(t.id==='ename')ed.name=t.value;else if(t.dataset.e){const [l,i,j]=t.dataset.e.split(':');ed.q[l][i][j]=t.value}});
const pk=on=>e=>{const b=e.target.closest?.('[data-peek]');if(on&&!b)return;const p=$('#pk');if(p){p.textContent=on?p.dataset.t:'';if(on&&S?.cur){const v=apic(cur());if(v)p.innerHTML=`<span class="apk">${v}</span>`+p.innerHTML}on&&e.cancelable&&e.preventDefault()}};
addEventListener('pointerdown',pk(1));addEventListener('pointerup',pk(0));addEventListener('pointercancel',pk(0));addEventListener('contextmenu',e=>{if(e.target.closest?.('[data-peek]'))e.preventDefault()});
addEventListener('keydown',e=>{if(e.key==='Escape')return aiBusy?0:close();if(over.innerHTML||/INPUT|TEXTAREA/.test(e.target.tagName)||U.screen!=='q'||!S?.cur)return;const p=S.cur.phase,c=s=>{const b=document.querySelector(`[data-a="${s}"]`);if(b){e.preventDefault();b.click()}};
 if(p==='ask'&&GAME[cur().cat.kind]){const i={KeyL:0,ArrowRight:0,KeyA:1,ArrowLeft:1}[e.code];if(i!==undefined&&!e.repeat){e.preventDefault();document.querySelector(`.hf[data-h="${i}"]`)?.dispatchEvent(new PointerEvent('pointerdown',{cancelable:true}))}return}if(e.code==='Space')c(p==='ask'?'reveal':p==='ready'?'go':'');else if(e.code==='KeyP')c('pass');else if(p==='ans'){if(e.key==='1')c('win:0');if(e.key==='2')c('win:1');if(e.key==='0')c('win:no')}});
addEventListener('resize',()=>{if(U.screen==='q'||U.screen==='hq')fitAll()});

/* ارتفاع الشاشة الفعلي، حتى لو التطبيق حاط شريط فوق الصفحة */
const vh=()=>{const v=innerHeight-(app.getBoundingClientRect().top+scrollY)-(parseFloat(getComputedStyle(document.body).paddingBottom)||0);document.documentElement.style.setProperty('--vh',(v>240?v:innerHeight)+'px')};vh();addEventListener('resize',vh);addEventListener('load',vh);

/* ===== التشغيل ===== */
const boot=d=>{let id=d?.live;try{id??=sessionStorage.getItem('mjd.live')}catch{}if(d?.U)Object.assign(U,d.U);const g=id&&games.find(g=>g.id===id&&!g.end);if(g)ACT.load(id);else if(U.screen==='setup'&&U.picks.length===6)setup();else if(U.screen==='cup'&&cup)cupView();else home()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({U,live:U.screen==='board'||U.screen==='q'?S?.id:''}));
hot?.ready?hot.ready(boot):boot(hot?.data);
document.fonts?.ready.then(()=>{if(U.screen==='q'||U.screen==='hq')fitAll()});
window.claude?.use?.('sample').then(s=>{sample=s},()=>{});
window.claude?.use?.('db')?.then(d=>{db=d;sendBad();pull()},()=>{});
fromHash();addEventListener('hashchange',fromHash);try{navigator.storage?.persist?.()}catch{}
window.__t={tpFind,tpK,picU,wordU,rebH,WH,WHD,twins,mark,draw,get S(){return S},get HX(){return HX},hxAll,hxPath,U,clock,cur,pack,unpack,get seen(){return seen}};
}
