{
/* どのページにも同じプログラムを使う。そのページにない部品は、画面に出ない空の箱で受ける */
const B=document.currentScript.getAttribute('src').replace('js/pages.js','');
const to=id=>id==='home'?B||'./':B+id+'/';
const $=(s,r=document)=>r.querySelector(s)||(r===document&&/^#[\w-]+$/.test(s)?Object.assign(document.createElement('div'),{hidden:true}):null),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const still=matchMedia('(prefers-reduced-motion: reduce)');
const jd=d=>{const [y,m,n]=d.slice(0,10).split('-');return `${y}年${+m}月${+n}日`};
const PAGES=[['home','トップ',''],['works','実績',''],['originals','自主制作','気になるシアター、空想映写室'],['service','できること',''],['ai','AI STUDIO','AI社員と、着がえ'],['play','あそぶ','スイッチャー'],['about','代表あいさつ','会社のこと'],['faq','よくある質問','費用、納期、修正のこと'],['contact','相談する','']];
const PEOPLE={
 hikari:{n:'朝倉ひかり',r:'AI社員・案内と企画',i:'img/hikari.jpg',s:'ひ',t:'落ち着いた語り口で、お話を企画の形に整えます。商品説明やナレーションが得意です。'},
 aoi:{n:'青葉あおい',r:'AI社員・体験と表現',i:'img/aoi-3.jpg',s:'あ',t:'まず自分が動いてみる、元気な20歳のキャラクター。旅やスポーツの表現が得意です。'},
 tsumugi:{n:'結城つむぎ',r:'AI社員・制作と編集',i:'img/tsumugi.jpg',s:'つ',c:'#2b2850',t:'素材、音声、図解、編集の担当。数字や事実を、ひとつずつ確かめます。'},
 masayoshi:{n:'まさよし',r:'代表の分身・アバター',s:'正',c:'#c23a3d',e:'アバターを<br>準備中です',t:'現実では代表。この世界では、3人と一緒に新しい表現を試しています。'}};
const STOPS=[
 {h:'想いのある場所へ、カメラが行きます。',p:'1PICTURES（ワンピクチャーズ）は、高知県南国市を拠点に、全国からのご依頼を承る映像制作会社です。企業PR、CM、番組、イベント映像など、企画から撮影、編集まで一貫してお手伝いします。',b:[['contact','相談する','red'],['works','実績を見る','ghost']],k:'entrance',m:'entrance-top',v:1,x:'88%',c:'朝倉ひかりと、代表のアバター（AI映像）'},
 {h:'まだ、言葉になっていなくて大丈夫。',p:'何を伝えたいのか、誰に届けたいのか。お話を伺うところから、一緒に映像の形を考えます。',b:[['contact','質問に答えてみる','red']],k:'lounge',v:1,x:'45%',c:'打ち合わせの席（仮想オフィス）'},
 {h:'撮る、つなぐ、届ける。',p:'用途やご予算に合わせた制作をご提案します。撮影のみ、編集のみのご依頼も承ります。4Kまでの編集や、放送用データの制作にも対応します。',b:[['service','できることを見る','navyb']],k:'studio',v:1,x:'52%',c:'スタジオ（仮想オフィス）'},
 {h:'自分たちの物語も、作っています。',p:'世の中の「気になる」を物語にする「気になるシアター」と、オリジナルアニメの「空想映写室」。企画から公開まで自社で手がけています。',b:[['originals','作品を見る','ghost']],k:'theater',x:'100%',c:'気になるシアターの作品より'},
 {h:'AI社員が、待っています。',p:'AIキャラクターによる商品の紹介や、撮影が難しい情景も。実写とAIを組み合わせて、伝えたい内容に合う映像を考えます。',b:[['ai','AI STUDIOへ','navyb']],k:'sakura',v:1,x:'62%',c:'青葉あおい（AI社員）'},
 {h:'番組を、作ってみませんか。',p:'放送の現場で使う「スイッチャー」を、サイトの中で遊べるようにしました。24の場面で、あなたの番組が作れます。',b:[['play','スイッチャーで遊ぶ','navyb']],k:'dance',v:1,x:'52%',c:'AIで作った映像のひとつ'}];
const BANK=[
 ['AI社員 あおい',[['drum','ドラム'],['koto','琴'],['dance','ダンス'],['runway','ランウェイ'],['sakura','桜の下'],['ocean','海辺']]],
 ['AI社員 ひかり',[['piano','ピアノ'],['perfume','香水のPR'],['mirror','鏡の部屋'],['solar','夕焼けの屋上'],['lantern','灯りの廊下'],['entrance','玄関']]],
 ['旅と空想',[['shrine','朝の神社'],['yukata','浴衣の道'],['festival','夏祭り'],['inn','温泉の宿'],['earth','空から海へ'],['contact','はじめての出会い']]],
 ['仮想オフィス',[['lobby','ロビー'],['studio','スタジオ'],['sound','音の部屋'],['lounge','ラウンジ'],['gear','機材庫'],['screening','試写室']]]];
const WEAR=['紺のカーディガン','短いトレンチコート','ベストとふんわりスカート','ピンクのニットポロ','ツイードのジャケット','デニムのオーバーオール','深緑のアウトドアコート','キルトのジャケット','黒いコートと朱色のマフラー','桜色の着物','矢がすりの袴'];
const SVC=[['企画・構成','ちょっとしたイメージだけでも大丈夫です。伝えたい内容と届けたい相手を伺い、企画、構成、演出をご提案します。'],['撮影','企業PR、CM、番組、舞台やイベントなど。内容や撮影環境に合わせた機材と体制で撮影します。'],['ドローン撮影','空からの映像で、場所や施設の魅力を伝えます。ドローン検定1級（民間資格）を持つオペレーターが行います。場所により申請が通らない場合や、許可まで1か月以上かかる場合があります。日程に余裕を持ってご相談ください。'],['編集','RAWデータやLog撮影の素材にも対応します。解像度は4Kまで承ります。'],['整音・MA','音量や音質の調整、BGM、効果音、ナレーション収録など、映像に合わせた音づくりを行います。ナレーター探しもご相談ください。'],['放送局への搬入','XDCAMへの書き込み、メタデータの作成、テレビCMのオンライン搬入用データの作成を承ります。局や媒体ごとの仕様は、事前に確認します。'],['AI映像','AIキャラクターによる紹介映像や、実写では撮影が難しい情景の映像。商品を正確に見せたい場合は、実写との組み合わせをご提案します。'],['CGの図解','しくみや断面など、カメラでは撮れないものを、分かりやすい図や映像で見せます。']];
const ROUTE=[['聞く','目的、届けたい相手、ご予算、ご希望の納期を伺います'],['提案する','制作内容、体制、費用、スケジュールをご提案します'],['撮る・作る','決まった企画に沿って、撮影や素材づくりをします'],['確かめる','初稿をご確認いただき、修正と仕上げをします'],['届ける','使う場所に合わせた形式で納品します']];
const ASK=[
 {k:'want',m:'考えていること',q:'どんなことを考えていますか。',s:'いくつでも選べます。',many:1,o:['会社やお店の紹介','採用','商品・サービスのPR','展示会・店頭の映像','番組・対談','イベントの記録','撮影のみ','撮影した素材の編集','AIの映像','まだ分からない']},
 {k:'who',m:'見てほしい人',q:'誰に見てほしいですか。',s:'近いものを選んでください。',many:1,o:['お客様','これから働く人','県外の人','取引先','社内の人','まだ決めていない']},
 {k:'when',m:'時期',q:'いつごろ必要ですか。',s:'だいたいで大丈夫です。',o:['1か月以内','2〜3か月のうち','半年くらい先','決まっていない']},
 {k:'money',m:'予算',q:'ご予算は決まっていますか。',s:'金額は、お話を聞いてから一緒に考えます。',o:['決まっている','だいたいの目安がある','相談して決めたい']}];

const nav=PAGES.slice(1,-1).map(p=>`<a href="${to(p[0])}">${p[1]}</a>`).join('');
$('#nav').innerHTML=PAGES.slice(1,-1).filter(p=>p[0]!=='faq').map(p=>`<a href="${to(p[0])}">${p[1]}</a>`).join('');$('#navF').innerHTML=nav+`<a href="${to('contact')}">相談する</a>`;
$('#navM').innerHTML=PAGES.map(p=>`<a href="${to(p[0])}">${p[1]}${p[2]?`<small>${p[2]}</small>`:''}</a>`).join('');
$('#svc').innerHTML=SVC.map(s=>`<div><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join('');
$('#route').innerHTML=ROUTE.map(s=>`<li><b>${s[0]}</b>${s[1]}</li>`).join('');
$('#crew').innerHTML=['hikari','aoi','tsumugi','masayoshi'].map(k=>{const p=PEOPLE[k];return `<article>${p.i?`<div class="pin"><img src="${B+p.i}" alt="${p.n}（AIキャラクター）"></div>`:`<div class="pin none" style="background:${p.c}"><span>${p.e}</span></div>`}<h3>${p.n}</h3><small>${p.r}</small><p>${p.t}</p></article>`}).join('');
const filters=(box,opts,fn)=>{const set=k=>{$$('button',box).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));fn(k)};box.innerHTML=opts.map(o=>`<button type="button" data-k="${esc(o[0])}">${esc(o[1])}</button>`).join('');box.onclick=e=>{const b=e.target.closest('button');if(b)set(b.dataset.k)};set(opts[0][0])};

/* ---- ピンの窓 ---- */
const trip=$('#trip'),win=$('#win');let cur=-1,play=!still.matches;
$('#stops').innerHTML=STOPS.map((s,i)=>{const t=i?'h2':'h1';return `<div class="stop" data-i="${i}"><${t}${i?'':' tabindex="-1"'}>${s.h}</${t}><p>${s.p}</p><div class="acts" style="margin:0">${s.b.map(b=>`<a class="btn ${b[2]}" href="${to(b[0])}">${b[1]}</a>`).join('')}</div></div>`}).join('');
$('#lens').innerHTML=STOPS.map((s,n)=>`<div class="l${n?'':' on'}" style="--x:${s.x}"><img src="${B}${s.k==='theater'?'thumb/0fAdHqGNUDQ.jpg':`live/${s.k}.jpg`}" alt="">${s.v?`<video muted loop playsinline preload="none" data-i="${n}" data-src="${B}live/${s.m||s.k}.mp4"></video>`:''}</div>`).join('');
const lensPlay=()=>{const on=!$('#v-home').hidden;$$('#lens video').forEach(v=>{const i=+v.dataset.i;if(on&&play&&i===cur){if(!v.getAttribute('src'))v.src=v.dataset.src;v.play().catch(()=>{})}else v.pause()});$('#pp').textContent=play?'映像を止める':'映像を再生する';$('#pp').style.visibility=STOPS[cur]?.v?'visible':'hidden'};
const go=i=>{if(i===cur)return;const first=cur<0,back=i<cur;cur=i;trip.dataset.c=i;$$('#lens .l').forEach((l,n)=>l.classList.toggle('on',n===i));$('#cap').textContent=STOPS[i].c;if(!first&&!still.matches)$('#fall').animate([{transform:'translateY(-34px) rotate('+(back?-6:6)+'deg)'},{transform:'translateY(0) rotate('+(back?2.4:-2.4)+'deg)',offset:.55},{transform:'none'}],{duration:750,easing:'cubic-bezier(.25,.8,.35,1)'});lensPlay()};
const track=()=>{if($('#v-home').hidden)return;const y=innerHeight*(innerWidth<=700?.72:.55);let n=0;$$('.stop').forEach((s,i)=>{if(s.getBoundingClientRect().top<y)n=i});go(n)};
addEventListener('scroll',track,{passive:true});addEventListener('resize',track);
$('#pp').onclick=()=>{play=!play;lensPlay()};
let aim=0,now=0,raf=0;const swayTo=()=>{now+=(aim-now)*.1;$('#sway').style.transform=`rotate(${now.toFixed(3)}deg)`;raf=Math.abs(aim-now)>.01?requestAnimationFrame(swayTo):0};
trip.addEventListener('pointermove',e=>{if(still.matches||e.pointerType!=='mouse')return;aim=(e.clientX/innerWidth-.5)*5;raf||=requestAnimationFrame(swayTo)});
$$('#lens video').forEach(v=>v.addEventListener('playing',()=>v.classList.add('on'),{once:true}));
addEventListener('load',()=>setTimeout(()=>{if(play&&!navigator.connection?.saveData)$$('#lens video').forEach(v=>{if(!v.getAttribute('src')){v.preload='auto';v.src=v.dataset.src}})},1200));

/* ---- 着がえ ---- */
const wear=()=>{const i=+$('#wR').value;$('#wImg').src=`${B}img/wear/${i}.jpg`;$('#wImg').alt=`${WEAR[i]}を着た青葉あおい（AI画像）`;$('#wTxt').textContent=WEAR[i];$('#wR').setAttribute('aria-valuetext',WEAR[i])};
$('#wR').addEventListener('input',wear);wear();
let warmed=0;const warm=()=>{if(warmed++)return;WEAR.forEach((_,i)=>{new Image().src=`${B}img/wear/${i}.jpg`})};

/* ---- スイッチャー：映像はずっと動いていて、押した画にその場で切り替わる ---- */
const FX=[['cut','カット','ぱっと'],['mix','ミックス','ふわっと'],['wipe','ワイプ','すっと'],['pin','ピン','ロゴの形で']];
let bank=0,pgm=['drum','ドラム'],fx='pin',cuts=[],run=0,anim=null,want=0;
const live=(s,ph)=>{if(still.matches){const i=new Image();i.src=`${B}live/${s[0]}.jpg`;i.alt=ph;return i}const v=document.createElement('video');v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.preload='auto';v.poster=`${B}live/${s[0]}.jpg`;v.src=`${B}live/${s[0]}.mp4`;if(ph)v.setAttribute('aria-label',ph);return v};
const roll=v=>v.play&&v.play().catch(()=>{});
const pinPts=(()=>{const a=[];for(let d=-37;d<=217;d+=8){const t=d*Math.PI/180;a.push([117*Math.cos(t),-117*Math.sin(t)])}return a.reverse().concat([[6,186],[0,193],[-6,186]])})();
const pinAt=(k,w,h)=>`polygon(${pinPts.map(p=>`${(w/2+p[0]*k).toFixed(1)}px ${(h/2+p[1]*k).toFixed(1)}px`).join(',')})`;
const paint=()=>{$('#pgmT').textContent=pgm[1];$$('#srcs button').forEach(b=>{const on=b.dataset.k===pgm[0];b.className=on?'p':'';b.setAttribute('aria-pressed',on)});$$('#fx button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===fx))};
const air=(s,f)=>{const m=$('#pgm'),n=live(s,s[1]+'（AIで作った映像）'),tile=$(`#srcs [data-k="${s[0]}"] video`),id=++want;
 if(anim){anim.finish();anim=null}[...m.children].forEach(o=>{if(o.style.visibility==='hidden')o.remove()});
 n.style.visibility='hidden';m.append(n);
 const start=()=>{if(id!==want||!n.isConnected||n.style.visibility!=='hidden')return;n.style.visibility='';sound(f);const old=[...m.children].filter(o=>o!==n),w=m.clientWidth,h=m.clientHeight;
  const K={mix:[{opacity:0},{opacity:1}],wipe:[{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],pin:[{clipPath:pinAt(.01,w,h)},{clipPath:pinAt(w/480,w,h),offset:.4},{clipPath:pinAt(w/480,w,h),offset:.52},{clipPath:pinAt(w/115,w,h)}]}[f];
  const done=()=>old.forEach(o=>o.remove());if(!K||still.matches)return done();
  const a=anim=n.animate(K,{duration:f==='pin'?900:650,easing:'ease-in-out'});a.onfinish=()=>{done();if(anim===a)anim=null}};
 if(n.play){if(tile&&tile.currentTime)n.currentTime=tile.currentTime;n.addEventListener('playing',start,{once:true});roll(n);setTimeout(start,350)}else start()};
/* 音：はじめは必ず切。スイッチを入れたときだけ、放送中の画の音を流す */
const SND='drum koto dance runway sakura ocean piano solar lantern shrine yukata festival earth contact'.split(' ');
let ac=null,sndOn=false,voice=null,sndId=0;const bufs={};
const hush=t=>{if(!voice)return;const v=voice,n=ac.currentTime;voice=null;v.g.gain.cancelScheduledValues(n);v.g.gain.setValueAtTime(v.g.gain.value,n);v.g.gain.linearRampToValueAtTime(0,n+t);v.s.stop(n+t+.05)};
const sound=f=>{const id=++sndId,k=pgm[0],has=SND.includes(k),t=f==='cut'?.06:.6;$('#sndT').textContent=sndOn&&!has?'この画には音がありません':'';
 if(!ac)return;if(!sndOn||!has||$('#v-play').hidden)return hush(sndOn?t:.15);
 bufs[k]=bufs[k]||fetch(`${B}sound/${k}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>ac.decodeAudioData(b));
 bufs[k].then(b=>{if(id!==sndId)return;hush(t);
  const v=[...$$('#pgm video')].pop(),s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;if(v&&v.duration)s.loopEnd=Math.min(b.duration,v.duration);
  g.gain.setValueAtTime(0,ac.currentTime);g.gain.linearRampToValueAtTime(1,ac.currentTime+t);s.connect(g).connect(ac.destination);s.start(0,v?v.currentTime%b.duration:0);voice={s,g,k}
 }).catch(()=>{bufs[k]=null;if(id===sndId){hush(.15);$('#sndT').textContent='音を読み込めませんでした'}})};
$('#snd').onclick=()=>{sndOn=!sndOn;if(sndOn){ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}$('#snd').setAttribute('aria-checked',sndOn);sound('cut')};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume()});
const drawCuts=on=>{$('#cuts').innerHTML=Array.from({length:8},(_,i)=>cuts[i]?`<img src="${B}live/${cuts[i].s[0]}.jpg" alt="${i+1}番目：${cuts[i].s[1]}" class="${on===i?'on':''}">`:'<i></i>').join('');$('#replay').disabled=cuts.length<2;$('#replay').textContent=run?'止める':'続けて見る'};
const stopRun=()=>{clearTimeout(run);run=0;drawCuts()};
const take=s=>{if(!s||s[0]===pgm[0])return;if(run)stopRun();pgm=s;air(s,fx);cuts.push({s,f:fx});cuts=cuts.slice(-8);paint();drawCuts()};
$('#fx').innerHTML=FX.map(f=>`<button type="button" data-k="${f[0]}"><b>${f[1]}</b><small>${f[2]}</small></button>`).join('');$('#fx').onclick=e=>{const b=e.target.closest('button');if(b){fx=b.dataset.k;paint()}};
$('#srcs').onclick=e=>{const b=e.target.closest('button');if(b)take(BANK[bank][1].find(s=>s[0]===b.dataset.k))};
const tiles=()=>{const on=!$('#v-play').hidden;$$('#srcs video,#pgm video').forEach(v=>on?roll(v):v.pause());if(ac&&(!on||!voice))sound('cut')};
const setBank=()=>{$('#srcs').replaceChildren(...BANK[bank][1].map((s,i)=>{const b=document.createElement('button');b.type='button';b.dataset.k=s[0];b.innerHTML=`<span><kbd>${i+1}</kbd>${s[1]}</span>`;b.prepend(live(s,''));return b}));paint();tiles()};
let ready=0;const openPlay=()=>{if(!ready){ready=1;$('#pgm').append(live(pgm,pgm[1]+'（AIで作った映像）'));setBank()}tiles()};
filters($('#banks'),BANK.map((b,i)=>[String(i),b[0]]),k=>{bank=+k;if(ready)setBank()});
$('#replay').onclick=()=>{if(run)return stopRun();const list=[...cuts];let i=0;const step=()=>{if(i>=list.length)return stopRun();const c=list[i];pgm=c.s;air(c.s,i?c.f:'cut');paint();run=setTimeout(step,2200);drawCuts(i);i++};step()};
drawCuts();
addEventListener('keydown',e=>{if($('#v-play').hidden||e.ctrlKey||e.metaKey||e.altKey||$('#menu').open)return;const n=+e.key;if(n>=1&&n<=6)take(BANK[bank][1][n-1])});

/* ---- 相談 ---- */
const st={i:0,want:[],who:[],when:[],money:[],msg:'',nm:'',ad:''};try{const o=JSON.parse(sessionStorage.getItem('memo'));if(o&&Array.isArray(o.want))Object.assign(st,o)}catch{}
const keep=()=>{try{sessionStorage.setItem('memo',JSON.stringify(st))}catch{}};
const memo=()=>[...ASK.map(a=>[a.m,st[a.k].join('、')]),['伝えたいこと',st.msg],['お名前',st.nm],['ご連絡先',st.ad]];
const save=()=>{$('#memo').innerHTML=memo().map(m=>`<dt>${m[0]}</dt><dd>${esc(m[1])||'これから一緒に'}</dd>`).join('');keep()};
const ask=focus=>{const a=ASK[st.i];$('#stepN').textContent=a?`あと${ASK.length+1-st.i}つ`:'最後です';$('#back').hidden=!st.i;$('#next').textContent=a?(st[a.k].length?'次へ':'とばして次へ'):'メールの画面を開く';$('#sent').textContent='';
 $('#q').innerHTML=a?`<fieldset><legend tabindex="-1">${a.q}</legend><p>${a.s}</p><div class="opts">${a.o.map((o,n)=>`<label><input type="${a.many?'checkbox':'radio'}" name="${a.k}" id="${a.k}${n}" value="${o}"${st[a.k].includes(o)?' checked':''}>${o}</label>`).join('')}</div></fieldset>`:`<h2 class="askh" tabindex="-1">最後に、ご連絡先を教えてください。</h2><p>書けるところだけで大丈夫です。下のボタンを押すと、お使いのメールの画面が開きます。まだ送信はされません。内容をご確認のうえ、ご自身で送信してください。</p><label class="fld">伝えたいこと（書かなくても大丈夫です）<textarea id="msg" rows="3" placeholder="例：工場の仕事を、県外の人に知ってほしい">${esc(st.msg)}</textarea></label><label class="fld">お名前・会社名<input id="nm" autocomplete="off" value="${esc(st.nm)}"></label><label class="fld">メールか電話番号<input id="ad" autocomplete="off" value="${esc(st.ad)}"></label>`;
 save();if(focus)$('legend,h2',$('#q')).focus({preventScroll:true})};
$('#q').addEventListener('input',e=>{const a=ASK[st.i];if(a){st[a.k]=$$('input:checked',$('#q')).map(x=>x.value);$('#next').textContent=st[a.k].length?'次へ':'とばして次へ'}else st[e.target.id]=e.target.value;save()});
$('#form').addEventListener('submit',e=>{e.preventDefault();if(st.i<ASK.length){st.i++;ask(1);scrollTo({top:0,behavior:'instant'})}else {$('#sent').textContent='メールの画面で「送信」を押すと、この相談メモが1PICTURESに届きます。開かないときは「メモをコピー」かお電話をご利用ください。';location.href='mailto:1pictures.office@gmail.com?subject='+encodeURIComponent('映像の相談')+'&body='+encodeURIComponent(memo().map(m=>m[0]+'：'+(m[1]||'これから一緒に')).join('\r\n'))}});
$('#back').onclick=()=>{st.i--;ask(1)};
$('#copy').onclick=async()=>{const b=$('#copy');try{await navigator.clipboard.writeText(memo().map(m=>m[0]+'：'+(m[1]||'未定')).join('\n'));b.textContent='コピーしました'}catch{b.textContent='コピーできませんでした'}setTimeout(()=>b.textContent='メモをコピー',2000)};
$('#startPicks').innerHTML=ASK[0].o.map(o=>`<button type="button">${o}</button>`).join('');
$('#startPicks').onclick=e=>{const b=e.target.closest('button');if(!b)return;st.want=[b.textContent];st.i=1;keep();location.href=to('contact')};
ask();

/* ---- ページの移動 ---- */
const pg=$('.view').id.slice(2),old=location.hash.slice(1);
/* 前のアドレス（/#works など）で来た人を、新しいページへ案内する */
if(pg==='home'&&old!=='home'&&PAGES.some(p=>p[0]===old))location.replace(to(old));
$$('header a,#navM a').forEach(a=>{if(a.getAttribute('href')===to(pg))a.setAttribute('aria-current','page')});
const wake=()=>{track();lensPlay();if(pg==='ai')warm();if(pg==='play')openPlay()};
addEventListener('pageshow',e=>{if(e.persisted)wake()});
$('#skip').onclick=e=>{e.preventDefault();$('#main').focus()};
$('#menuOpen').onclick=()=>$('#menu').showModal();$('#menuClose').onclick=()=>$('#menu').close();$('#navM').onclick=()=>$('#menu').close();
wake();

/* ---- データ ---- */
$$('[data-jump]').forEach(b=>b.onclick=()=>{const t=$('#'+b.dataset.jump);t.scrollIntoView({block:'start',behavior:still.matches?'instant':'smooth'});(t.matches('h2')?t:t.querySelector('h2')).focus({preventScroll:true})});
const get=f=>fetch(`${B}data/${f}.json`).then(r=>{if(!r.ok)throw Error(f);return r.json()});
if($$('#v-home,#v-works,#v-originals').length)Promise.all(['episodes','theater-extra','works','diary'].map(get)).then(([ep,ex,works,diary])=>{
 const row=w=>`<article><h3><small>${esc(w.kind)}</small>${esc(w.title)}</h3><p>${esc(w.purpose)}</p></article>`;
 $$('[data-works]').forEach(e=>e.innerHTML=e.dataset.works==='all'?[...new Set(works.map(w=>w.group))].map(g=>`<h2>${esc(g)}</h2>`+works.filter(w=>w.group===g).map(row).join('')).join(''):works.filter(w=>w.top).map(row).join(''));
 const E=ep.episodes.map(e=>({...e,...ex.items[e.episode_id]})).sort((a,b)=>b.published_at.localeCompare(a.published_at));
 const th=e=>`${B}thumb/${e.episode_id}.jpg`,len=e=>e.format==='short'?'ショート':Math.round(e.duration_seconds/60)+'分';let sel;
 const feat=id=>{const e=E.find(x=>x.episode_id===id);sel=id;$('#fImg').src=th(e);$('#fImg').alt=e.public_title;$('#fImg').className=e.format;$('#fTxt').innerHTML=`<p class="fine">${esc(e.category)}・${jd(e.published_at)}・${len(e)}</p><h2>${esc(e.public_title)}</h2><p>${esc(e.summary.replace(/画面の「関連動画」から[^。]*。/,'').trim())}</p><a class="btn red" href="${esc(e.video_url)}" target="_blank" rel="noopener">YouTubeで見る</a>`;$$('#eps button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.id===id))};
 filters($('#cats'),[['','すべて'],...['お金・制度','暮らし・食','社会・安全','科学・技術','健康・医療'].map(c=>[c,c]),['short','ショート']],k=>$('#eps').innerHTML=E.filter(e=>!k||e.category===k||e.format===k).map(e=>`<article class="${e.format}"><button type="button" data-id="${e.episode_id}" aria-pressed="${e.episode_id===sel}" aria-label="「${esc(e.public_title)}」を上に大きく出す"><img src="${th(e)}" alt="" loading="lazy"></button><h3>${esc(e.public_title)}</h3><p>${esc(e.theme)}：${esc(e.angle)}</p><p>${jd(e.published_at)}・${len(e)}</p><a href="${esc(e.video_url)}" target="_blank" rel="noopener" aria-label="「${esc(e.public_title)}」をYouTubeで見る">YouTubeで見る</a></article>`).join(''));
 $('#eps').onclick=e=>{const b=e.target.closest('button');if(b){feat(b.dataset.id);$('.feature').scrollIntoView({block:'center',behavior:still.matches?'instant':'smooth'})}};
 feat(ex.featured[0]);
 const TY={production_update:'制作の報告',fictional_ai_diary:'創作の日記',announcement:'作品のお知らせ'};
 const P=[...diary,...E.map(e=>({author_id:'tsumugi',date:e.published_at.slice(0,10),type:'announcement',body:`新しい作品を公開しました。「${e.public_title}」`,image:th(e),alt:'',related_url:e.video_url,format:e.format}))].sort((a,b)=>b.date.localeCompare(a.date));
 const card=p=>{const w=PEOPLE[p.author_id],n=p.author_id==='masayoshi'?'矢野 正義':w.n,r=p.author_id==='masayoshi'?'代表':'AI社員';return `<article>${p.image?`<div class="dimg"><img class="${esc(p.format)}" src="${esc(p.image)}" alt="${esc(p.alt)}" loading="lazy"></div>`:`<div class="dimg txt">${esc(p.body)}</div>`}<div class="who"><div class="pin" style="background:${w.c||'#c23a3d'}" aria-hidden="true">${w.i?`<img src="${B+w.i}" alt="">`:w.s}</div><div><b>${n}</b><small>${r}・${jd(p.date)}</small></div></div>${p.image?`<p>${esc(p.body)}</p>`:''}<div class="tags"><span class="${p.type==='fictional_ai_diary'?'f':''}">${TY[p.type]}</span>${p.is_ai_generated?'<span>AI画像</span>':''}${p.sample?'<span>見本</span>':''}${p.related_url?`<a href="${esc(p.related_url)}" target="_blank" rel="noopener">見る</a>`:''}</div></article>`};
 $('#diaryHome').innerHTML=P.slice(0,4).map(card).join('');
 let k0='',lim=8;const ms=[...new Set(P.map(p=>p.date.slice(0,7)))];$('#month').innerHTML='<option value="">すべて</option>'+ms.map(m=>`<option value="${m}">${m.replace('-','年')}月</option>`).join('');
 const draw=()=>{const L=P.filter(p=>(!k0||p.author_id===k0)&&p.date.startsWith($('#month').value));$('#diary').innerHTML=L.slice(0,lim).map(card).join('');$('#more').hidden=L.length<=lim};
 filters($('#who'),[['','みんな'],['masayoshi','正義'],['hikari','ひかり'],['aoi','あおい'],['tsumugi','つむぎ']],k=>{k0=k;lim=8;draw()});$('#month').onchange=()=>{lim=8;draw()};$('#more').onclick=()=>{lim+=8;draw()};
}).catch(e=>{console.error(e);$('#fTxt').textContent='作品のデータを読み込めませんでした。'});
}
