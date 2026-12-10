// Reads the tools/ folder and writes extra-tools.js.   Run after adding a tool:   node build.js
const fs=require("fs"),vm=require("vm"),path=require("path");
const fail=m=>{console.error("\nERROR: "+m+"\n");process.exit(1)};
const ctx={};ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(__dirname,"custom-tools.js"),"utf8"),ctx);const K=ctx.ToolKit;
function fm(txt,file){const m=txt.replace(/^\uFEFF/,"").match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);if(!m)fail(file+": the file must start with a header block between two --- lines. See tools/README.md.");const h={};m[1].split(/\r?\n/).forEach(l=>{const i=l.indexOf(":");if(i>0)h[l.slice(0,i).trim()]=l.slice(i+1).trim()});return{h,body:m[2].trim()}}
const used=new Set([...fs.readFileSync(path.join(__dirname,"content.js"),"utf8").matchAll(/id:"([a-z0-9-]+)"/g)].map(m=>m[1]).concat("references"));
const dir=path.join(__dirname,"tools"),out=[];
if(fs.existsSync(dir))fs.readdirSync(dir).filter(f=>f.endsWith(".html")).sort().forEach(f=>{const F="tools/"+f,{h,body}=fm(fs.readFileSync(path.join(dir,f),"utf8"),F);
 for(const k of ["id","group","title"])if(!h[k])fail(F+": missing '"+k+":' in the header.");
 if(!/^[a-z0-9-]+$/.test(h.id))fail(F+": id '"+h.id+"' may only use lowercase letters, numbers and hyphens.");
 if(used.has(h.id))fail(F+": id '"+h.id+"' is already used by another tool. Each tool needs a unique id.");used.add(h.id);
 const d={id:h.id,group:h.group,title:h.title,desc:h.desc||""};if(h.before)d.before=h.before;if(h.after)d.after=h.after;if(/^(yes|true)$/i.test(h.wide||""))d.wide=true;
 try{if(h.type==="custom"||(!h.inputs&&!h.outputs)){d.type="custom";const js=[];d.html=body.replace(/<script>([\s\S]*?)<\/script>/g,(m,s)=>{js.push(s);return""}).trim();d.js=js.join("\n")}
 else{d.type="calculator";d.inputs=K.parseInputs(h.inputs||"");d.outputs=K.parseOutputs(h.outputs||"");d.notes=body}
 K.check(d)}catch(e){fail(F+": "+e.message)}
 out.push(d)});
fs.writeFileSync(path.join(__dirname,"extra-tools.js"),"window.EXTRA_TOOLS="+JSON.stringify(out)+";\n");console.log("Built",out.length,"tools from tools/");

// ---- one static page per tool (t/<id>.html) so search engines can index every tool, plus sitemap.xml ----
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/</g,"&lt;");
const c2={EXTRA_TOOLS:out,ToolKit:K,LogicSim:{html:"",init(){}},CircuitBuilder:{html:"",init(){}},document:{getElementById(){return null},querySelector(){return null}}};c2.window=c2;vm.createContext(c2);
try{vm.runInContext(fs.readFileSync(path.join(__dirname,"content.js"),"utf8")+";this.D={TOOLS,SITE};",c2,{filename:"content.js"})}catch(e){fail("content.js has an error: "+e.message)}
const {TOOLS,SITE}=c2.D,tpl=fs.readFileSync(path.join(__dirname,"index.html"),"utf8");const actx={};actx.window=actx;vm.createContext(actx);try{vm.runInContext(fs.readFileSync(path.join(__dirname,"about-text.js"),"utf8"),actx)}catch(e){fail("about-text.js has an error: "+e.message)}const ABOUT=actx.TOOL_ABOUT||{};TOOLS.forEach(t=>{if(!ABOUT[t.id])console.warn("Note: tool '"+t.id+"' has no entry in about-text.js")});
fs.mkdirSync(path.join(__dirname,"t"),{recursive:true});
TOOLS.forEach(t=>{const url=SITE.tech+"/t/"+t.id+".html",ld=JSON.stringify({"@context":"https://schema.org","@type":"WebApplication",name:t.title,description:t.desc,url,applicationCategory:"EducationalApplication",operatingSystem:"Any",isAccessibleForFree:true});
let h=tpl.replace(/<title>[\s\S]*?<\/title>/,"<title>"+esc(t.title)+" | Tech Workbench</title>").replace(/<meta name="description"[^>]*>/,'<meta name="description" content="'+esc(t.desc)+'">').replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="../">\n<link rel="canonical" href="'+url+'">').replace("</head>",'<script type="application/ld+json">'+ld+"</script>\n</head>").replace('<script src="app.js">','<script>window.TOOL_ID="'+t.id+'"</script>\n<script src="app.js">').replace(/<main id="app">[\s\S]*?<\/main>/,'<main id="app"><div class="wrap page solo"><article><h1>'+esc(t.title)+"</h1><p>"+esc(t.desc)+"</p>"+(ABOUT[t.id]?"<h2>About this tool</h2><p>"+esc(ABOUT[t.id][0])+"</p><h3>How to use it</h3><p>"+esc(ABOUT[t.id][1])+"</p>":"")+"<p>This free tool runs in your browser. Please enable JavaScript to use it.</p></article></div></main>");
fs.writeFileSync(path.join(__dirname,"t",t.id+".html"),h)});
const urls=["",...TOOLS.map(t=>"t/"+t.id+".html"),"about.html","contact.html","privacy.html","terms.html"];
fs.writeFileSync(path.join(__dirname,"sitemap.xml"),'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+urls.map(u=>"<url><loc>"+SITE.tech+"/"+u+"</loc></url>").join("\n")+"\n</urlset>\n");
console.log("Built",TOOLS.length,"tool pages and sitemap.xml");
try{if(/YOUR-EMAIL/.test(fs.readFileSync(path.join(__dirname,"contact.html"),"utf8")))console.warn("\nREMINDER: replace YOUR-EMAIL@... in contact.html with a real email before applying to AdSense.\n")}catch(e){}
