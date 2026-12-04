/* Tool kit: builds tools from simple definitions. Used by the site, write-tool.html and build.js. */
window.ToolKit=(()=>{
const MH=["sqrt","pow","log","log2","log10","abs","sin","cos","tan","floor","ceil","round","min","max","PI"],MV=MH.map(k=>Math[k]),ID=/^[A-Za-z_][A-Za-z0-9_]*$/;
const parseInputs=s=>{const r=s.split("|").map(x=>x.trim()).filter(Boolean).map(p=>{const a=p.split("=").map(x=>x.trim());if(a.length<3)throw new Error('Input "'+p+'" must look like:  name = Label = default value');const n=a[0],d=a[a.length-1],l=a.slice(1,-1).join("=").trim();
if(!ID.test(n))throw new Error('Input name "'+n+'" may only use letters, numbers and _, and cannot start with a number.');if(MH.includes(n))throw new Error('Input name "'+n+'" is reserved. Choose another.');if(d===""||!isFinite(+d))throw new Error('The default value for "'+n+'" must be a number.');return{n,l,d}});
if(!r.length)throw new Error("Add at least one input.");if(new Set(r.map(x=>x.n)).size!==r.length)throw new Error("Two inputs have the same name.");return r};
const parseOutputs=s=>{const r=s.split("|").map(x=>x.trim()).filter(Boolean).map(p=>{const i=p.indexOf("=");if(i<1||!p.slice(i+1).trim())throw new Error('Output "'+p+'" must look like:  Label = formula');return{l:p.slice(0,i).trim(),f:p.slice(i+1).trim()}});if(!r.length)throw new Error("Add at least one output.");return r};
const compile=(d,f)=>new Function(...d.inputs.map(i=>i.n),...MH,"return ("+f.replace(/\^/g,"**")+")");
function check(d){if(d.type==="custom"){if(!(d.html||"").trim())throw new Error("The tool needs some HTML.");try{new Function("$",d.js||"")}catch(e){throw new Error("The JavaScript has an error: "+e.message)}return}
d.outputs.forEach(o=>{try{compile(d,o.f)(...d.inputs.map(i=>+i.d),...MV)}catch(e){throw new Error('Formula "'+o.f+'" for "'+o.l+'" has a problem: '+e.message)}})}
const fmt=x=>typeof x==="string"?x:typeof x==="boolean"?String(x):!isFinite(x)?"undefined":(Math.abs(x)>=1e12||(x!==0&&Math.abs(x)<1e-6))?x.toExponential(4):String(Number(x.toPrecision(10)));
function makeTool(d){const b={id:d.id,group:d.group,title:d.title,desc:d.desc,wide:!!d.wide},G=id=>document.getElementById(id);
if(d.type==="custom")return{...b,html:d.html,init(){try{new Function("$",d.js||"")(G)}catch(e){const p=document.createElement("p");p.className="err";p.textContent="This tool has a script error: "+e.message;const t=document.querySelector(".tool")||G("w-pv");if(t)t.prepend(p)}}};
const fns=d.outputs.map(o=>compile(d,o.f));
return{...b,html:`<div class="g">${d.inputs.map(i=>`<div><label for="ci-${i.n}">${i.l}</label><input id="ci-${i.n}" type="number" step="any" value="${i.d}" inputmode="decimal"></div>`).join("")}</div><p class="err" id="cerr"></p><table class="tt">${d.outputs.map((o,k)=>`<tr><td class="l">${o.l}</td><td class="l out" id="co-${k}"></td></tr>`).join("")}</table>${d.notes||""}`,
init(){const run=()=>{const v=d.inputs.map(i=>G("ci-"+i.n).value.trim()),e=G("cerr");if(v.some(x=>x===""||!isFinite(+x))){e.textContent="Enter a number in every box.";fns.forEach((f,k)=>G("co-"+k).textContent="");return}e.textContent="";fns.forEach((f,k)=>{let r;try{r=fmt(f(...v.map(Number),...MV))}catch(x){r="error"}G("co-"+k).textContent=r})};d.inputs.forEach(i=>G("ci-"+i.n).addEventListener("input",run));run()}}}
return{makeTool,parseInputs,parseOutputs,check,fmt}})();
