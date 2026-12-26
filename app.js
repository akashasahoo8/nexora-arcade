(()=>{
const l=document.createElement("link");l.rel="manifest";l.href="manifest.webmanifest";document.head.appendChild(l);
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
let app=new URLSearchParams(location.search).has("app")||matchMedia("(display-mode: standalone)").matches||document.referrer.startsWith("android-app://");
try{app=app||sessionStorage.getItem("nxapp")==="1";if(app)sessionStorage.setItem("nxapp","1")}catch(e){}
if(!app)return; // browser mein website jaisi hai waisi rahegi

const $=id=>document.getElementById(id),main=document.querySelector("main");
// App mein web ads band
window.makeAd=()=>{};
["adTop","adBottom","adPlay","adSide"].forEach(i=>{$(i).replaceChildren();$(i).style.display="none"});

const tag=(el,t)=>el&&(el.dataset.t=t);
tag(main.querySelector(".hero"),"home");tag($("live"),"home");tag($("daily"),"home rewards");
tag($("q"),"games");tag($("cats"),"games");tag($("local"),"games");
tag($("yt"),"home");tag($("yt").previousElementSibling,"home");
tag($("pages").closest("footer"),"more");tag(main.querySelector("section:not(.hero)"),"more");

const css=document.createElement("style");
css.textContent=`
body{min-height:100vh;background-attachment:fixed;user-select:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}
main{padding:0 14px 180px;gap:14px}
main>h1{position:sticky;top:env(safe-area-inset-top,0px);z-index:3;font-size:20px;margin:0 -14px;padding:16px;background-color:#060811}
main>h1{background:#060811;color:#fbbf24;animation:none;box-shadow:0 0 0 100vmax #060811;clip-path:inset(0 -100vmax)}
.grid{grid-template-columns:repeat(3,1fr);gap:8px}
.card{font-size:12px;animation:none}.card::after{display:none}.th{height:88px;font-size:48px}
#cats{flex-wrap:nowrap!important;overflow-x:auto}#cats button{flex:none;border-radius:99px}
#play{background:#060811;z-index:10}
nav{position:fixed;left:0;right:0;bottom:0;z-index:4;display:flex;background:#111827;border-top:1px solid #1f2937;padding-bottom:calc(64px + env(safe-area-inset-bottom,0px))}
nav button{flex:1;background:none;border:0;color:#94a3b8;padding:10px 0;font:600 15px system-ui}
nav span{display:block;font-size:32px;width:72px;margin:auto;border-radius:99px}
nav .on{color:#fbbf24}nav .on span{background:#fbbf2426}
[data-hide]{display:none!important}`;
document.head.appendChild(css);

const nav=document.createElement("nav");
function open(tab){
 main.querySelectorAll("[data-t]").forEach(e=>e.toggleAttribute("data-hide",!e.dataset.t.includes(tab)));
 [...nav.children].forEach(b=>b.classList.toggle("on",b.dataset.tab===tab));scrollTo(0,0);}
[["home","🏠","Home"],["games","🎮","Games"],["rewards","🏆","Rewards"],["more","👤","More"]].forEach(([k,i,n])=>{
 const b=document.createElement("button");b.dataset.tab=k;b.innerHTML="<span>"+i+"</span>"+n;b.onclick=()=>open(k);nav.appendChild(b);});
document.body.appendChild(nav);open("home");

// Phone ka back button game ya popup band kare
[["play","close"],["info","infoX"]].forEach(([box,btn])=>{let was=false;
 new MutationObserver(()=>{const now=$(box).style.display==="grid";if(now===was)return;was=now;
  if(now)history.pushState({box},"");else if(history.state&&history.state.box===box)history.back();}).observe($(box),{attributes:true,attributeFilter:["style"]});
 addEventListener("popstate",()=>{if($(box).style.display==="grid")$(btn).click();});});
})();
