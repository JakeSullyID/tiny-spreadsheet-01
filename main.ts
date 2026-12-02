import fs from'node:fs'
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env
const $='#VALUE! #NUM! #DIV/0! #N/A #REF! #NAME? #CIRC!'.split(' ').map(e=>({e}))
const e=v=>v&&v.e,E=i=>{throw $[i]},C=v=>{if(e(v))throw v;return v}
const z=t=>{const M={};let m,y=new Set(),q=[],Rc=[]
const g=(c,r)=>{const x=M[r*32+c];if(!x)return null;if(!x.t)return x.v;if(y.has(x))return $[6];if(x.v==null){try{x.v=V(x.t)??0}catch(a){x.v=a&&a.e?a:$[0]}}return x.v}
const X=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>typeof v=='number'?v:v==null?0:typeof v=='boolean'?+v:(m=X.exec(C(v)))?+m[1]/(m[2]?100:1):E(0)
const S=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?v?'TRUE':'FALSE':(C(v),+v.toPrecision(15)+'')
const Y=v=>typeof v=='boolean'?v:v==null?!1:typeof v=='number'?v!=0:{TRUE:!0,FALSE:!1}[C(v)]??E(0)
const j=v=>typeof v=='number'?0:typeof v=='string'?1:2
const D=(a,b)=>{C(a);C(b);a??=[0,'',!1][j(b)];b??=[0,'',!1][j(a)];let x=j(a),w=j(b);if(x!=w)return x-w;let p=x==1?a.toLowerCase():a,s=x==1?b.toLowerCase():b;return(p>s)-(p<s)}
const K=n=>n[0]===0||n[0]===1
const G=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(g(c,r));return o}
const L=(v,l,t)=>{let k=-1;for(let n=0;n<l.length;n++){const o=D(l[n],v);if(!o&&!t)return n;if(t){if(o>0)break;k=n}}return k}
const W=a=>N(V(a))|0
const Lv=a=>{const v=V(a[0]);C(v);if(v==null)E(3);if(!K(a[1]))E(0);return[v,a[1]]}
const I=(a,f,h)=>{for(const n of a)if(K(n))for(const v of G(n))f(v);else h(n)}
const Q=a=>{const o=[];I(a,v=>{C(v);typeof v=='number'&&o.push(v)},n=>o.push(N(V(n))));return o}
const B=(o,a,b)=>{if(o=='&')return S(a)+S(b);if(o>'/'&&o!='^'){const z=D(a,b);return z?o[0]==(z<0?'<':'>')||o=='<>':o.includes('=')}const x=N(a),y=N(b);if(o=='/')return y?x/y:E(2);if(o!='^')return o=='+'?x+y:o=='-'?x-y:x*y;if(!x)return y?y<0?E(2):0:E(1);const p=x**y;return p!=p?E(1):p}
const V=n=>{if(!Array.isArray(n))return n;const k=n[0];if(k<2)return k?$[0]:g(n[1],n[2]);return k=='p'?N(V(n[1]))/100:k=='f'?Z[n[1]](n[2]):B(k,V(n[1]),V(n[2]))}
const U=Date.UTC
const J=(a,k)=>{const n=N(V(a[0]))|0;if(n<61||n>2958465)E(1);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const H=(a,l)=>{const t=S(V(a[0]));const n=a.length==2?W(a[1]):1;if(n<0)E(0);return l?t.slice(0,n):n?t.slice(-n):''}
const Z={SUM:a=>Q(a).reduce((s,x)=>s+x,0),AVERAGE:a=>{const x=Q(a);return x.length?Z.SUM(a)/x.length:E(2)},MIN:a=>{const x=Q(a);return x.length?Math.min(...x):0},MAX:a=>{const x=Q(a);return x.length?Math.max(...x):0},COUNT:a=>{let n=0;I(a,v=>{typeof v=='number'&&n++},x=>{try{const v=V(x);if(typeof v=='number'||typeof v=='boolean'||typeof v=='string'&&X.test(v))n++}catch{}});return n},IF:a=>Y(V(a[0]))?V(a[1]):a.length==3?V(a[2]):!1,VLOOKUP:a=>{const[v,r]=Lv(a);const c=W(a[2]);const p=a.length==4?Y(V(a[3])):!0;if(c<1)E(0);if(c>r[3]-r[1]+1)E(4);const k=L(v,G([0,r[1],r[2],r[1],r[4]]),p?1:0);return k<0?E(3):g(r[1]+c-1,r[2]+k)},INDEX:a=>{if(!K(a[0]))E(0);const r=a[0];let n=W(a[1]),c=a.length==3?W(a[2]):1;if(n<1||c<1)E(0);if(n>r[4]-r[2]+1||c>r[3]-r[1]+1)E(4);return g(r[1]+c-1,r[2]+n-1)},MATCH:a=>{const[v,r]=Lv(a);let t=a.length==3?Math.sign(W(a[2])):1;const k=L(v,G(r),t);return k<0?E(3):k+1},CONCAT:a=>{let s='';I(a,v=>{s+=S(v)},n=>{s+=S(V(n))});return s},LEFT:a=>H(a,1),RIGHT:a=>H(a,0),LEN:a=>S(V(a[0])).length,DATE:a=>{const[y,m,d]=a.map(W);if(y<1900||y>9999)E(1);const s=U(y,m-1,d)/864e5+25569;return s<61||s>2958465?E(1):s},YEAR:a=>J(a,0),MONTH:a=>J(a,1),DAY:a=>J(a,2)}
const A=s=>[s.charCodeAt()-64,+s.slice(1)]
const P=s=>{const T=/\s*(?:(\d+\.?\d*)|("[^"]*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y,t=[];let i=0;while(m=T.exec(s))t.push(m);Rc=[]
const o=v=>t[i]&&t[i][5]==v
const b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=[t[i++][5],a,n()];return a}
const r=()=>{const q=t[i++]
if(q[1])return+q[1]
if(q[2])return q[2].slice(1,-1)
if(q[3]){const p=q[3].replace(/\$/g,'').split(':'),a=A(p[0]),d=p[1]?A(p[1]):a;Rc.push([a[0],a[1],d[0],d[1]]);return[+!!p[1],a[0],a[1],d[0],d[1]]}
if(q[4]){const w=q[4],a=[];if(!o('('))return{TRUE:!0,FALSE:!1}[w]??$[5];for(i++;!o(')');o(',')&&i++)a.push(w2());i++;return Z[w]?['f',w,a]:$[5]}
const q2=w2();i++;return q2}
const u=()=>{let a;if(o('-')){i++;a=['-',0,u()]}else if(o('+')){i++;a=u()}else a=r();while(o('%')){i++;a=['p',a]}return a}
const w2=b(b(b(b(b(u,'^'),'*/'),'+-'),'&'),'<=<>= ')
return w2()}
for(const l of t.split('\n')){if(!l)continue;const[v,s]=l.split('\t'),[c,r2]=A(v),x={c,r:r2,k:v}
if(s[0]=='='){x.t=P(s.slice(1));x.R=Rc;q.push(x)}else x.v=s[0]=="'"?s.slice(1):{TRUE:!0,FALSE:!1}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s)
M[r2*32+c]=x}
for(const h of q){const s=new Set([h]);for(const w of s)for(const r of w.R)for(const c of q)if(r[0]<=c.c&&c.c<=r[2]&&r[1]<=c.r&&c.r<=r[3])c==h?y.add(h):s.add(c)}
return q.map(({c,r,k})=>{const v=g(c,r);return k+'\t'+(e(v)?v.e:typeof v=='string'?JSON.stringify(v):v===!0?'TRUE':v===!1?'FALSE':''+(v||0))+'\n'}).join('')}
for(const id of fs.readdirSync(I)){const o=O+'/'+id;fs.mkdirSync(o,{recursive:!0});fs.writeFileSync(o+'/values.txt',z(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
