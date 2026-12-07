/* Loads optional analytics from site-config.js and blocks embedding of this site in other pages. */
(()=>{const c=window.SITE_CONFIG||{},add=(s,a)=>{const e=document.createElement("script");e.async=true;e.src=s;for(const k in a)e.setAttribute(k,a[k]);document.head.appendChild(e)};
if(window.top!==window.self){try{window.top.location=window.self.location}catch(e){document.documentElement.style.display="none"}}
if(/^[0-9a-f]{20,40}$/i.test(c.cloudflareToken||""))add("https://static.cloudflareinsights.com/beacon.min.js",{defer:"","data-cf-beacon":JSON.stringify({token:c.cloudflareToken})});
if(/^G-[A-Z0-9]{6,14}$/.test(c.ga4Id||"")){add("https://www.googletagmanager.com/gtag/js?id="+c.ga4Id,{});window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",c.ga4Id,{anonymize_ip:true})}})();
