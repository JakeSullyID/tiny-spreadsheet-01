import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const A=s=>[s.charCodeAt()-64,+s.slice(1)],U=Date.UTC;
const $=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'].map(e=>({e})),e=v=>v&&v.e,f=x=>isFinite(x)?x:$[1];
function P(s){const K=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];let m;while(m=K.exec(s))t.push(m);let i=0;
const o=v=>t[i]&&t[i][5]==v;
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const r=()=>{let q=t[i++];
if(q[1]||q[2])return['l',q[1]?+q[1]:q[2].slice(1,-1).replaceAll('""','"')];
if(q[3]){const p=q[3].replaceAll('$','').split(':'),a=A(p[0]),c=A(p[1]??p[0]);return['g',[Math.min(a[0],c[0]),Math.min(a[1],c[1]),Math.max(a[0],c[0]),Math.max(a[1],c[1])],!p[1]]}
if(q[4]){const w=q[4].toUpperCase(),a=[];if(!o('('))return w=='TRUE'?['l',!0]:w=='FALSE'?['l',!1]:['m',w];for(i++;!o(')');o(',')&&i++)a.push(C());i++;return['f',w,a]}
q=C();i++;return q};
const u=()=>o('-')|o('+')?['n',t[i++][5],u()]:r();
const p=()=>{let a=u();for(;o('%');i++)a=['p',0,a];return a};
const C=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'<=<>=');
return C()}
const z=t=>{const M={};let m;
for(const l of t.split('\n')){if(!l)continue;const[v,s]=l.split('\t'),[c,r]=A(v),x={c,r,k:v};
if(s[0]=='=')x.ast=P(s.slice(1));else x.v=s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);
M[r*32+c]=x}
const q=Object.values(M).filter(x=>x.ast),y=new Set();
for(const h of q){const d=[];
const w=n=>{const k=n[0];
if(k=='g'){const r=n[1];for(const g of q)if(r[0]<=g.c&&g.c<=r[2]&&r[1]<=g.r&&g.r<=r[3])d.push(g)}
else if(k=='b')w(n[2]),w(n[3]);
else if(k=='f')for(const a of n[2])w(a);
else if(n[2])w(n[2])};
w(h.ast);h.d=d}
for(const h of q){const s=new Set([h]);for(const w of s)for(const v of w.d)v==h?y.add(h):s.add(v)}
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.ast)return x.v;if(y.has(x))return $[6];x.v??=V(x.ast)??0;return x.v},X=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,N=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=X.exec(v))?+m[1]/(m[2]?100:1):$[0],T=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+'',Y=v=>typeof v=='boolean'?v:e(v)?v:v==null?!1:typeof v=='number'?v!=0:{TRUE:!0,FALSE:!1}[v.toUpperCase()]??$[0],j=v=>typeof v=='number'?0:typeof v=='string'?1:2,D=(a,b)=>{const c=a??[0,'',!1][j(b)],d=b??[0,'',!1][j(a)],x=j(c),y2=j(d);if(x!=y2)return x<y2?-1:1;const p=x==1?c.toLowerCase():+c,q=x==1?d.toLowerCase():+d;return p<q?-1:p>q?1:0},R=n=>n[0]=='g'?n[1]:null,G=n=>{const o=[];for(let r=n[1];r<=n[3];r++)for(let c=n[0];c<=n[2];c++)o.push(g(c,r));return o},S=v=>typeof v=='number',L=(v,l,t)=>{let k=-1;for(let n=0;n<l.length;n++){const x=l[n];if(x==null||e(x)||j(x)!=j(v))continue;const o=D(x,v);if(!t){if(!o)return n}else if(t==1?o<=0:o>=0)k=n;else break}return k},W=v=>e(v)?v:Math.trunc(v);
const wn=a=>W(N(V(a))),Q=(a,o)=>{const x=[];let s=0;for(const n of a){const r=R(n);for(const v of r?G(r):[V(n)]){const w=r?v:N(v);if(e(w))return w;if(S(w))x.push(w),s+=w}}return o=='a'?x.length?f(s/x.length):$[2]:o=='s'?f(s):x.length?Math[o](...x):0},H=(a,l)=>{const t=T(V(a[0]));if(e(t))return t;const n=a.length==2?wn(a[1]):1;if(e(n))return n;if(n<0)return $[0];return l?t.slice(0,n):t.slice(t.length-n)},J=(a,k)=>{let n=N(V(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61|n>2958465)return $[1];const t=new Date(U(1900,2,1)+(n-61)*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]};
const AC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const Z={SUM:a=>Q(a,'s'),AVERAGE:a=>Q(a,'a'),MIN:a=>Q(a,'min'),MAX:a=>Q(a,'max'),
COUNT:a=>{let n=0;for(const q of a){const r=R(q);for(const v of r?G(r):[V(q)])if(S(v)||!r&&(v===!0||v===!1||typeof v=='string'&&X.test(v)))n++}return n},
IF:a=>{const c=Y(V(a[0]));if(e(c))return c;return c?V(a[1]):a.length==3?V(a[2]):!1},
VLOOKUP:a=>{const v=V(a[0]);if(e(v))return v;if(v==null)return $[3];const q=R(a[1]);if(!q)return $[0];const c=wn(a[2]);if(e(c))return c;const p=a.length==4?Y(V(a[3])):!0;if(e(p))return p;if(c<1)return $[0];if(c>q[2]-q[0]+1)return $[4];const k=L(v,G([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?$[3]:g(q[0]+c-1,q[1]+k)},
INDEX:a=>{const q=R(a[0]);if(!q)return $[0];let r=wn(a[1]),c=a.length==3?wn(a[2]):1;if(e(r))return r;if(e(c))return c;if(a.length==2&q[1]==q[3]&q[2]>q[0]){c=r;r=1}if(r<1|c<1)return $[0];if(r>q[3]-q[1]+1|c>q[2]-q[0]+1)return $[4];return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const v=V(a[0]);if(e(v))return v;if(v==null)return $[3];const q=R(a[1]);if(!q)return $[0];let t=a.length==3?wn(a[2]):1;if(e(t))return t;t=Math.sign(t);if(q[1]!=q[3]&q[0]!=q[2])return $[3];const k=L(v,G(q),t);return k<0?$[3]:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=R(n);for(const v of q?G(q):[V(n)]){const t=T(v);if(e(t))return t;s+=t}}return s},
LEFT:a=>H(a,1),RIGHT:a=>H(a,0),
LEN:a=>{const t=T(V(a[0]));return e(t)?t:t.length},
DATE:a=>{const p=a.map(wn);for(const x of p)if(e(x))return x;const[y,m,d]=p;if(y<1900|y>9999)return $[1];const s=(U(y,m-1,d)-U(1899,11,30))/864e5;return s<61|s>2958465?$[1]:s},
YEAR:a=>J(a,0),MONTH:a=>J(a,1),DAY:a=>J(a,2)};
function B(o,a,b){if(o=='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}
if(o>'/'&&o!='^'){if(e(a))return a;if(e(b))return b;const z=D(a,b);return o=='='?z==0:o=='<>'?z!=0:o=='<'?z<0:o=='>'?z>0:o=='<='?z<=0:z>=0}
const x=N(a),y2=N(b);if(e(x))return x;if(e(y2))return y2;
if(o!='^'){if(o=='/')return y2==0?$[2]:f(x/y2);return f(o=='+'?x+y2:o=='-'?x-y2:x*y2)}
if(x==0&y2<=0)return y2==0?$[1]:$[2];const p=x**y2;return p!=p?$[1]:f(p)}
function V(n){const k=n[0];if(k=='l')return n[1];if(k=='g')return n[2]?g(...n[1]):$[0];
if(k=='n'){const v=V(n[2]);if(n[1]=='+')return v;const x=N(v);return e(x)?x:-x||0}
if(k=='p'){const x=N(V(n[2]));return e(x)?x:x/100}
if(k=='m'|k=='f'){const h=k=='f'?Z[n[1]]:0;if(!h)return $[5];const c=AC[n[1]];if(c&&(n[2].length<(c/10|0)|n[2].length>c%10))return $[0];return h(n[2])}
return B(n[1],V(n[2]),V(n[3]))}
return q.map(({c,r,k})=>{const v=g(c,r);return k+'\t'+(e(v)?v.e:typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':''+(v||0))+'\n'}).join('')};
for(const id of fs.readdirSync(I)){const p=I+'/'+id,o=O+'/'+id;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',z(fs.readFileSync(p+'/workbook.txt','utf8')))}
