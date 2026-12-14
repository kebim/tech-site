/* Loads optional analytics from site-config.js and blocks embedding of this site in other pages. */
(()=>{const c=window.SITE_CONFIG||{},add=(s,a)=>{const e=document.createElement("script");e.async=true;e.src=s;for(const k in a)e.setAttribute(k,a[k]);document.head.appendChild(e)};
if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display="none"}}
if(/^[0-9a-f]{20,40}$/i.test(c.cloudflareToken||""))add("https://static.cloudflareinsights.com/beacon.min.js",{type:"module","data-cf-beacon":JSON.stringify({token:c.cloudflareToken})});
if(/^G-[A-Z0-9]{6,14}$/.test(c.ga4Id||"")){add("https://www.googletagmanager.com/gtag/js?id="+c.ga4Id,{});window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",c.ga4Id,{anonymize_ip:true})}})();

document.addEventListener("DOMContentLoaded",()=>{const d=document,h=d.documentElement;if(!h.dataset.site)h.dataset.site=/^tech\./.test(location.hostname)?"tech":"learn";
const m=d.querySelector("main");if(m){if(!m.id)m.id="main-content";if(!d.querySelector(".skip")){const a=d.createElement("a");a.className="skip";a.href="#"+m.id;a.textContent="Skip to content";d.body.prepend(a)}}
const t=d.createElement("button");t.className="totop";t.type="button";t.setAttribute("aria-label","Back to top");t.textContent="\u2191";t.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});d.body.appendChild(t);
addEventListener("scroll",()=>t.classList.toggle("show",window.scrollY>700),{passive:true});
const cur=()=>d.querySelectorAll(".menu a").forEach(a=>{const p=a.getAttribute("href")||"";if(p&&p!=="#"&&location.pathname.endsWith(p.replace(/^\.\.?\//,"")))a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});cur()});
