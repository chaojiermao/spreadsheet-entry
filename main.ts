import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const P=process.env,I=P.MAKEFUN_INPUT_DIR??'/input',O=P.MAKEFUN_OUTPUT_DIR??'/output';
const e=v=>typeof v?.e=='string',E=c=>({e:c}),V='#VALUE!',U='#NUM!',A='#N/A',R='#REF!',D='#DIV/0!',M='#NAME?',F=x=>isFinite(x)?x:E(U);
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>{if(typeof v=='number')return v;if(v===null)return 0;if(e(v))return v;if(typeof v=='boolean')return v?1:0;const m=NR.exec(v);return m?m[2]?+m[1]/100:+m[1]:E(V);};
const S=v=>typeof v=='string'?v:v===null?'':e(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:e(v)?v:v===null?false:typeof v=='number'?v!==0:{TRUE:true,FALSE:false}[v]??E(V);
const K=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const bl=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const Q=(a,b)=>{if(a===null)a=bl(b);if(b===null)b=bl(a);const x=K(a),y=K(b);if(x!==y)return x<y?-1:1;if(x===1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0;};
const H=-25569;
const RX=/\s*(?:([\d.]+)|"((?:[^"]|"")*)"|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_]\w*)|([<>=]+|[-+*/^&%(),]))/g;
let T,J,PN;
const cv=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const op=v=>T[J]?.[5]===v;
const PE={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const ex=p=>{let a=op('-')||op('+')?['n',T[J++][5],ex(6)]:prim();while(op('%')){J++;a=['n','%',a];}while(PE[T[J]?.[5]]>=p){const o=T[J++][5];a=['b',o,a,ex(PE[o]+1)];}return a;};
const prim=()=>{const t=T[J++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].replaceAll('""','"')];if(t[3]){const p=t[3].replaceAll('$','').split(':'),a=cv(p[0]),b=cv(p[1]||p[0]),n=['g',a[0],a[1],b[0],b[1],p[1]?0:1];PN.push(n);return n;}if(t[4]){if(op('(')){J++;const A=[];if(!op(')')){A.push(ex(1));while(op(',')){J++;A.push(ex(1));}}J++;return['f',t[4],A];}return{TRUE:['l',true],FALSE:['l',false]}[t[4]]??['u'];}const q=ex(1);J++;return q;};
const parse=s=>{T=[...s.matchAll(RX)];PN=[];J=0;return ex(1);};
function Y(op,a,b){if(op==='&'){if(e(a))return a;if(e(b))return b;return S(a)+S(b);}if('=<><=>='.includes(op)){if(e(a))return a;if(e(b))return b;const o=Q(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;if(op==='/')return y===0?E(D):F(x/y);if(op==='^'){if(x===0&&y===0)return E(U);if(x===0&&y<0)return E(D);const p=Math.pow(x,y);return p!==p?E(U):F(p);}return F({'+':x+y,'-':x-y,'*':x*y}[op]);}
const fmt=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?'"'+v+'"':v===null?'0':v||'0';
for(const id of readdirSync(I)){mkdirSync(O+'/'+id,{recursive:true});const text=readFileSync(I+'/'+id+'/workbook.txt','utf8');
const cells={},LS=[];
for(const line of text.split('\n')){if(!line)continue;const q=line.split('\t'),s=q[1],a=cv(q[0]),x={c:a[0],r:a[1],k:q[0]};if(s[0]==='='){x.a=parse(s.slice(1));x.g=PN;LS.push(x);}else x.v=s[0]==="'"?s.slice(1):{TRUE:true,FALSE:false}[s]??(/^-?\d+(\.\d+)?$/.test(s)?+s:s);cells[x.r*32+x.c]=x;}
for(const f of LS){const d=new Set(),ad=(c,r)=>{const g=cells[r*32+c];g?.a&&d.add(g);};for(const n of f.g){if(n[5])ad(n[1],n[2]);else for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=n[3];c++)ad(c,r);}f.d=d;}
for(const f of LS){const st=[...f.d],sn=new Set(st);while(st.length){const x=st.pop();if(x===f){f.o=1;break;}for(const y of x.d)if(!sn.has(y)){sn.add(y);st.push(y);}}}
const G=(c,r)=>{const x=cells[r*32+c];if(!x)return null;return!x.a?x.v:x.o?E('#CIRC!'):x.v=x.v??ev(x.a)??0;};
const L=(n,cc)=>{const o=[];for(let r=n[2];r<=n[4];r++)for(let c=n[1];c<=(cc??n[3]);c++)o.push(G(c,r));return o;};
const X=a=>{const o=[];for(const n of a){const vs=n[0]==='g'?L(n):[N(ev(n))];for(const v of vs){if(e(v))return v;if(typeof v=='number')o.push(v);}}return o;};
const k=(v,l,t)=>{let f=-1;for(let j=0;j<l.length;j++){const x=l[j];if(x===null||e(x)||K(x)!==K(v))continue;const o=Q(x,v);if(t===0){if(o===0)return j;}else if(t===1?o<=0:o>=0)f=j;else break;}return f;};
const z=(a,l,h)=>a.length<l||a.length>h;
const w=a=>{const v=N(ev(a));return e(v)?v:Math.trunc(v);};
const u=x=>x.reduce((p,q)=>p+q,0);
const m=(a,hi)=>{const x=X(a);if(e(x))return x;let r=x.length?x[0]:0;for(const v of x)if(hi?v>r:v<r)r=v;return r;};
const h=(a,l)=>{if(z(a,1,2))return E(V);const t=S(ev(a[0]));if(e(t))return t;const n=a.length===2?w(a[1]):1;if(e(n))return n;if(n<0)return E(V);return l?t.slice(0,n):t.slice(-n||1e9);};
const y=(a,k)=>{if(z(a,1,1))return E(V);let n=N(ev(a[0]));if(e(n))return n;n|=0;if(n<61||n>2958465)return E(U);const t=new Date((n+H)*864e5);return k===2?t.getUTCDate():k?t.getUTCMonth()+1:t.getUTCFullYear();};
const Z={
SUM:a=>{const x=X(a);return e(x)?x:F(u(x));},
AVERAGE:a=>{const x=X(a);if(e(x))return x;return x.length?F(u(x)/x.length):E(D);},
MIN:a=>m(a,0),
MAX:a=>m(a,1),
COUNT:a=>{let n=0;for(const x of a){const vs=x[0]==='g'?L(x):[ev(x)];for(const v of vs){if(typeof v=='number')n++;else if(x[0]!=='g'&&(typeof v=='boolean'||typeof v=='string'&&!e(N(v))))n++;}}return n;},
IF:a=>{if(z(a,2,3))return E(V);const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{if(z(a,3,4))return E(V);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(A);const q=a[1];if(q[0]!=='g')return E(V);const c=w(a[2]);if(e(c))return c;const p=a.length===4?B(ev(a[3])):true;if(e(p))return p;if(c<1)return E(V);if(c>q[3]-q[1]+1)return E(R);const j=k(v,L(q,q[1]),p?1:0);return j<0?E(A):G(q[1]+c-1,q[2]+j);},
INDEX:a=>{if(z(a,2,3))return E(V);const q=a[0];if(q[0]!=='g')return E(V);let r=w(a[1]);if(e(r))return r;let c=a.length===3?w(a[2]):1;if(e(c))return c;if(a.length<3&&q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}if(r<1||c<1)return E(V);if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(R);return G(q[1]+c-1,q[2]+r-1);},
MATCH:a=>{if(z(a,2,3))return E(V);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(A);const q=a[1];if(q[0]!=='g')return E(V);let t=1;if(a.length===3){t=w(a[2]);if(e(t))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return E(A);const j=k(v,L(q),t);return j<0?E(A):j+1;},
CONCAT:a=>{let s='';for(const n of a){const vs=n[0]==='g'?L(n):[ev(n)];for(const v of vs){const t=S(v);if(e(t))return t;s+=t;}}return s;},
LEFT:a=>h(a,1),
RIGHT:a=>h(a,0),
LEN:a=>{if(z(a,1,1))return E(V);const t=S(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{if(z(a,3,3))return E(V);const p=a.map(w);for(const v of p)if(e(v))return v;if(p[0]<1900||p[0]>9999)return E(U);const mo=p[0]*12+p[1]-1,yy=mo/12|0,s=Date.UTC(yy,mo-yy*12,1)/864e5+p[2]-1-H;return s<61||s>2958465?E(U):s;},
YEAR:a=>y(a,0),
MONTH:a=>y(a,1),
DAY:a=>y(a,2)};
const ev=n=>{switch(n[0]){case'l':return n[1];case'u':return E(M);case'g':return n[5]?G(n[1],n[2]):E(V);case'n':{if(n[1]==='+')return ev(n[2]);const x=N(ev(n[2]));return e(x)?x:n[1]==='%'?x/100:-x||0;}case'f':return Z[n[1]]?.(n[2])??E(M);default:return Y(n[1],ev(n[2]),ev(n[3]));}};
writeFileSync(O+'/'+id+'/values.txt',LS.map(x=>x.k+'\t'+fmt(G(x.c,x.r))+'\n').join(''));}
