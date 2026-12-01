import{mkdirSync as m,readdirSync as r,readFileSync as f,writeFileSync as w}from'node:fs';
const{MAKEFUN_INPUT_DIR:I,MAKEFUN_OUTPUT_DIR:O}=process.env,T=Math;
const Q={e:'#VALUE!'},D={e:'#DIV/0!'},R={e:'#REF!'},M={e:'#NAME?'},A={e:'#N/A'},U={e:'#NUM!'},W={e:'#CIRC!'},X=v=>v?.e!==undefined,N=v=>typeof v=='number',J=v=>typeof v=='string',K=v=>typeof v=='boolean';
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
function P(s){
const t=[];let m;TK.lastIndex=0;
while(TK.lastIndex<s.length&&(m=TK.exec(s)))t.push(m);
let i=0;const op=v=>t[i]&&t[i][5]==v;
const bi=(n,o)=>()=>{let a=n();while(t[i]&&o.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const pr=()=>{const x=t[i++];
if(x[1])return['l',+x[1]];
if(x[2])return['l',x[2].slice(1,-1).replace(/""/g,'"')];
if(x[3]){const[a,b]=x[3].replace(/\$/g,'').split(':').map(q=>[q.charCodeAt()-64,+q.slice(1)]);return b?['g',T.min(a[0],b[0]),T.min(a[1],b[1]),T.max(a[0],b[0]),T.max(a[1],b[1])]:['r',a[0],a[1]]}
if(x[4]){const w=x[4].toUpperCase();
if(op('(')){const a=[];for(i++;!op(')');)a.push(cm()),op(',')&&i++;i++;return['f',w,a]}
return w=='TRUE'?['l',!0]:w=='FALSE'?['l',!1]:['x',w]}
const e=cm();i++;return e};
const un=()=>{let a=op('-')?(i++,['n',un()]):op('+')?(i++,un()):pr();while(op('%'))i++,a=['p',a];return a};
const cm=bi(bi(bi(bi(bi(un,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return cm()}
function wb(text){
const S={},H=[];
for(const l of text.split('\n'))if(l){
const[ref,s]=l.split('\t'),c=l.charCodeAt()-64,r=+ref.slice(1),k=r*32+c,x={f:ref,c,r};
if(s[0]=='='){x.a=P(s.slice(1));H.push(x)}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?!0:s=='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S[k]=x}
for(const f of H){
const s=[];
const wk=n=>{const k=n[0];
if(k=='r'){const z=S[n[2]*32+n[1]];z&&z.a&&s.push(z)}
else if(k=='g'){for(let r=n[2],c;r<=n[4];r++)for(c=n[1];c<=n[3];c++){const z=S[r*32+c];z&&z.a&&s.push(z)}}
else if(k=='b')wk(n[2]),wk(n[3]);
else if(k=='n'||k=='p')wk(n[1]);
else if(k=='f')n[2].forEach(wk)};
wk(f.a);f.d=s}
const Y=new Set();
for(const f of H){const sn=[],st=[...f.d];let y=0;while(st.length){const x=st.pop();if(x==f){y=1;break}if(!sn.includes(x)){sn.push(x);st.push(...x.d)}}if(y)Y.add(f)}
const g=(c,r)=>{const x=S[r*32+c];if(!x)return null;if(!x.a)return x.v;if(Y.has(x))return W;x.v??=ev(x.a)??0;return x.v};
const tn=(v,m)=>N(v)?v:v==null?0:X(v)?v:K(v)?v?1:0:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:Q;
const tt=v=>J(v)?v:v==null?'':X(v)?v:K(v)?v?'TRUE':'FALSE':!v?'0':(+v.toPrecision(15))+'';
const tb=(v,u)=>K(v)?v:X(v)?v:v==null?!1:N(v)?v!=0:(u=v.toUpperCase())=='TRUE'?!0:u=='FALSE'?!1:Q;
const rk=v=>N(v)?0:J(v)?1:2;
const od=(a,b,u,w)=>{if(a==null)a=N(b)?0:J(b)?'':!1;if(b==null)b=N(a)?0:J(a)?'':!1;const x=rk(a),y=rk(b);if(x!=y)return x<y?-1:1;if(x==1){u=a.toLowerCase(),w=b.toLowerCase();return u<w?-1:u>w?1:0}return a<b?-1:a>b?1:0};
const fn=x=>isFinite(x)?x:U;
const wh=v=>X(v)?v:T.trunc(v);
const h=n=>wh(tn(ev(n)));
const L=(a,m,n)=>a.length<m||a.length>n;
const rc=n=>n[0]=='g'?[n[1],n[2],n[3],n[4]]:n[0]=='r'?[n[1],n[2],n[1],n[2]]:null;
const co=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(g(c,r));return o};
const nm=a=>{const o=[];for(const n of a){const q=rc(n);if(q)for(const v of co(q)){if(X(v))return v;if(N(v))o.push(v)}else{const v=tn(ev(n));if(X(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x==null||X(x)||rk(x)!=rk(v))continue;const o=od(x,v);if(!t){if(!o)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
function bn(op,a,b){
if(op=='&'){const s=tt(a),t=tt(b);if(X(s))return s;if(X(t))return t;return s+t}
if('=<>'.includes(op[0])){if(X(a))return a;if(X(b))return b;const o=od(a,b);return op=='='?!o:op=='<>'?!!o:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}
const x=tn(a),y=tn(b);if(X(x))return x;if(X(y))return y;
if(op=='/')return!y?D:fn(x/y);
if(op=='^'){if(!x)return!y?U:y<0?D:0;const p=T.pow(x,y);return isNaN(p)?U:fn(p)}
return fn(op=='+'?x+y:op=='-'?x-y:x*y)}
const sd=(a,l)=>{if(L(a,1,2))return Q;const t=tt(ev(a[0]));if(X(t))return t;const n=a.length==2?h(a[1]):1;if(X(n))return n;if(n<0)return Q;return l?t.slice(0,n):n?t.slice(-n):''};
const pt=(a,k)=>{if(L(a,1,1))return Q;let n=h(a[0]);if(X(n))return n;if(n<61||n>2958465)return U;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]};
const ag=(a,k)=>{const x=nm(a);if(x.e)return x;if(k<2){let s=0;for(const v of x)s+=v;return k?x.length?fn(s/x.length):D:fn(s)}let m=x[0]??0;for(const v of x)if(k==2?v<m:v>m)m=v;return m};
const G={
SUM:a=>ag(a,0),AVERAGE:a=>ag(a,1),MIN:a=>ag(a,2),MAX:a=>ag(a,3),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of co(q))if(N(v))n++}else{const v=ev(x);if(N(v))n++;else if(K(v)||J(v)&&!X(tn(v)))n++}}return n},
IF:a=>{if(L(a,2,3))return Q;const c=tb(ev(a[0]));if(X(c))return c;return c?ev(a[1]):a.length==3?ev(a[2]):!1},
VLOOKUP:a=>{if(L(a,3,4))return Q;const v=ev(a[0]);if(X(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return Q;const c=h(a[2]);if(X(c))return c;const p=a.length==4?tb(ev(a[3])):!0;if(X(p))return p;if(c<1)return Q;if(c>q[2]-q[0]+1)return R;const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?A:g(q[0]+c-1,q[1]+k)},
INDEX:a=>{if(L(a,2,3))return Q;const q=rc(a[0]);if(!q)return Q;let r=h(a[1]);if(X(r))return r;let c=1;if(a.length==3){c=h(a[2]);if(X(c))return c}else if(q[1]==q[3]&&q[2]>q[0])c=r,r=1;if(r<1||c<1)return Q;if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return R;return g(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{if(L(a,2,3))return Q;const v=ev(a[0]);if(X(v))return v;if(v==null)return A;const q=rc(a[1]);if(!q)return Q;let t=1;if(a.length==3){t=h(a[2]);if(X(t))return t;t=T.sign(t)}if(q[1]!=q[3]&&q[0]!=q[2])return A;const k=lk(v,co(q),t);return k<0?A:k+1},
CONCAT:a=>{let s='';for(const n of a){const q=rc(n);for(const v of q?co(q):[ev(n)]){const t=tt(v);if(X(t))return t;s+=t}}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(L(a,1,1))return Q;const t=tt(ev(a[0]));return X(t)?t:t.length},
DATE:a=>{if(L(a,3,3))return Q;const p=[];for(const n of a){const x=h(n);if(X(x))return x;p.push(x)}const[y,m,d]=p;if(y<1900||y>9999)return U;const s=Date.UTC(y,m-1,d)/864e5+25569;return s>=61&&s<=2958465?s:U},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
function ev(n,x){
const k=n[0];
if(k=='l')return n[1];
if(k=='r')return g(n[1],n[2]);
if(k=='g'||k=='x')return k=='g'?Q:M;
if(k=='n'){x=tn(ev(n[1]));return X(x)?x:-x}
if(k=='p'){x=tn(ev(n[1]));return X(x)?x:x/100}
if(k=='f'){const f=Object.hasOwn(G,n[1])&&G[n[1]];return f?f(n[2]):M}
return bn(n[1],ev(n[2]),ev(n[3]))}
const fm=v=>X(v)?v.e:K(v)?v?'TRUE':'FALSE':J(v)?JSON.stringify(v):v==null?'0':v+'';
return H.map(x=>x.f+'\t'+fm(g(x.c,x.r))+'\n').join('')}
for(const id of r(I).sort()){const p=O+'/'+id;m(p,{recursive:!0});w(p+'/values.txt',wb(f(I+'/'+id+'/workbook.txt','utf8')))}
