(()=>{"use strict";
const key="jr-atendimento-gaveta-v2";
function init(){
if(document.getElementById("jr-atendimento"))return;
const style=document.createElement("style");
style.textContent=`
#jr-atendimento{position:fixed;left:env(safe-area-inset-left,0px);top:110px;z-index:101;display:flex;align-items:flex-start;max-width:100%;pointer-events:none;font:14px/1.45 system-ui,sans-serif}
#jr-atendimento *{box-sizing:border-box}
#jr-atendimento [hidden]{display:none!important}
#jr-atendimento .jr-a-drawer{pointer-events:auto;box-sizing:border-box;width:min(290px,calc(100vw - 56px));max-height:var(--jr-a-space,240px);overflow:auto;overscroll-behavior:contain;background:linear-gradient(145deg,#102c46,#071525);color:#f5f9fc;border:1px solid #f7be40;border-left:0;border-radius:0 0 10px 0;padding:12px;box-shadow:0 8px 25px #0008;animation:jr-a-enter .23s ease-out}
#jr-atendimento .jr-a-tab{pointer-events:auto;flex:none;display:flex;align-items:center;justify-content:center;gap:8px;min-width:44px;max-height:var(--jr-a-space,240px);padding:10px 7px;border:1px solid #f7be40;border-left:0;border-radius:0 9px 9px 0;background:linear-gradient(155deg,#102c46,#071525);color:#f7be40;font:800 11px/1 system-ui;cursor:pointer;box-shadow:3px 4px 14px #0006}
#jr-atendimento .jr-a-tab span{writing-mode:vertical-rl;transform:rotate(180deg)}
#jr-atendimento .jr-a-tab b{font-size:20px;line-height:1}
#jr-atendimento .jr-a-head{display:flex;align-items:center;gap:8px;margin-bottom:7px}
#jr-atendimento .jr-a-chip{flex:none;width:34px;height:34px}
#jr-atendimento .jr-a-title{color:#f7be40;font-weight:800;font-size:13px;flex:1}
#jr-atendimento .jr-a-close{background:transparent;color:#fff;border:1px solid #48627a;border-radius:7px;min-width:36px;min-height:36px;font:20px/1 system-ui;cursor:pointer}
#jr-atendimento p{font:13px/1.4 system-ui;margin:0 0 10px;color:#e2edf4}
#jr-atendimento .jr-a-link{display:flex;align-items:center;justify-content:center;gap:7px;min-height:44px;border-radius:7px;background:#25d366;color:#052718;font:800 13px/1.3 system-ui;text-decoration:none;padding:8px;text-align:center}
#jr-atendimento .jr-a-link svg{flex:none}
#jr-atendimento a:focus-visible,#jr-atendimento button:focus-visible{outline:3px solid #fff;outline-offset:-3px}
#jr-atendimento.jr-a-tiny .jr-a-tab span{display:none}
#jr-atendimento.jr-a-tiny .jr-a-tab{height:44px}
@keyframes jr-a-enter{from{opacity:0;transform:translateX(-14px)}to{opacity:1;transform:translateX(0)}}
@media(max-width:700px){#jr-atendimento .jr-a-drawer{width:min(246px,calc(100vw - 56px));padding:9px}#jr-atendimento p,#jr-atendimento .jr-a-title{font-size:12px}}
@media(max-width:700px){#jr-atendimento .jr-a-tab[aria-expanded="false"]{min-width:28px;width:28px;padding:6px 3px;gap:2px;flex-direction:column;font-size:10px}#jr-atendimento .jr-a-tab[aria-expanded="false"] b{font-size:15px}}
@media(prefers-reduced-motion:reduce){#jr-atendimento .jr-a-drawer{animation:none}}
`;
document.head.append(style);
const root=document.createElement("aside");root.id="jr-atendimento";root.setAttribute("aria-label","Atendimento Eletromecânica JR");
const el=document.createElement("div");el.className="jr-a-drawer";el.id="jr-a-drawer";el.hidden=true;
el.innerHTML='<div class="jr-a-head"><svg class="jr-a-chip" viewBox="0 0 48 48" aria-hidden="true"><rect x="9" y="9" width="30" height="30" rx="6" fill="#102c46" stroke="#f7be40" stroke-width="2"/><path d="M15 3v6m9-6v6m9-6v6M15 39v6m9-6v6m9-6v6M3 15h6m-6 9h6m-6 9h6m30-18h6m-6 9h6m-6 9h6" stroke="#f7be40" stroke-width="2" stroke-linecap="round"/><text x="24" y="29" fill="#fff" text-anchor="middle" font-size="15" font-weight="900">JR</text></svg><strong class="jr-a-title">Bem-vindo à Eletromecânica JR!</strong><button type="button" class="jr-a-close" aria-label="Fechar janela de atendimento">×</button></div><p>Precisa de uma solução técnica? Fale agora mesmo com nossa equipe.</p><a class="jr-a-link" target="_blank" rel="noopener noreferrer"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8 8 8 0 0 1-3.5-.8L4 20l1.3-4.5a8 8 0 1 1 14.7-4Z"/><path d="M9 8c0 4 3 7 7 7l1-2-3-1-1 1-3-3 1-1-1-2Z"/></svg>Conversar pelo WhatsApp</a>';
const tab=document.createElement("button");tab.type="button";tab.className="jr-a-tab";tab.setAttribute("aria-controls",el.id);tab.setAttribute("aria-expanded","false");tab.setAttribute("aria-label","Abrir atendimento");tab.innerHTML='<span>ATENDIMENTO</span><b aria-hidden="true">›</b>';
root.append(el,tab);document.body.append(root);
const link=el.querySelector("a");link.href="https://wa.me/5566996406718?text="+encodeURIComponent("Olá! Vim pelo site da Eletromecânica JR e gostaria de conversar com a equipe.");
const music=document.querySelector(".jr-yt-widget");
let manual=false,open=false;
function mark(){try{sessionStorage.setItem(key,"1")}catch(e){}}
function place(){
const height=window.visualViewport?window.visualViewport.height:window.innerHeight;
const musicTop=music?music.getBoundingClientRect().top:height-12;
const limit=Math.min(height-12,musicTop-10);
const top=Math.max(4,Math.min(110,limit-200));
const space=Math.max(0,limit-top);
root.style.top=top+"px";root.style.setProperty("--jr-a-space",space+"px");
root.classList.toggle("jr-a-tiny",space<130);
if(space<105&&open)setOpen(false,false);
if(space<105&&window.innerWidth>=600&&music){
const right=music.getBoundingClientRect().right;
if(window.innerWidth-right>=320){root.style.top="90px";root.style.setProperty("--jr-a-space",Math.max(120,height-110)+"px");el.style.position="fixed";el.style.left=(Math.ceil(right)+12)+"px";el.style.top="90px";root.classList.remove("jr-a-tiny");return;}
}
el.style.position="";el.style.left="";el.style.top="";
}
function setOpen(value,user){if(user){manual=true;mark()}open=value;el.hidden=!value;tab.setAttribute("aria-expanded",String(value));tab.setAttribute("aria-label",value?"Recolher atendimento":"Abrir atendimento");tab.querySelector("b").textContent=value?"‹":"›";}
function canOpen(){return parseFloat(root.style.getPropertyValue("--jr-a-space"))>=105}
tab.addEventListener("click",()=>{place();if(!open&&!canOpen()){manual=true;mark();window.open(link.href,"_blank","noopener,noreferrer");return}setOpen(!open,true)});
el.querySelector("button").setAttribute("aria-label","Recolher atendimento");
el.querySelector("button").addEventListener("click",()=>{setOpen(false,true);tab.focus()});
link.addEventListener("click",()=>setOpen(false,true));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&open){setOpen(false,true);tab.focus()}});
if(music&&window.ResizeObserver)new ResizeObserver(place).observe(music);
if(music&&window.MutationObserver)new MutationObserver(place).observe(music,{subtree:true,attributes:true,attributeFilter:["hidden","aria-expanded"]});
window.addEventListener("resize",place);if(window.visualViewport)window.visualViewport.addEventListener("resize",place);
place();
let seen=false;try{seen=!!sessionStorage.getItem(key)}catch(e){}
if(!seen)setTimeout(()=>{if(!manual){place();if(canOpen()){setOpen(true,false);mark()}}},5000);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();

/* JR — diagnóstico interativo e indicadores de trajetória */
(function(){
"use strict";
function initHome(){
  const actions=document.querySelector(".jr-plantao-home-actions");
  const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
  const counters=[...document.querySelectorAll("[data-jr-anos-empresa],[data-jr-anos-profissao]")];
  function count(el){
    const end=Number(el.textContent.trim());
    if(!Number.isFinite(end)||end<0||reduce.matches)return;
    const t0=performance.now();
    function tick(t){
      const p=Math.min(1,(t-t0)/1100);
      el.textContent=String(Math.round(end*(1-Math.pow(1-p,3))));
      if(p<1&&!reduce.matches)requestAnimationFrame(tick);else el.textContent=String(end);
    }
    requestAnimationFrame(tick);
  }
  if("IntersectionObserver" in window){
    const observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){observer.unobserve(e.target);count(e.target)}}},{threshold:0.25});
    counters.forEach(el=>observer.observe(el));
  }else counters.forEach(count);
  if(!actions||document.getElementById("jr-diagnostico-home"))return;
  const css=document.createElement("style");
  css.textContent=[
    ".jr-plantao-home-actions a:nth-child(2){background:transparent;color:#fff;border:1px solid #9bbbd0}",
    "#jr-diagnostico-launch{flex:1 0 100%;min-width:0;min-height:46px;max-width:100%;border:1px solid #ffc44b;border-radius:8px;padding:12px 16px;background:#0c2336;color:#ffcf65;text-align:left;font:800 15px/1.35 system-ui,sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:12px}",
    "#jr-diagnostico-launch:hover{background:#17394d}",
    "#jr-diagnostico-home{box-sizing:border-box;color:#eff6fb;background:#0b2032;border:1px solid #d7ad54;border-radius:16px;width:min(520px,calc(100% - 24px));max-height:calc(100dvh - 24px);overflow:auto;padding:clamp(15px,4vw,25px);box-shadow:0 16px 65px #0009;font:15px/1.45 system-ui,sans-serif}",
    "#jr-diagnostico-home::backdrop{background:#030d19bb}",
    "#jr-diagnostico-home *{box-sizing:border-box}",
    "#jr-diagnostico-home h2{font:800 clamp(19px,5vw,25px)/1.25 system-ui,sans-serif;color:#ffc44b;margin:0}",
    "#jr-diagnostico-home p{margin:0 0 12px;color:#c7dce9;font-size:14px}",
    "#jr-diagnostico-home .jr-d-head{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:10px}",
    "#jr-diagnostico-home form{display:grid;gap:12px}",
    "#jr-diagnostico-home label{display:grid;gap:5px;color:#e9f3fa;font-weight:700;font-size:14px}",
    "#jr-diagnostico-home select,#jr-diagnostico-home input,#jr-diagnostico-home textarea{display:block;width:100%;max-width:100%;min-width:0;min-height:44px;background:#142e44;border:1px solid #648298;border-radius:8px;padding:9px 11px;color:white;font:400 16px/1.4 system-ui,sans-serif}",
    "#jr-diagnostico-home textarea{resize:vertical;min-height:80px}",
    "#jr-diagnostico-home button{cursor:pointer;font:800 14px/1.4 system-ui,sans-serif;min-height:44px;border-radius:8px;padding:10px 12px}",
    "#jr-diagnostico-home .jr-d-close{color:#fff;background:transparent;border:1px solid #648298;flex:none;font-size:21px;min-width:44px}",
    "#jr-diagnostico-home .jr-d-send{color:#062a17;background:#25d366;border:0;width:100%}",
    "#jr-diagnostico-home :focus-visible,#jr-diagnostico-launch:focus-visible{outline:3px solid #ffcf65;outline-offset:3px}",
    "@media(max-width:640px){#jr-diagnostico-launch{font-size:14px;text-align:left;width:100%;padding:12px}#jr-diagnostico-home{margin:auto}}"
  ].join("\n");
  document.head.append(css);
  const launch=document.createElement("button");launch.type="button";launch.id="jr-diagnostico-launch";launch.setAttribute("aria-haspopup","dialog");launch.setAttribute("aria-controls","jr-diagnostico-home");launch.innerHTML='<span>⚡ Qual problema sua indústria está enfrentando?<small style="display:block;font-weight:500;color:#d2e2ed;font-size:12px;margin-top:3px">Informe sua necessidade e fale com nossa equipe.</small></span><span aria-hidden="true">›</span>';
  actions.append(launch);
  const dialog=document.createElement("dialog");dialog.id="jr-diagnostico-home";dialog.setAttribute("aria-labelledby","jr-d-title");
  dialog.innerHTML='<div class="jr-d-head"><h2 id="jr-d-title">Atendimento técnico JR</h2><button type="button" class="jr-d-close" aria-label="Fechar">×</button></div><p>Conte o que está acontecendo. Nossa equipe poderá avaliar a situação e orientar o atendimento.</p><form><label>Qual é o problema?<select name="problema" required><option value="">Selecione uma opção</option><option>Máquina ou linha de produção parada</option><option>Falha elétrica ou painel de comando</option><option>CLP, IHM, automação ou robótica</option><option>Inversor de frequência ou motor</option><option>SPDA, aterramento ou projeto elétrico</option><option>Eletrônica industrial</option><option>Climatização</option><option>Outro serviço</option></select></label><label>Urgência<select name="urgencia" required><option value="">Selecione a urgência</option><option>Produção parada / atendimento imediato</option><option>Atendimento prioritário</option><option>Manutenção programada ou orçamento</option></select></label><label>Empresa / município (opcional)<input name="local" maxlength="100" autocomplete="organization" placeholder="Ex.: Campo Verde – MT"></label><label>Descreva a falha (opcional)<textarea name="detalhes" rows="3" maxlength="600" placeholder="Equipamento, sintomas ou código de falha"></textarea></label><p>Em caso de risco elétrico, mantenha distância e acione pessoal habilitado. Este formulário não realiza diagnóstico automático.</p><button type="submit" class="jr-d-send">Continuar pelo WhatsApp</button><p style="font-size:12px;margin:0">A mensagem será preenchida no WhatsApp. Você decide quando enviar.</p></form>';
  document.body.append(dialog);
  launch.addEventListener("click",()=>{if(typeof dialog.showModal==="function"){dialog.showModal()}else{location.href="https://wa.me/5566996406718"}});
  dialog.querySelector(".jr-d-close").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("close",()=>launch.focus());
  dialog.querySelector("form").addEventListener("submit",e=>{
    e.preventDefault();
    const f=new FormData(e.currentTarget);
    const message=["Olá! Vim pelo site da Eletromecânica JR.","Problema: "+f.get("problema"),"Urgência: "+f.get("urgencia"),...(String(f.get("local")).trim()?["Empresa/local: "+String(f.get("local")).trim()]:[]),...(String(f.get("detalhes")).trim()?["Descrição: "+String(f.get("detalhes")).trim()]:[])].join("\n");
    const a=document.createElement("a");a.href="https://wa.me/5566996406718?text="+encodeURIComponent(message);a.target="_blank";a.rel="noopener noreferrer";document.body.append(a);a.click();a.remove();dialog.close();
  });
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initHome,{once:true});else initHome();
})();

/* JR — preço público da instalação padrão de climatização */
(function () {
  "use strict";
  function mostrarPrecoClimatizacao() {
    const heading = Array.from(document.querySelectorAll(".service-content h3")).find(function (el) {
      return el.textContent.trim() === "Ar-condicionado inverter";
    });
    if (!heading) return;
    const content = heading.closest(".service-content");
    if (!content || content.querySelector("[data-jr-preco-climatizacao]")) return;
    const price = document.createElement("p");
    price.setAttribute("data-jr-preco-climatizacao", "650");
    price.style.margin = "0.65rem 0";
    const amount = document.createElement("strong");
    amount.textContent = "Instalação padrão: R$ 650,00";
    price.append(amount, document.createElement("br"), document.createTextNode("Split de 7.000, 9.000 e 12.000 BTU/h. Serviços e materiais extras à parte."));
    const description = content.querySelector("p");
    if (description) description.after(price); else heading.after(price);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mostrarPrecoClimatizacao, {once: true});
  else mostrarPrecoClimatizacao();
})();

;
/* JR — integração industrial. Silhuetas cartográficas do mapa mundial do QGIS. */
(()=>{
const desktop=matchMedia('(min-width:1024px) and (hover:hover) and (pointer:fine)'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
let panel;
function mount(){
 if(!document.querySelector("#hero-title")||panel||!desktop.matches)return;
 const head=document.querySelector('header.site-header');if(!head)return;
 panel=document.createElement('div');panel.id='jr-earth';
 panel.innerHTML=`<style>#jr-earth{display:none}@media(min-width:1024px) and (hover:hover) and (pointer:fine){#jr-earth{display:flex;align-items:center;justify-content:center;gap:2vw;position:relative;z-index:1;height:clamp(230px,20vw,320px);color:white;pointer-events:none;font:16px/1.5 system-ui}#jr-earth canvas{width:auto;height:96%}#jr-earth strong{display:block;font:800 clamp(27px,2.6vw,46px)/1.15 system-ui;letter-spacing:-.035em;margin:8px 0 12px}#jr-earth small{color:#ffca61;letter-spacing:.17em;font-weight:700}#jr-earth div{max-width:420px;color:#d4ebfb}}</style><canvas width="900" height="560" role="img" aria-label="Terra com conexões entre automação, energia, robótica e dados industriais"></canvas><div><small>ELETROMECÂNICA JR  /  INDÚSTRIA 4.0</small><strong style="color:white">Chega de <span style="color:#ffca61">mais do mesmo.</span></strong>Conectamos máquinas, energia e dados para sua equipe antecipar falhas e reduzir paradas na produção.</div>`;
 head.after(panel);
 function fit(){
 if(!desktop.matches)return;
 panel.style.marginBottom='0px';
 const y=panel.getBoundingClientRect().bottom;
 let gap=panel.offsetHeight;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
 const n=walker.currentNode,p=n.parentElement;if(!n.data.trim()||p.closest('script,style,header,#jr-earth,#jr-atendimento,nav')||!p.getClientRects().length)continue;
 const r=document.createRange();r.selectNodeContents(n);const b=r.getBoundingClientRect();
 if(b.width&&b.top>=y-1&&b.right>innerWidth*.12&&b.left<innerWidth*.88)gap=Math.min(gap,b.top-y-16);
 }
 panel.style.marginBottom=-Math.max(0,gap)+'px';
 }
 fit();addEventListener('load',fit);addEventListener('resize',fit);
 const c=panel.querySelector('canvas').getContext('2d'),mask=atob('AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHwAPvAAAAAAAAAAAAAAAAAAAAAAAAz37///+AAAAAGoABAAAAAAAAAAAAAIe8P///wAA8AAAAAA8AAAAAAAAAAAwADw////4AAIAAAAAIHAAAAAAAAAAALgvwAf//wAAAAADAAP/wAHIAAAAAADsj38AH/+gAAAAAEAH///OAAAAgBgAAfw3/gB/+gAAAAAEHa///+/9gBAP/6/nbcpwD/+AAAH/Ah7H////////4H//////g8H/gAAAf/6//f////////Mf/////9H4D4A+AA+ev///////////AP/////4AUB4AAAD5/////////////Af1////gHgA4AAAD5///////////LwAHgH///gH0AAAACG4/////////+AMAABAC///4D+AAAAGAx/////////4A4AAAAB////n/gAAAOCB/////////4A4AAAAAf///3/wAAAbH//////////9AgAAAAAP/////wAAADf//////////9AAAAAAAF////8YAAAB///////////8AAAAAAAD////8EAAAB///vv//////5AAAAAAAD////2AAAAB/fxfP//////wAAAAAAAD////gAAAAfxnwPP//////jgAAAAAAD///+AAAAAPCb3/n/////+AAAAAAAAD///8AAAAAfCJf/H////+ECAAAAAAAB///8AAAAAGDRf/n/////mMAAAAAAAA///8AAAAAH+Ai///////E8AAAAAAAAf//wAAAAAP/AA///////BgAAAAAAAAP//gAAAAAf/73///////gAAAAAAAAAD/AQAAAAAf//9/f/////gAAAAAAAAAF+AQAAAAB///+/n/////AAAAAAAAAAC+AAAAAAB///+fwH///+AAAAAAAAAAAeAQAAAAD////f/D///8gAAAAAAAAAAeGEAAAAH////v+B/j/AAAAAAAAAAAAPMAwAAAD////n+AfB+gAAAAAAAAAAAD8AAAAAD////34AeBfAgAAAAAAAAAAAPAAAAAH////3gAcAfAgAAAAAAAAAAADAAAAAD////6AAcAfggAAAAAAAAAAABBwAAAD////8wAMATAIAAAAAAAAAAAAr/AAAB/////gAIASAAAAAAAAAAAAAAH/gAAA/////gACAAAIAAAAAAAAAAAAH/8AAAYH///AAAAsGAAAAAAAAAAAAAH/8AAAAB//+AAAAUOAAAAAAAAAAAAAP/+AAAAB//8AAAAc+gAAAAAAAAAAAAP/9gAAAD//4AAAAMeBgAAAAAAAAAAAP//8AAAB//wAAAAGdCuAAAAAAAAAAAf///AAAA//wAAAACAAHgAAAAAAAAAAP///gAAA//wAAAAB4AHggAAAAAAAAAH///AAAAf/wAAAAACIDQIAAAAAAAAAH//+AAAAf/wAAAAAAAAAAAAAAAAAAAD//+AAAA//wgAAAAABxAAAAAAAAAAAD//8AAAA//wgAAAAAHxgBAAAAAAAAAA//8AAAA//jgAAAAAf/gAAAAAAAAAAAf/8AAAA//DgAAAAAf/gAAAAAAAAAAAf/8AAAAf/DAAAAAD//4CAAAAAAAAAAf/wAAAAf/DAAAAAH//4AAAAAAAAAAAf/AAAAAf+DAAAAAH//8AAAAAAAAAAAf/AAAAAP8AAAAAAH//+AAAAAAAAAAA/+AAAAAP8AAAAAAH//+AAAAAAAAAAA/8AAAAAH4AAAAAAD//+AAAAAAAAAAA/8AAAAAHwAAAAAADwf8AAAAAAAAAAA/gAAAAAAAAAAAAACAP4AAAAAAAAAAB/wAAAAAAAAAAAAAAAD4AEAAAAAAAAB+AAAAAAAAAAAAAAAAAAAGAAAAAAAAB6AAAAAAAAAAAAAAAAAwAMAAAAAAAAA8AAAAAAAAAAAAAAAAAQAYAAAAAAAAB4AAAAAAAAAAAAAAAAAAAwAAAAAAAAB4AAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAACAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAAAAAAA8AAf/8d/AAAAAAAAAAAAkAAAAAAACP/+H//////AAAAAAAAAAC+AAAAIf////8////////AAAAAAAcMCPAAAB//////7////////gAAAD/8D//8AAAH//////////////4AAAH/////8AAAP///////////////4AAI//////gwBwf///////////////4AAAH//////wAC////////////////wAEI////////f//////////////////A/8////////////////////////////////////////////////////////////////////////////////////////'),pts=[],D=Math.PI/180;
 for(let i=0;i<16200;i++){let land=mask.charCodeAt(i>>3)&(128>>(i%8));if(!land&&i%180%10&&Math.floor(i/180)%10)continue;
 let lat=(89-2*Math.floor(i/180))*D;pts.push([(i%180*2-179)*D,Math.cos(lat),Math.sin(lat),land]);}
 function dot(x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 let t=0;
 function draw(){
 c.clearRect(0,0,900,560);let g=c.createRadialGradient(380,174,5,450,280,212);g.addColorStop(0,'#11669b');g.addColorStop(.86,'#031831');g.addColorStop(1,'#168cc2');c.shadowColor='#26bcff';c.shadowBlur=28;dot(450,280,212,g);c.shadowBlur=0;
 for(let [l,h,v,k] of pts){let a=l+.82+t*.13,z=h*Math.cos(a);if(z<=0)continue;dot(450+210*h*Math.sin(a),280-210*v,k?2.5:1,k?'#70e3ff':'#26749a')}
 c.font='600 25px system-ui';
 ['Automação','Robótica','Energia','Dados','Eletrônica','Supervisão'].forEach((s,i)=>{
 let d=i%2?1:-1,j=Math.floor(i/2)-1,x=450+d*266,y=280+j*164,u=450+d*(90+25*j),v=280+j*103+24*d,b=(x+u)/2,f=(y+v)/2-68,q=(t*.4+i*.17)%1;
 c.strokeStyle='#ffc45dcc';c.lineWidth=2;c.beginPath();c.moveTo(u,v);c.quadraticCurveTo(b,f,x,y);c.stroke();dot(u,v,6,'#ffbf50');dot(x,y,4,'#ffbf50');dot(u*(1-q)**2+2*b*q*(1-q)+x*q*q,v*(1-q)**2+2*f*q*(1-q)+y*q*q,5,'white');c.textAlign=d>0?'left':'right';c.fillStyle='#e2f6ff';c.fillText(s,x+d*13,y+8);
 });
 }
 let visible=false,id,last=0,paused=false;
 function loop(now){if(now-last>=40){t+=Math.min(80,now-last)/1000;last=now;draw()}id=requestAnimationFrame(loop)}
 function sync(){cancelAnimationFrame(id);draw();if(visible&&desktop.matches&&!document.hidden&&!reduce.matches&&!paused)id=requestAnimationFrame(loop)}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(panel);
 document.addEventListener('visibilitychange',sync);desktop.addEventListener('change',sync);reduce.addEventListener('change',sync);
 document.addEventListener('click',e=>{if(e.target.closest('button,[role=checkbox],label')?.textContent.includes('animações')){paused=!paused;sync()}});
 sync()
}
desktop.addEventListener('change',mount);if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount()
})();
