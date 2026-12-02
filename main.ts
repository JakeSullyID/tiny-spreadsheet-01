import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env
const $=['#VALUE!','#NUM!','#DIV/0!','#N/A','#REF!','#NAME?','#CIRC!'].map(e=>({e}))
const e=v=>v&&v.e,f=x=>isFinite(x)?x:$[1]
const A=s=>[s.charCodeAt()-64,+s.slice(1)],U=Date.UTC
const z=t=>{const M={};let m
const g=(c,r)=>{const x=M[r*32+c];return!x?null:!x.t?x.v:y.has(x)?$[6]:(x.v??=x.t()??0)}
const X=/^\s*([+-]?\d+\.?\d*)\s*(%?)\s*$/,N=v=>typeof v=='number'?v:v==null?0:e(v)?v:typeof v=='boolean'?+v:(m=X.exec(v))?+m[1]/(m[2]?100:1):$[0]
const T=v=>typeof v=='string'?v:v==null?'':e(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':+v.toPrecision(15)+''
const Y=v=>typeof v=='boolean'?v:e(v)?v:v==null?!1:typeof v=='number'?v!=0:{TRUE:!0,FALSE:!1}[v]??$[0]
const j=v=>typeof v=='number'?0:typeof v=='string'?1:2
const D=(a,b)=>{a??=[0,'',!1][j(b)];b??=[0,'',!1][j(a)];let x=j(a),y2=j(b);if(x!=y2)return x<y2?-1:1;let p=x==1?a.toLowerCase():a,q=x==1?b.toLowerCase():b;return(p>q)-(p<q)}
const G=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(g(c,r));return o}
const S=v=>typeof v=='number'
const L=(v,l,t)=>{let k=-1;for(let n=0;n<l.length;n++){const o=D(l[n],v);if(!t){if(!o)return n}else if(o<=0)k=n;else break}return k}
const wn=a=>{const x=N(a());return e(x)?x:x|0}
const Q=(a,o)=>{const x=[];let s=0;for(const n of a){const r=n.g;for(const w of r?G(r):[n()]){const y=r?w:N(w);if(e(y))return y;if(S(y))x.push(y),s+=y}}return o=='a'?x.length?f(s/x.length):$[2]:o=='s'?f(s):x.length?Math[o](...x):0}
const H=(a,l)=>{const t=T(a[0]());if(e(t))return t;const n=a.length==2?wn(a[1]):1;if(e(n))return n;if(n<0)return $[0];return l?t.slice(0,n):n?t.slice(-n):''}
const J=(a,k)=>{let n=N(a[0]());if(e(n))return n;n|=0;if(n<61|n>2958465)return $[1];const d=new Date(U(1900,2,1)+(n-61)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const Z={SUM:a=>Q(a,'s'),AVERAGE:a=>Q(a,'a'),MIN:a=>Q(a,'min'),MAX:a=>Q(a,'max'),
COUNT:a=>{let n=0;for(const q of a){const r=q.g;for(const w of r?G(r):[q()])if(r?S(w):w!=null&&typeof N(w)=='number')n++}return n},
IF:a=>{const c=Y(a[0]());return e(c)?c:c?a[1]():a[2]()},
VLOOKUP:a=>{const v=a[0]();if(e(v))return v;if(v==null)return $[3];const r=a[1].g;if(!r)return $[0];const c=wn(a[2]);if(e(c))return c;const p=a.length==4?Y(a[3]()):!0;if(e(p))return p;if(c<1)return $[0];if(c>r[2]-r[0]+1)return $[4];const k=L(v,G([r[0],r[1],r[0],r[3]]),p?1:0);return k<0?$[3]:g(r[0]+c-1,r[1]+k)},
INDEX:a=>{const r=a[0].g;if(!r)return $[0];let n=wn(a[1]),c=a.length==3?wn(a[2]):1;if(e(n))return n;if(e(c))return c;if(n<1|c<1)return $[0];if(n>r[3]-r[1]+1|c>r[2]-r[0]+1)return $[4];return g(r[0]+c-1,r[1]+n-1)},
MATCH:a=>{const v=a[0]();if(e(v))return v;if(v==null)return $[3];const r=a[1].g;if(!r)return $[0];let t=a.length==3?wn(a[2]):1;if(e(t))return t;t=Math.sign(t);const k=L(v,G(r),t);return k<0?$[3]:k+1},
CONCAT:a=>{let s='';for(const n of a){const r=n.g;for(const w of r?G(r):[n()]){const t=T(w);if(e(t))return t;s+=t}}return s},
LEFT:a=>H(a,1),RIGHT:a=>H(a,0),
LEN:a=>{const t=T(a[0]());return e(t)?t:t.length},
DATE:a=>{const p=a.map(wn);for(const x of p)if(e(x))return x;const[y,m,d]=p;if(y<1900|y>9999)return $[1];const s=(U(y,m-1,d)-U(1899,11,30))/864e5;return s<61|s>2958465?$[1]:s},
YEAR:a=>J(a,0),MONTH:a=>J(a,1),DAY:a=>J(a,2)}
const B=(o,a,b)=>{if(o=='&'){const s=T(a),t=T(b);return e(s)?s:e(t)?t:s+t}
if(o>'/'&o!='^'){if(e(a))return a;if(e(b))return b;const z=D(a,b);return z<0?o[0]=='<'||o=='<>':z>0?o[0]=='>'||o=='<>':o.includes('=')}
const x=N(a),y2=N(b);if(e(x))return x;if(e(y2))return y2;
if(o!='^'){if(o=='/')return y2?f(x/y2):$[2];return f(o=='+'?x+y2:o=='-'?x-y2:x*y2)}
if(x==0&y2<=0)return y2==0?$[1]:$[2];const p=x**y2;return p!=p?$[1]:f(p)}
let R=[]
const P=s=>{const K=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?!\w)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];let m;while(m=K.exec(s))t.push(m);let i=0;R=[]
const o=v=>t[i]&&t[i][5]==v
const M2=(o,l,r)=>()=>B(o,l(),r())
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=M2(t[i++][5],a,n());return a}
const r=()=>{let q=t[i++]
if(q[1])return()=>+q[1]
if(q[2])return()=>q[2].slice(1,-1)
if(q[3]){const p=q[3].replace(/\$/g,'').split(':'),a=A(p[0]),c=A(p[1]??p[0]),g2=[a[0],a[1],c[0],c[1]];R.push(g2);const f=p[1]?()=> $[0]:()=>g(a[0],a[1]);f.g=g2;return f}
if(q[4]){const w=q[4],a=[];if(!o('('))return()=>({TRUE:!0,FALSE:!1}[w]??$[5]);for(i++;!o(')');o(',')&&i++)a.push(C());i++;return()=>Z[w]?Z[w](a):$[5]}
const q2=C();i++;return q2}
const u=()=>{if(o('-')){i++;const a=u();return()=>{const x=N(a());return e(x)?x:-x||0}}return r()}
const p=()=>{let a=u();while(o('%')){i++;const b=a;a=()=>{const x=N(b());return e(x)?x:x/100}}return a}
const C=b(b(b(b(b(p,'^'),'*/'),'+-'),'&'),'<=<>= ')
return C()}
const q=[];let y
for(const l of t.split('\n')){if(!l)continue;const[v,s]=l.split('\t'),[c,r2]=A(v),x={c,r:r2,k:v}
if(s[0]=='='){x.t=P(s.slice(1));x.R=R;q.push(x)}else x.v=s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s)
M[r2*32+c]=x}
y=new Set()
for(const h of q){h.d=[];for(const r of h.R)for(const c of q)if(r[0]<=c.c&&c.c<=r[2]&&r[1]<=c.r&&c.r<=r[3])h.d.push(c)}
for(const h of q){const s=new Set([h]);for(const w of s)for(const v of w.d)v==h?y.add(h):s.add(v)}
return q.map(({c,r,k})=>{const v=g(c,r);return k+'\t'+(e(v)?v.e:typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':''+(v||0))+'\n'}).join('')}
for(const id of fs.readdirSync(I)){const p=I+'/'+id,o=O+'/'+id;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',z(fs.readFileSync(p+'/workbook.txt','utf8')))}
