import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const e=v=>v&&typeof v=='object'&&typeof v.e=='string',E=c=>({e:c}),V='#VALUE!',U='#NUM!',A='#N/A',R='#REF!',D='#DIV/0!',M='#NAME?',F=x=>Number.isFinite(x)?x:E(U),W=v=>e(v)?v:Math.trunc(v);
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;let s=v.trim();const p=s.endsWith('%');if(p)s=s.slice(0,-1).trim();if(!s||/[^0-9.eE+-]/.test(s))return E(V);const n=Number(s);return Number.isNaN(n)?E(V):p?n/100:n;};
const S=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):v===0?'0':String(Number(v.toPrecision(15)));
const B=v=>{if(typeof v=='boolean')return v;if(e(v))return v;if(v===null)return false;if(typeof v=='number')return v!==0;const u=v.toUpperCase();return u==='TRUE'?true:u==='FALSE'?false:E(V);};
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const Q=(a,b)=>{if(a===null)a=typeof b=='number'?0:typeof b=='string'?'':false;if(b===null)b=typeof a=='number'?0:typeof a=='string'?'':false;const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1){const l=a.toLowerCase(),m=b.toLowerCase();return l<m?-1:l>m?1:0;}return a<b?-1:a>b?1:0;};
const H=Date.UTC(1899,11,30)/864e5;
const C=z=>{const t=new Date(z*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()];};
const RX=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
let T,J,PN;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const op=v=>T[J]?.[5]===v;
const PE={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
function ex(p){let a;if(op('-')||op('+')){const o=T[J++][5];a=['n',o,ex(6)];}else a=prim();while(op('%')){J++;a=['n','%',a];}while(PE[T[J]?.[5]]>=p){const o=T[J++][5];a=['b',o,a,ex(PE[o]+1)];}return a;}
function prim(){const t=T[J++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];if(t[3]){const p=t[3].replaceAll('$','').split(':'),a=cv(p[0]),b=p[1]?cv(p[1]):a,n=['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),p[1]?0:1];PN.push(n);return n;}if(t[4]){const w=t[4].toUpperCase();if(op('(')){J++;const A=[];if(!op(')')){A.push(ex(1));while(op(',')){J++;A.push(ex(1));}}J++;return['f',w,A];}if(w==='TRUE')return['l',true];if(w==='FALSE')return['l',false];return['u'];}const q=ex(1);J++;return q;}
function parse(s){T=[];PN=[];RX.lastIndex=0;let m;while(RX.lastIndex<s.length&&(m=RX.exec(s)))T.push(m);J=0;return ex(1);}
function Y(op,a,b){if(op==='&'){const s=S(a);if(e(s))return s;const t=S(b);return e(t)?t:s+t;}if('=<><><=>='.includes(op)){if(e(a))return a;if(e(b))return b;const o=Q(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;if(op==='+')return F(x+y);if(op==='-')return F(x-y);if(op==='*')return F(x*y);if(op==='/')return y===0?E(D):F(x/y);if(x===0&&y===0)return E(U);if(x===0&&y<0)return E(D);const p=Math.pow(x,y);return Number.isNaN(p)?E(U):F(p);}
const fmt=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0);
function wb(text){
const cells=new Map(),refs=[];
for(const line of text.split('\n')){if(!line)continue;const t=line.indexOf('\t'),ref=line.slice(0,t),s=line.slice(t+1),x={c:ref.charCodeAt(0)-64,r:+ref.slice(1),k:ref};if(s[0]==='='){x.f=1;x.a=parse(s.slice(1));x.g=PN;refs.push(x);}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(x.r*32+x.c,x);}
const LS=[...cells.values()].filter(x=>x.f);
for(const f of LS){const d=new Set();for(const n of f.g){if(n[5]){const g=cells.get(n[2]*32+n[1]);if(g&&g.f)d.add(g);}else for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++){const g=cells.get(r*32+c);if(g&&g.f)d.add(g);}}f.d=d;}
for(const f of LS){const st=[...f.d],sn=new Set(st);while(st.length){const x=st.pop();if(x===f){f.o=1;break;}for(const y of x.d)if(!sn.has(y)){sn.add(y);st.push(y);}}}
const G=(c,r)=>{const x=cells.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(x.o)return E('#CIRC!');if(x.v===undefined)x.v=ev(x.a)??0;return x.v;};
const L=n=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)o.push(G(c,r));return o;};
const X=a=>{const o=[];for(const n of a){if(n[0]==='g')for(const v of L(n)){if(e(v))return v;if(typeof v=='number')o.push(v);}else{const v=N(ev(n));if(e(v))return v;o.push(v);}}return o;};
const k=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||e(x)||K(x)!==K(v))continue;const o=Q(x,v);if(t===0){if(o===0)return j;}else if(t===1?o<=0:o>=0)f=j;else break;}return f;};
const z=(a,l,h)=>a.length<l||a.length>h;
const w=a=>W(N(ev(a)));
const u=x=>x.reduce((p,q)=>p+q,0);
const m=(a,hi)=>{const x=X(a);if(e(x))return x;let r=x.length?x[0]:0;for(const v of x)if(hi?v>r:v<r)r=v;return r;};
const h=(a,l)=>{if(z(a,1,2))return E(V);const t=S(ev(a[0]));if(e(t))return t;const n=a.length===2?w(a[1]):1;if(e(n))return n;if(n<0)return E(V);return l?t.slice(0,n):n===0?'':t.slice(-n);};
const y=(a,k)=>{if(z(a,1,1))return E(V);let n=N(ev(a[0]));if(e(n))return n;n=Math.floor(n);if(n<61||n>2958465)return E(U);return C(n+H)[k];};
const Z={
SUM:a=>{const x=X(a);return e(x)?x:F(u(x));},
AVERAGE:a=>{const x=X(a);if(e(x))return x;return x.length?F(u(x)/x.length):E(D);},
MIN:a=>m(a,0),
MAX:a=>m(a,1),
COUNT:a=>{let n=0;for(const x of a){if(x[0]==='g'){for(const v of L(x))if(typeof v=='number')n++;}else{const v=ev(x);if(typeof v=='number'||typeof v=='boolean')n++;else if(typeof v=='string'&&!e(N(v)))n++;}}return n;},
IF:a=>{if(z(a,2,3))return E(V);const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(z(a,3,4))return E(V);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(A);const q=a[1];if(q[0]!=='g')return E(V);const c=w(a[2]);if(e(c))return c;const p=a.length===4?B(ev(a[3])):true;if(e(p))return p;if(c<1)return E(V);if(c>q[3]-q[1]+1)return E(R);const j=k(v,L([0,q[1],q[2],q[1],q[4]]),p?1:0);return j<0?E(A):G(q[1]+c-1,q[2]+j);},
INDEX:a=>{if(z(a,2,3))return E(V);const q=a[0];if(q[0]!=='g')return E(V);let r=w(a[1]);if(e(r))return r;let c=1;if(a.length===3){c=w(a[2]);if(e(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(R);return G(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(z(a,2,3))return E(V);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(A);const q=a[1];if(q[0]!=='g')return E(V);let t=1;if(a.length===3){t=w(a[2]);if(e(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return E(A);const j=k(v,L(q),t);return j<0?E(A):j+1;},
CONCAT:a=>{let s='';for(const n of a){if(n[0]==='g')for(const v of L(n)){const t=S(v);if(e(t))return t;s+=t;}else{const t=S(ev(n));if(e(t))return t;s+=t;}}return s;},
LEFT:a=>h(a,1),
RIGHT:a=>h(a,0),
LEN:a=>{if(z(a,1,1))return E(V);const t=S(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{if(z(a,3,3))return E(V);const p=[];for(const x of a){const v=w(x);if(e(v))return v;p.push(v);}if(p[0]<1900||p[0]>9999)return E(U);const mo=p[0]*12+p[1]-1,yy=Math.floor(mo/12),s=Date.UTC(yy,mo-yy*12,1)/864e5+p[2]-1-H;return s<61||s>2958465?E(U):s;},
YEAR:a=>y(a,0),
MONTH:a=>y(a,1),
DAY:a=>y(a,2)};
function ev(n){switch(n[0]){case'l':return n[1];case'u':return E(M);case'g':return n[5]?G(n[1],n[2]):E(V);case'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return e(x)?x:n[1]==='%'?x/100:x===0?0:-x;}case'f':{const f=Z[n[1]];return typeof f=='function'?f(n[2]):E(M);}default:return Y(n[1],ev(n[2]),ev(n[3]));}}
return refs.map(x=>x.k+'\t'+fmt(G(x.c,x.r))+'\n').join('');
}
for(const id of readdirSync(I).sort()){mkdirSync(O+'/'+id,{recursive:true});writeFileSync(O+'/'+id+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
