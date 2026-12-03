/* Колледждің AI көмекшісі (Google Gemini). Gemini кілті браузерде сақталмайды:
   сұраныс ai/worker.js (Cloudflare Worker) арқылы жүреді. Орнату: ai/ОРНАТУ.md */
(function(){
"use strict";
var ENDPOINT="https://autumn-limit-4f09college-ai.beiserasyl.workers.dev";   /* ← Worker сілтемесін осында қойыңыз, мысалы "https://college-ai.example.workers.dev" */

var T={
kk:{open:"AI көмекші",title:"Колледж көмекшісі (AI)",close:"Жабу",ph:"Сұрағыңызды жазыңыз…",send:"Жіберу",
 hello:"Сәлем! Мен колледждің AI көмекшісімін. Мамандықтар, қабылдау және байланыс туралы сұраңыз.",
 note:"AI қателесуі мүмкін. Маңызды ақпаратты қабылдау комиссиясынан тексеріңіз.",
 wait:"Жазып жатыр…",err:"Қате шықты. Кейінірек қайталап көріңіз немесе қабылдау комиссиясына хабарласыңыз.",
 nocfg:"AI көмекші әлі қосылмаған: chat.js ішінде Worker сілтемесі көрсетілмеген."},
ru:{open:"AI-помощник",title:"Помощник колледжа (AI)",close:"Закрыть",ph:"Напишите ваш вопрос…",send:"Отправить",
 hello:"Здравствуйте! Я AI-помощник колледжа. Спрашивайте о специальностях, поступлении и контактах.",
 note:"AI может ошибаться. Важную информацию уточняйте в приёмной комиссии.",
 wait:"Печатает…",err:"Произошла ошибка. Попробуйте позже или свяжитесь с приёмной комиссией.",
 nocfg:"AI-помощник ещё не подключён: в chat.js не указана ссылка на Worker."},
en:{open:"AI assistant",title:"College assistant (AI)",close:"Close",ph:"Type your question…",send:"Send",
 hello:"Hello! I'm the college's AI assistant. Ask me about programs, admission and contacts.",
 note:"AI can make mistakes. Please confirm important details with the admission office.",
 wait:"Typing…",err:"Something went wrong. Please try again later or contact the admission office.",
 nocfg:"The AI assistant is not connected yet: no Worker URL is set in chat.js."}
};
function lang(){return window.SITE_LANG||"kk"}
function t(k){return T[lang()][k]}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}

var fab=el("button","ai-fab"),panel=el("section","ai-panel"),head=el("div","ai-head"),title=el("b"),x=el("button","ai-x","×"),
    log=el("div","ai-log"),note=el("div","ai-note"),form=el("form","ai-form"),inp=el("input"),btn=el("button");
fab.type="button";x.type="button";btn.type="submit";inp.type="text";inp.maxLength=500;inp.autocomplete="off";
panel.hidden=true;panel.setAttribute("role","dialog");log.setAttribute("aria-live","polite");
head.appendChild(title);head.appendChild(x);form.appendChild(inp);form.appendChild(btn);
panel.appendChild(head);panel.appendChild(log);panel.appendChild(note);panel.appendChild(form);
document.body.appendChild(fab);document.body.appendChild(panel);

var history=[],busy=false,helloEl=null;
function labels(){
  fab.textContent="💬 "+t("open");title.textContent=t("title");x.setAttribute("aria-label",t("close"));
  inp.placeholder=t("ph");inp.setAttribute("aria-label",t("ph"));btn.textContent=t("send");note.textContent=t("note");
  panel.setAttribute("aria-label",t("title"));
  if(helloEl)helloEl.textContent=t("hello");
}
function add(cls,txt){var m=el("div","ai-m "+cls,txt);log.appendChild(m);log.scrollTop=log.scrollHeight;return m}
function open(){panel.hidden=false;fab.hidden=true;inp.focus()}
function close(){panel.hidden=true;fab.hidden=false;fab.focus()}
fab.addEventListener("click",open);x.addEventListener("click",close);
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!panel.hidden)close()});
window.addEventListener("sitelangchange",labels);

form.addEventListener("submit",function(e){
  e.preventDefault();
  var q=inp.value.trim();if(!q||busy)return;
  inp.value="";add("me",q);
  if(!ENDPOINT){add("err",t("nocfg"));return}
  history.push({role:"user",text:q});
  busy=true;btn.disabled=true;var w=add("bot wait",t("wait"));
  var ctl=new AbortController(),to=setTimeout(function(){ctl.abort()},30000);
  fetch(ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},signal:ctl.signal,
    body:JSON.stringify({lang:lang(),messages:history.slice(-10)})})
  .then(function(r){if(!r.ok)return r.json().catch(function(){return {}}).then(function(j){throw new Error(r.status+" "+(j.error||""))});return r.json()})
  .then(function(d){
    if(!d||!d.reply)throw new Error("empty");
    w.className="ai-m bot";w.textContent=d.reply;history.push({role:"model",text:d.reply});
  })
  .catch(function(e){history.pop();w.className="ai-m err";w.textContent=t("err")+" ["+(e&&e.message?e.message:"network")+"]"})
  .then(function(){clearTimeout(to);busy=false;btn.disabled=false;log.scrollTop=log.scrollHeight;inp.focus()});
});

helloEl=add("bot","");labels();
})();
