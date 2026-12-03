import fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const[E1,E2,E3,E4,E5,E6,E7]=['#VALUE!','#DIV/0!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(e=>({e}));
const E=v=>v&&v.e!==undefined;
let m,u;
const K=-2209161600000;
const Q=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const N=v=>typeof v=='number'?v:v===null?0:E(v)?v:typeof v=='boolean'?v?1:0:(m=Q.exec(v))?m[2]?m[1]/100:+m[1]:E1;
const T=v=>typeof v=='string'?v:v===null?'':E(v)?v:typeof v=='boolean'?v?'TRUE':'FALSE':v===0?'0':''+(+v.toPrecision(15));
const U=v=>typeof v=='boolean'?v:E(v)?v:v===null?false:typeof v=='number'?v!==0:(u=v.toUpperCase())=='TRUE'?true:u=='FALSE'?false:E1;
const Y=v=>typeof v=='number'?0:typeof v=='string'?1:2;
const z=t=>t=='number'?0:t=='string'?'':false;
const d=(a,b)=>{if(a===null&&b===null)return 0;if(a===null)a=z(typeof b);if(b===null)b=z(typeof a);const x=Y(a),y=Y(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0};
const f=x=>isFinite(x)?x:E6;
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const R=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function k(s){return[...s.matchAll(R)].map(w=>{let g=1;while(!w[g])g++;return[g,w[g]]})}
function p(s,D,A,F){const t=k(s);let i=0;
const I=v=>t[i]?.[0]==5&&t[i][1]==v;
const P=o=>o=='^'?5:'*/'.includes(o)?4:'+-'.includes(o)?3:o=='&'?2:'=<>'.includes(o[0])?1:0;
const e=p=>{let a=c();while(t[i]?.[0]==5&&P(t[i][1])>=p){const o=t[i++][1];a=[5,o,a,e(P(o)+1)]}return a};
const m=()=>{const x=t[i++];
if(x[0]==1)return[0,+x[1]];
if(x[0]==2)return[0,x[1].slice(1,-1).replaceAll('""','"')];
if(x[0]==3){const q=x[1].replaceAll('$','').split(':');const a=cc(q[0]);if(q.length==1){const y=A[a[1]*32+a[0]];if(y&&y.f)D.add(y);return[1,a[0],a[1],a[0],a[1]]}const b=cc(q[1]),c1=Math.min(a[0],b[0]),r1=Math.min(a[1],b[1]),c2=Math.max(a[0],b[0]),r2=Math.max(a[1],b[1]);for(const y of F)if(y.c>=c1&&y.c<=c2&&y.r>=r1&&y.r<=r2)D.add(y);return[2,c1,r1,c2,r2]}
if(x[0]==4){const w=x[1].toUpperCase();if(I('(')){i++;const a=[];if(!I(')')){a.push(e(1));while(I(',')){i++;a.push(e(1))}}i++;return[4,w,a]}return w=='TRUE'?[0,true]:w=='FALSE'?[0,false]:[3,w]}
const z=e(1);i++;return z};
const u=()=>I('-')||I('+')?[6,t[i++][1],u()]:m();
const c=()=>{let a=u();while(I('%')){i++;a=[7,a]}return a};
return e(1)}
function r(s){const w=[],a=[],G=[];
for(const l of s.split('\n')){if(!l)continue;const[c,t]=l.split('\t');const q=cc(c);const x={c:q[0],r:q[1],ref:c,f:t[0]=='=',ct:t};if(!x.f)x.v=t[0]=="'"?t.slice(1):t=='TRUE'?true:t=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(t)?+t:t;a[x.r*32+x.c]=x;w.push(x);if(x.f)G.push(x)}
for(const x of G){x.d=new Set();x.ast=p(x.ct.slice(1),x.d,a,G)}
const y=(x,s,v)=>[...x.d].some(z=>z==s||!v.has(z)&&v.add(z)&&y(z,s,v));
for(const x of G)if(y(x,x,new Set([x])))x.g=1;
function V(c,r){const x=a[r*32+c];if(!x)return null;if(x.f){if(x.g)return E7;if(x.v===undefined&&(x.v=v(x.ast))===null)x.v=0}return x.v}
const R=n=>n.length==5?n.slice(1):null;
function C(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(V(c,r));return o}
function A(a){const o=[];for(const g of a){const q=R(g);if(q){for(const v of C(q)){if(E(v))return v;if(typeof v=='number')o.push(v)}}else{const x=N(v(g));if(E(x))return x;o.push(x)}}return o}
const n=(a,i)=>{const x=N(v(a[i]));return E(x)?x:x-x%1};
function L(v,l,t){let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||E(x)||Y(x)!=Y(v))continue;const o=d(x,v);if(t==0){if(o==0)return k}else if(o*t<=0)f=k;else break}return f}
function X(a,d){const x=A(a);return E(x)?x:x.reduce((p,v)=>d>0?p>v?p:v:p<v?p:v,x[0]??0)}
function S(a,l){const t=T(v(a[0]));if(E(t))return t;const x=a.length==2?n(a,1):1;if(E(x))return x;if(x<0)return E1;return l?t.slice(0,x):t.slice(t.length-x)}
function P(a,k){const x=n(a,0);if(E(x))return x;if(x<61||x>2958465)return E6;const t=new Date(K+x*864e5);return[t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate()][k]}
const F={
SUM:a=>{const x=A(a);return E(x)?x:f(x.reduce((s,v)=>s+v,0))},
AVERAGE:a=>{const x=A(a);return E(x)?x:x.length?f(x.reduce((s,v)=>s+v,0)/x.length):E2},
MIN:a=>X(a,-1),MAX:a=>X(a,1),
COUNT:a=>{let n=0;for(const g of a){const q=R(g);if(q){for(const v of C(q))if(typeof v=='number')n++;continue}const x=v(g);n+=x!==null&&!E(N(x))?1:0}return n},
IF:a=>{const c=U(v(a[0]));if(E(c))return c;if(c)return v(a[1]);return a.length==3?v(a[2]):false},
VLOOKUP:a=>{const x=v(a[0]);if(E(x))return x;if(x===null)return E5;const q=R(a[1]);if(!q)return E1;const c=n(a,2);if(E(c))return c;const y=U(a.length==4?v(a[3]):true);if(E(y))return y;if(c<1||c>q[2]-q[0]+1)return c<1?E1:E3;const k=F.MATCH([a[0],[2,q[0],q[1],q[0],q[3]],[0,y?1:0]]);return E(k)?k:F.INDEX([a[1],[0,k],[0,c]])},
INDEX:a=>{const q=R(a[0]);if(!q)return E1;let r=n(a,1);if(E(r))return r;let c=a.length==3?n(a,2):q[1]==q[3]&&q[2]>q[0]?r:1;if(E(c))return c;if(a.length!=3&&q[1]==q[3]&&q[2]>q[0])r=1;if(r<1||c<1||r>q[3]-q[1]+1||c>q[2]-q[0]+1)return r<1||c<1?E1:E3;return V(q[0]+c-1,q[1]+r-1)},
MATCH:a=>{const x=v(a[0]);if(E(x))return x;if(x===null)return E5;const q=R(a[1]);if(!q)return E1;let t=a.length==3?n(a,2):1;if(E(t))return t;t=Math.sign(t);if(q[1]!=q[3]&&q[0]!=q[2])return E5;const k=L(x,C(q),t);return k<0?E5:k+1},
CONCAT:a=>{let s='';for(const g of a){const q=R(g);for(const c of q?C(q):[v(g)]){if(E(c))return c;s+=T(c)}}return s},
LEFT:a=>S(a,1),RIGHT:a=>S(a,0),
LEN:a=>{const t=T(v(a[0]));return E(t)?t:t.length},
DATE:a=>{const p=a.map((g,i)=>n(a,i));const e=p.find(E);if(e)return e;if(p[0]<1900||p[0]>9999)return E6;const t=p[0]*12+p[1]-1,yy=Math.floor(t/12);const s=(new Date(0).setUTCFullYear(yy,t-yy*12,1)-K)/864e5+p[2]-1;if(s<61||s>2958465)return E6;return s},
YEAR:a=>P(a,0),MONTH:a=>P(a,1),DAY:a=>P(a,2)};
function B(op,a,b){if(E(a)||E(b))return E(a)?a:b;if(op=='&')return T(a)+T(b);if(op=='='||op[0]=='<'||op[0]=='>'){const o=d(a,b);return{'=':o==0,'<>':o!=0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op]}const x=N(a);if(E(x))return x;const y=N(b);if(E(y))return y;const t=op=='+'?x+y:op=='-'?x-y:op=='*'?x*y:op=='/'?y==0?E2:x/y:x==0?y==0?E6:y<0?E2:0:x**y;return E(t)?t:t!=t?E6:f(t)}
function v(n){const k=n[0];if(k<4)return k<2?(k?V(n[1],n[2]):n[1]):k==2?E1:E4;if(k==5)return B(n[1],v(n[2]),v(n[3]));if(k==4){const h=F[n[1]];return h?h(n[2]):E4}if(k==7){const x=N(v(n[1]));return E(x)?x:x/100}const x=v(n[2]);if(n[1]=='+')return x;const y=N(x);return E(y)?y:-y}
let o='';for(const x of w)if(x.f){const v=V(x.c,x.r);o+=x.ref+'\t'+(E(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+v)+'\n'}return o}
for(let k=1;k<11;k++){const j='/i'+('00'+k).slice(-3);fs.mkdirSync(O+j,{recursive:true});fs.writeFileSync(O+j+'/values.txt',r(fs.readFileSync(I+j+'/workbook.txt','utf8')))}
