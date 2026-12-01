import fs from"node:fs";
const{MAKEFUN_INPUT_DIR:I="/input",MAKEFUN_OUTPUT_DIR:O="/output"}=process.env;
const V={e:"#VALUE!"},D={e:"#DIV/0!"},R={e:"#REF!"},A={e:"#N/A"},U={e:"#NUM!"},W={e:"#CIRC!"},M={e:"#NAME?"};
const e=v=>v&&v.e,J=v=>typeof v=="number",S=v=>typeof v=="string",H=v=>typeof v=="boolean";
const N=v=>J(v)?v:v===null?0:e(v)?v:H(v)?v?1:0:(m=>m?+m[1]*(m[4]?0.01:1):V)(/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const T=v=>S(v)?v:v===null?"":e(v)?v:H(v)?v?"TRUE":"FALSE":""+ +v.toPrecision(15);
const B=v=>H(v)?v:e(v)?v:v===null?false:J(v)?v!==0:({TRUE:true,FALSE:false}[v.toUpperCase()]??V);
const z=(v,w)=>v===null?(J(w)?0:S(w)?"":false):v;
const Y=(a,b)=>{a=z(a,b);b=z(b,a);const x=J(a)?0:S(a)?1:2,y=J(b)?0:S(b)?1:2;if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;};
const G=x=>isFinite(x)?x:U;
const Z=v=>(v=N(v),e(v)?v:Math.trunc(v));
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
function P(s){const t=[...s.matchAll(TK)];let i=0;const o=v=>t[i]&&t[i][5]===v,b=(n,p)=>()=>{let a=n();while(t[i]&&p.includes(t[i][5]))a=["b",t[i++][5],a,n()];return a},pr=()=>{const x=t[i++];if(x[1])return["l",+x[1]];if(x[2])return["l",x[2].slice(1,-1).replace(/""/g,'"')];if(x[3]){const[p,q=p]=x[3].replace(/\$/g,"").split(":").map(u=>[u.charCodeAt(0)-64,+u.slice(1)]);return["g",[p[0],p[1],q[0],q[1]],p===q];}if(x[4]){const w=x[4].toUpperCase();if(!o("("))return w==="TRUE"?["l",true]:w==="FALSE"?["l",false]:["m"];i++;const a=[];if(!o(")")){a.push(c());while(o(","))i++,a.push(c());}i++;return["f",w,a];}const y=c();i++;return y;},u=()=>(o("-")||o("+")?["n",t[i++][5],u()]:pr()),pc=()=>{let a=u();for(;o("%");i++)a=["p",a];return a},c=b(b(b(b(b(pc,"^"),"*/"),"+-"),"&"),"=<><><>=<=>=");return c();}
function wb(text){
const C=new Map();
for(const m of text.matchAll(/([A-Z])(\d+)\t([^\n]*)/g)){const c=m[1].charCodeAt(0)-64,r=+m[2],s=m[3],x={c,r,f:m[1]+m[2]};if(s[0]==="=")x.a=P(s.slice(1));else x.v=s[0]==="'"?s.slice(1):s==="TRUE"?true:s==="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;C.set(r*32+c,x);}
const Fs=[...C.values()].filter(x=>x.a),cc=new Set();
const cyc=f=>{const v=new Set();let hit=0;const wk=n=>{if(hit)return;if(n[0]==="g"){const q=n[1];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){const g=C.get(r*32+c);if(g&&g.a){if(g===f)return hit=1;if(!v.has(g))v.add(g),wk(g.a);}}}else if(n[0]==="b")wk(n[2]),wk(n[3]);else if(n[0]==="f")for(const a of n[2])wk(a);else if(n[0]==="n")wk(n[2]);else if(n[0]==="p")wk(n[1]);};wk(f.a);return hit;};
for(const f of Fs)if(cyc(f))cc.add(f);
const val=(c,r)=>{const x=C.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(cc.has(x))return W;x.v??=ev(x.a)??0;return x.v;};
const q0=n=>n&&n[0]==="g"?n[1]:null;
const cs=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o;};
const nums=a=>{const o=[];for(const n of a){const q=q0(n);for(const v of q?cs(q):[N(ev(n))]){if(e(v))return v;if(!q||J(v))o.push(v);}}return o;};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||e(x)||(J(x)?0:S(x)?1:2)!==(J(v)?0:S(v)?1:2))continue;const o=Y(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}return f;};
const sm=a=>{const x=nums(a);if(e(x))return x;return[x.reduce((s,y)=>s+y,0),x.length];};
const ex=(a,h)=>{const x=nums(a);if(e(x))return x;let m=x.length?x[0]:0;for(const y of x)if(h?y>m:y<m)m=y;return m;};
const sd=(a,l)=>{const t=T(ev(a[0]));if(e(t))return t;const n=a.length===2?Z(ev(a[1])):1;if(e(n))return n;if(n<0)return V;return l?t.slice(0,n):n?t.slice(-n):"";};
const pt=(a,k)=>{let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return U;const q=new Date((n-25569)*864e5);return[q.getUTCFullYear(),q.getUTCMonth()+1,q.getUTCDate()][k];};
const F={SUM:a=>{const r=sm(a);return e(r)?r:G(r[0]);},AVERAGE:a=>{const r=sm(a);return e(r)?r:r[1]?G(r[0]/r[1]):D;},MIN:a=>ex(a,0),MAX:a=>ex(a,1),
COUNT:a=>{let n=0;for(const t of a){const q=q0(t),w=q?cs(q):[ev(t)];for(const v of w)if(J(v)||!q&&(H(v)||S(v)&&!e(N(v))))n++;}return n;},
IF:a=>{const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return A;const q=q0(a[1]);if(!q)return V;const c=Z(ev(a[2]));if(e(c))return c;const p=a.length===4?B(ev(a[3])):true;if(e(p))return p;if(c<1)return V;if(c>q[2]-q[0]+1)return R;const k=lk(v,cs([q[0],q[1],q[0],q[3]]),p?1:0);if(k<0)return A;return val(q[0]+c-1,q[1]+k);},
INDEX:a=>{const q=q0(a[0]);if(!q)return V;let r=Z(ev(a[1])),c=a.length===3?Z(ev(a[2])):1;if(e(r))return r;if(e(c))return c;if(a.length<3&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return V;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return val(q[0]+c-1,q[1]+r-1);},
MATCH:a=>{const v=ev(a[0]);if(e(v))return v;if(v===null)return A;const q=q0(a[1]);if(!q)return V;let t=a.length===3?Z(ev(a[2])):1;if(e(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return A;const k=lk(v,cs(q),t);return k<0?A:k+1;},
CONCAT:a=>{let s="";for(const n of a){const q=q0(n);for(const v of q?cs(q):[ev(n)]){const t=T(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{const t=T(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{const y=Z(ev(a[0])),m=Z(ev(a[1])),d=Z(ev(a[2]));if(e(y))return y;if(e(m))return m;if(e(d))return d;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;if(s<61||s>2958465)return U;return s;},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n){
if(!n)return V;
const k=n[0];
if(k==="l")return n[1];
if(k==="m")return M;
if(k==="g")return n[2]?val(n[1][0],n[1][1]):V;
if(k==="n"){const v=ev(n[2]);if(n[1]==="+")return v;const x=N(v);return e(x)?x:-x||0;}
if(k==="p"){const x=N(ev(n[1]));return e(x)?x:x/100;}
if(k==="f"){const f=F[n[1]];return f?f(n[2]):M;}
const a=ev(n[2]),b=ev(n[3]),op=n[1];
if(op==="&"){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t;}
if(op==="="||op[0]==="<"||op[0]===">"){if(e(a))return a;if(e(b))return b;const o=Y(a,b);return op==="="?o===0:op==="<>"?o!==0:op==="<"?o<0:op===">"?o>0:op==="<="?o<=0:o>=0;}
const x=N(a);if(e(x))return x;
const y=N(b);if(e(y))return y;
if(op==="/")return y===0?D:G(x/y);
if(op==="^"){if(x===0&&y===0)return U;if(x===0&&y<0)return D;const p=x**y;return p!==p?U:G(p);}
return G(op==="+"?x+y:op==="-"?x-y:x*y);}
const fm=v=>e(v)?v.e:H(v)?v?"TRUE":"FALSE":S(v)?JSON.stringify(v):""+(v||0);
return Fs.map(x=>x.f+"\t"+fm(val(x.c,x.r))+"\n").join("");
}
for(const id of fs.readdirSync(I))fs.mkdirSync(O+"/"+id,{recursive:true}),fs.writeFileSync(O+"/"+id+"/values.txt",wb(fs.readFileSync(I+"/"+id+"/workbook.txt","utf8")));
