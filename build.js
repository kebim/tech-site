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
