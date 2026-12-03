const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

/* ---------- тіл (ҚАЗ / РУС / ENG) ---------- */
const LANGS=['kk','ru','en'];
let LANG='kk';
try{const s=localStorage.getItem('site-lang');if(LANGS.includes(s))LANG=s}catch(e){}
window.SITE_LANG=LANG;
const tr=k=>{const d=window.I18N||{};return (d[LANG]&&d[LANG][k])||(d.kk&&d.kk[k])||''};
/* қазақша түпнұсқа HTML-дан алынады */
const KK=new Map(),KKA=new Map();
$$('[data-i18n]').forEach(el=>KK.set(el,el.innerHTML));
$$('[data-i18n-attr]').forEach(el=>{const o={};
 el.dataset.i18nAttr.split(';').forEach(p=>{const i=p.indexOf(':'),a=p.slice(0,i),k=p.slice(i+1);o[a]=[k,el.getAttribute(a)]});KKA.set(el,o)});
let curPage='index';
const setTitle=()=>{const n=$('[data-nav="'+curPage+'"]');document.title=(n?n.textContent:'')+tr('titleSuffix')};
const applyLang=()=>{
 const d=(window.I18N||{})[LANG]||{};
 KK.forEach((kk,el)=>{const v=LANG==='kk'?kk:d[el.dataset.i18n];el.innerHTML=v!=null?v:kk});
 KKA.forEach((o,el)=>{for(const a in o){const [k,kk]=o[a],v=LANG==='kk'?kk:d[k];el.setAttribute(a,v!=null?v:kk)}});
 document.documentElement.lang=LANG;
 $$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===LANG));
 if(window.__progRun)window.__progRun();
 setTitle()};
const setLang=l=>{if(!LANGS.includes(l)||l===LANG)return;LANG=l;window.SITE_LANG=l;
 try{localStorage.setItem('site-lang',l)}catch(e){}
 applyLang();window.dispatchEvent(new CustomEvent('sitelangchange',{detail:l}))};
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.lang)));

/* ---------- мамандықтар сүзгісі ---------- */
const t=$('#prog');
if(t){let base='all',field='all',q='';
 const run=()=>{let n=0;$$('#prog tbody tr').forEach(r=>{
  const ok=(base!=='9'||r.dataset.g9==='1')&&(field==='all'||r.dataset.f===field)&&r.textContent.toLowerCase().includes(q);
  r.classList.toggle('hide',!ok);if(ok)n++});
  $('#count').textContent=tr('count').replace('{n}',n);
  t.classList.toggle('g9',base==='9');t.classList.toggle('g11',base==='11')};
 window.__progRun=run;
 $$('[data-base]').forEach(b=>b.onclick=()=>{base=b.dataset.base;$$('[data-base]').forEach(x=>x.setAttribute('aria-pressed',x===b));run()});
 $('#field').onchange=e=>{field=e.target.value;run()};
 $('#search').oninput=e=>{q=e.target.value.toLowerCase();run()};run()}

/* ---------- сұрақ жіберу формасы ---------- */
const f=$('#mailform');
if(f)f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
 location.href='mailto:kolledzh2@vku.edu.kz?subject='+encodeURIComponent(tr('mailSubject')+d.get('name'))+'&body='+encodeURIComponent(d.get('msg')+'\n\n— '+d.get('name'))};

/* ---------- мамандықтарға арналған жеке суреттер ---------- */
const programImages={
 pre:['img/prof-preschool.png','Мектепке дейінгі оқыту құралдары'],
 pri:['img/prof-primary.png','Бастауышта оқыту құралдары'],
 priab:['img/prof-primary-applied.png','Бастауыш білім берудегі заманауи технологиялар'],
 pe:['img/prof-pe.png','Дене шынықтыру және спорт құралдары'],
 peab:['img/prof-pe-applied.png','Спорттық талдау құралдары'],
 kaz:['img/prof-kazakh.png','Қазақ тілі мен әдебиеті кітаптары'],
 rus:['img/prof-russian.png','Орыс тілі мен әдебиеті кітаптары'],
 eng:['img/prof-english.png','Шетел тілін үйрену құралдары'],
 trn:['img/prof-translation.png','Аударма ісінің кәсіби құралдары'],
 acc:['img/prof-accounting.png','Есеп және аудит құралдары'],
 law:['img/prof-law.png','Құқықтану нышандары'],
 sof:['img/prof-software.png','Бағдарламалық қамтамасыз ету жұмыс орны'],
 lab:['img/prof-laboratory.png','Химиялық зертхана құралдары']
};
Object.entries(programImages).forEach(([id,[src,alt]])=>{
 const img=document.querySelector(`#prog tr[data-pid="${id}"] .ph img`);
 if(img){img.src=src;img.alt=alt;img.style.objectPosition='center'}
});

/* ---------- беттер ---------- */
const go=()=>{let k=location.hash.slice(1);if(!$('#p-'+k))k='index';curPage=k;
 $$('.page').forEach(p=>p.hidden=p.id!=='p-'+k);
 $$('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===k));
 setTitle();scrollTo(0,0)};
addEventListener('hashchange',go);
if(LANG!=='kk')applyLang();
go();
