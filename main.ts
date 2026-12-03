import{mkdirSync as D,readdirSync as R,readFileSync as F,writeFileSync as W}from"node:fs";import{join as J}from"node:path";
let I=process.env.MAKEFUN_INPUT_DIR||"/input",O=process.env.MAKEFUN_OUTPUT_DIR||"/output",
E=v=>typeof v=="string"&&v[0]=="#",
N=v=>{if(typeof v=="number")return v;if(v==null)return 0;if(E(v))return v;if(typeof v=="boolean")return v?1:0;let m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i.exec(v);return m?m[2]?+m[1]/100:+m[1]:"#VALUE!"},
T=v=>typeof v=="string"?v:v==null?"":typeof v=="boolean"?v?"TRUE":"FALSE":v===0?"0":""+ +v.toPrecision(15),
B=v=>typeof v=="boolean"?v:E(v)?v:v==null?0:typeof v=="number"?v!=0:(v=v.toUpperCase())=="TRUE"||v!="FALSE"&&"#VALUE!",
K=v=>typeof v=="number"?0:typeof v=="string"?1:2,
C=(a,b)=>{if(a==null||b==null){if(a==null&&b==null)return 0;a==null?a=typeof b=="number"?0:typeof b=="string"?"":0:b=typeof a=="number"?0:typeof a=="string"?"":0}let x=K(a),y=K(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
Q=(a,b)=>a!=null&&b!=null&&!E(a)&&!E(b)&&K(a)==K(b),
Z=x=>isFinite(x)?x:"#NUM!",P=Date.UTC(1899,11,30),
Dp=n=>{n+=719468;let e=Math.floor(n/146097),d=n-146097*e,y=Math.floor((d-Math.floor(d/1460)+Math.floor(d/36524)-Math.floor(d/146096))/365),o=d-(365*y+Math.floor(y/4)-Math.floor(y/100)),m=Math.floor((5*o+2)/153),da=o-Math.floor((153*m+2)/5)+1,mo=m+(m<10?3:-9);return[y+400*e+(mo<=2?1:0),mo,da]},
Y=v=>E(v)?v:typeof v=="boolean"?v?"TRUE":"FALSE":typeof v=="string"?JSON.stringify(v):v==null?"0":""+(v===0?0:v),
M,Vl,Cy,St,G;
let A=s=>{let t=s.match(/\d+(?:\.\d+)?|"(?:[^"]|"")*"|\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?(?![A-Za-z0-9_.(])|[A-Za-z_][A-Za-z0-9_.]*|<>|<=|>=|[-+*\/^&=<>%(),]/g)||[],i=0,op=x=>t[i]==x&&i++;
let rf=x=>{let z=x.replace(/\$/g,"").split(":"),a=z[0],b=z[1]||a,ac=a.charCodeAt(0)-64,ar=+a.slice(1),bc=b.charCodeAt(0)-64,br=+b.slice(1);return[Math.min(ac,bc),Math.min(ar,br),Math.max(ac,bc),Math.max(ar,br)]};
let pr=()=>{let x=cm();while(t[i]&&/^(=|<>|<=|>=|<|>)$/.test(t[i])){let o=t[i++];x=["b",o,x,cm()]}return x};
let cm=()=>{let x=ad();while(op("&"))x=["b","&",x,ad()];return x};
let ad=()=>{let x=mu();while(t[i]=="+"||t[i]=="-"){let o=t[i++];x=["b",o,x,mu()]}return x};
let mu=()=>{let x=pw();while(t[i]=="*"||t[i]=="/"){let o=t[i++];x=["b",o,x,pw()]}return x};
let pw=()=>{let x=un();while(op("^"))x=["b","^",x,un()];return x};
let un=()=>{let x=po();while(op("%"))x=["p",x];return x};
let po=()=>{if(t[i]=="+"||t[i]=="-"){let o=t[i++];return["u",o,po()]}return at()};
let at=()=>{let x=t[i++];if(!x)return["l",null];if(x[0]=='"')return["l",x.slice(1,-1).replace(/""/g,'"')];if(/^\d/.test(x))return["l",+x];if(/^\$?[A-Z]\$?\d/i.test(x)){let n=x.toUpperCase();if(n=="TRUE")return["l",true];if(n=="FALSE")return["l",false];return["r",...rf(x)]}if(x=="("){let e=pr();op(")");return e}let n=x.toUpperCase();if(op("(")){let a=[];if(!op(")")){a.push(pr());while(op(","))a.push(pr());op(")")}return["f",n,a]}return n=="TRUE"?["l",true]:n=="FALSE"?["l",false]:["n",n]};
return pr()};
let U=v=>Array.isArray(v)?v[0]==v[2]&&v[1]==v[3]?G(v[0],v[1]):"#VALUE!":v;
let X=(o,a,b)=>{if(o=="&"){a=T(U(a));if(E(a))return a;b=T(U(b));return E(b)?b:a+b}
 if(o=="="||o=="<>"||o=="<"||o==">"||o=="<="||o==">="){a=U(a);if(E(a))return a;b=U(b);if(E(b))return b;let c=C(a,b);return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}
 a=N(U(a));if(E(a))return a;b=N(U(b));if(E(b))return b;
 if(o=="+")return Z(a+b);if(o=="-")return Z(a-b);if(o=="*")return Z(a*b);if(o=="/")return b==0?"#DIV/0!":Z(a/b);
 if(!a&&!b)return"#NUM!";if(!a&&b<0)return"#DIV/0!";let z=a**b;return z!=z?"#NUM!":Z(z)};
let H=(x1,y1,x2,y2)=>{let r=[];for(let y=y1;y<=y2;y++)for(let x=x1;x<=x2;x++)r.push(G(x,y));return r};
let Wn=a=>{let r=[];for(let x of a){let q=x[0]=="r"&&!(x[1]==x[3]&&x[2]==x[4])?x:null;if(q){for(let v of H(q[1],q[2],q[3],q[4])){if(E(v))return v;typeof v=="number"&&r.push(v)}}else{let v=N(V(x));if(E(v))return v;r.push(v)}}return r};
let Ag=(a,m)=>{let r=Wn(a);if(E(r))return r;if(m==1&&!r.length)return"#DIV/0!";if(m<2){let s=0;for(let x of r)s+=x;return Z(m?s/r.length:s)}let s=r.length?r[0]:0;for(let x of r)if(m==2?x<s:x>s)s=x;return s};
let Lk=(v,l,t)=>{let f=-1;for(let i=0;i<l.length;i++){let x=l[i];if(!Q(x,v))continue;let c=C(x,v);if(!t){if(!c)return i}else if(t==1?c<=0:c>=0)f=i;else break}return f};
let Sd=(a,left)=>{let s=T(V(a[0]));if(E(s))return s;let n=a.length>1?N(V(a[1])):1;if(E(n))return n;n|=0;if(n<0)return"#VALUE!";return left?s.slice(0,n):n?s.slice(-n):""};
let Dt=(a,k)=>{let n=N(V(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return"#NUM!";let d=Dp(n+(P/864e5|0));return [d[0],d[1],d[2]][k]};
let FN={
SUM:a=>Ag(a,0),AVERAGE:a=>Ag(a,1),MIN:a=>Ag(a,2),MAX:a=>Ag(a,3),
COUNT:a=>{let n=0;for(let x of a){if(x[0]=="r"&&!(x[1]==x[3]&&x[2]==x[4])){for(let v of H(x[1],x[2],x[3],x[4]))typeof v=="number"&&n++}else{let v=V(x);typeof v=="number"?n++:(typeof v=="boolean"||typeof v=="string"&&!E(N(v)))&&n++}}return n},
IF:a=>{let c=B(V(a[0]));if(E(c))return c;return c?V(a[1]):a.length>2?V(a[2]):0},
VLOOKUP:a=>{let v=V(a[0]);if(E(v))return v;if(v==null)return"#N/A";let q=a[1];if(q[0]!="r")return"#VALUE!";let c=N(V(a[2]));if(E(c))return c;c|=0;let ap=a.length>3?B(V(a[3])):1;if(E(ap))return ap;if(c<1)return"#VALUE!";if(c>q[3]-q[1]+1)return"#REF!";let k=Lk(v,H(q[1],q[2],q[1],q[4]),ap?1:0);return k<0?"#N/A":G(q[1]+c-1,q[2]+k)},
INDEX:a=>{let q=a[0];if(q[0]!="r")return"#VALUE!";let r=N(V(a[1]));if(E(r))return r;r|=0;let c=1;if(a.length>2){c=N(V(a[2]));if(E(c))return c;c|=0}else if(q[2]==q[4]&&q[3]>q[1]){c=r;r=1}if(r<1||c<1)return"#VALUE!";if(r>q[4]-q[2]+1||c>q[3]-q[1]+1)return"#REF!";return G(q[1]+c-1,q[2]+r-1)},
MATCH:a=>{let v=V(a[0]);if(E(v))return v;if(v==null)return"#N/A";let q=a[1];if(q[0]!="r")return"#VALUE!";let t=1;if(a.length>2){t=N(V(a[2]));if(E(t))return t;t=Math.sign(t|0)}if(q[2]!=q[4]&&q[1]!=q[3])return"#N/A";let k=Lk(v,H(q[1],q[2],q[3],q[4]),t);return k<0?"#N/A":k+1},
CONCAT:a=>{let s="";for(let x of a){let q=x[0]=="r"?x:null;for(let v of q?H(q[1],q[2],q[3],q[4]):[V(x)]){let z=T(v);if(E(z))return z;s+=z}}return s},
LEFT:a=>Sd(a,1),RIGHT:a=>Sd(a,0),LEN:a=>{let s=T(V(a[0]));return E(s)?s:s.length},
DATE:a=>{let y=N(V(a[0]));if(E(y))return y;let m=N(V(a[1]));if(E(m))return m;let d=N(V(a[2]));if(E(d))return d;y|=0;m|=0;d|=0;if(y<1900||y>9999)return"#NUM!";let s=(Date.UTC(y,m-1,d)-P)/864e5;return s<61||s>2958465?"#NUM!":s},
YEAR:a=>Dt(a,0),MONTH:a=>Dt(a,1),DAY:a=>Dt(a,2)};
let V=x=>{let t=x[0];if(t=="l")return x[1];if(t=="r")return x[1]==x[3]&&x[2]==x[4]?G(x[1],x[2]):"#VALUE!";if(t=="u"){let v=V(x[2]);if(x[1]=="+")return v;v=N(v);return E(v)?v:v==0?0:-v}if(t=="p"){let v=N(V(x[1]));return E(v)?v:v/100}if(t=="b")return X(x[1],V(x[2]),V(x[3]));if(t=="f"){let f=FN[x[1]];return f?f(x[2]):"#NAME?"}if(t=="n")return"#NAME?";return"#VALUE!"};
G=(c,r)=>{let k=32*r+c,s=M.get(k);if(s===undefined)return null;if(Vl.has(k))return Vl.get(k);if(s[0]!="="){let v=s[0]=="'"?s.slice(1):s=="TRUE"?true:s=="FALSE"?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;Vl.set(k,v);return v}if(Cy.has(k))return"#CIRC!";if(St.has(k))return"#CIRC!";St.add(k);let v;try{v=V(A(s.slice(1)))}catch{v="#NAME?"}St.delete(k);v=v==null?0:v;Vl.set(k,v);return v};
for(let dir of R(I).sort()){
 let txt;try{txt=F(J(I,dir,"workbook.txt"),"utf8")}catch{continue}
 M=new Map();Vl=new Map();Cy=new Set();St=new Set();
 let keys=[];
 for(let l of txt.split("\n")){if(!l)continue;let t=l.indexOf("\t");if(t<0)continue;let r=l.slice(0,t),sv=l.slice(t+1),m=/^([A-Z])([1-9]\d{0,2})$/.exec(r);if(!m)continue;let k=32*+m[2]+m[1].charCodeAt(0)-64;M.set(k,sv);keys.push([k,r])}
 let g=new Map();
 for(let [k] of keys){let s=M.get(k);if(s[0]!="=")continue;let a=[],z=s.replace(/\$/g,""),re=/([A-Z])(\d+)(?::([A-Z])(\d+))?/g,x;while(x=re.exec(z)){let c=x[1].charCodeAt(0)-64,r0=+x[2],c2=x[3]?x[3].charCodeAt(0)-64:c,r2=x[4]?+x[4]:r0;for(let y=Math.min(r0,r2);y<=Math.max(r0,r2);y++)for(let c0=Math.min(c,c2);c0<=Math.max(c,c2);c0++){let kk=32*y+c0;if(M.has(kk)&&M.get(kk)[0]=="=")a.push(kk)}}g.set(k,a)}
 let vis=new Set(),stk=[];
 let dfs=k=>{if(Cy.has(k)||vis.has(k))return;let j=stk.indexOf(k);if(j>=0){for(let x of stk.slice(j))Cy.add(x);return}stk.push(k);for(let d of g.get(k)||[])dfs(d);stk.pop();vis.add(k)};
 for(let k of g.keys())dfs(k);
 D(J(O,dir),{recursive:true});
 let out="";
 for(let [k,r] of keys){if(M.get(k)[0]!="=")continue;out+=r+"\t"+Y(G(k&31,k>>5))+"\n"}
 W(J(O,dir,"values.txt"),out)
}
