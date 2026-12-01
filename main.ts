import fs from'node:fs';
const[ED,EV,ER,EM,EN,EU,EC]=['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'].map(c=>({e:c}));
const z=v=>v&&typeof v==='object',F=v=>Number.isFinite(v)?v:EU;let m,RA;
const X=/\s*(?:([\d.]+)|("(?:[^"]|"")*")|([A-Z]\d+(?::[A-Z]\d+)?)|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const PR={'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1,'&':2,'+':3,'-':3,'*':4,'/':4,'^':5};
const P=s=>{const t=[...s.matchAll(X)].map(q=>q.slice(1));let i=0;RA=[];
const io=v=>t[i]?.[4]===v;const e=n=>{let a=u();for(;;){const q=t[i];if((PR[q?.[4]]??0)<n)return a;i++;a=['b',q[4],a,e(PR[q[4]]+1)];}};
const u=()=>{if(io('-')||io('+'))return['u',t[i++][4],u()];let a=p();while(io('%')){i++;a=['p',a];}return a;};
const p=()=>{const q=t[i++];if(!q)throw 0;let k=0;while(q[k]==null)k++;
if(k===0)return['l',+q[0]];
if(k===1)return['l',q[1].slice(1,-1).replace(/""/g,'"')];
if(k===2){const s=q[2].split(':'),a=s[0],b=s[1]||a,x=a.charCodeAt(0)-64,y=+a.slice(1),z=b.charCodeAt(0)-64,w=+b.slice(1),n=s[1]?['R',x<z?x:z,y<w?y:w,x<z?z:x,y<w?w:y]:['r',x,y];RA.push(n);return n;}
if(k===3){const w=q[3].toUpperCase();if(io('(')){i++;const A=[];while(!io(')')){A.push(e(1));if(!io(','))break;i++;}if(!io(')'))throw 0;i++;return['f',w,A];}return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['w',w];}
const a=e(1);if(!io(')'))throw 0;i++;return a;};
return e(1);}
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const N=v=>typeof v==='number'?v:v==null?0:z(v)?v:typeof v==='boolean'?+v:(m=NT.exec(v))==null?EV:+m[1]/(m[2]?100:1);
const T=v=>typeof v==='string'?v:v==null?'':z(v)?v:typeof v==='boolean'?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15));
const B=v=>typeof v==='boolean'?v:z(v)?v:v==null?false:typeof v==='number'?v!==0:(m=v.toUpperCase())==='TRUE'||m==='FALSE'?m==='TRUE':EV;
const R=v=>typeof v==='number'?0:typeof v==='string'?1:2;const BL=[0,'',false];
const C=(a,b)=>{a??=BL[R(b)];b??=BL[R(a)];const x=R(a),y=R(b);
if(x!==y)return x<y?-1:1;if(x===1)a=a.toLowerCase(),b=b.toLowerCase();return a<b?-1:a>b?1:0;};
const W=v=>z(v)?v:Math.trunc(v);
const fv=v=>z(v)?v.e:typeof v==='boolean'?(v?'TRUE':'FALSE'):typeof v==='string'?JSON.stringify(v):v==null?'0':''+v;
const H=text=>{const A={},fc=[];
for(const line of text.split('\n')){if(!line)continue;const[ref,ct]=line.split('\t'),c=ref.charCodeAt(0)-64,r=+ref.slice(1);
if(ct[0]==='='){const cell={ref,c,r,a:P(ct.slice(1).replace(/\$/g,'')),R:RA};fc.push(A[r*32+c]=cell);}
else A[r*32+c]={v:ct[0]==="'"?ct.slice(1):ct==='TRUE'?true:ct==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct};}
for(const f of fc){f.d=[];
for(const s of f.R){if(s[0]==='r'){const g=A[s[2]*32+s[1]];if(g?.a)f.d.push(g);}else for(const g of fc)if(g.c>=s[1]&&g.c<=s[3]&&g.r>=s[2]&&g.r<=s[4])f.d.push(g);}}
for(const f of fc){const s=[...f.d];let n;while(n=s.pop()){if(n===f){f.cir=1;break;}if(n.k!==f){n.k=f;s.push(...n.d);}}}
const gv=(c,r)=>{const x=A[r*32+c];if(!x)return null;if(x.cir)return EC;if(!x.a)return x.v;if(x.v==null)x.v=ev(x.a)??0;return x.v;};
const rc=n=>n[0]==='R'?n:n[0]==='r'?[0,n[1],n[2],n[1],n[2]]:null;
const cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gv(c,r));return o;};
const lk=(v,L,t)=>{let f=-1,k=0;for(const x of L){if(x!==null&&!z(x)&&R(x)===R(v)){const o=C(x,v);if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;}k++;}return f;};
const ac=(a,l,h)=>a.length>=l&&a.length<=h;const ag=(a,f)=>{const o=[];for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(z(v))return v;else if(typeof v==='number')o.push(v);}else{const v=N(ev(x));if(z(v))return v;o.push(v);}}return f(o);};
const wi=(a,j)=>W(N(ev(a[j])));const sd=(a,l)=>{const t=T(ev(a[0]));if(z(t))return t;const n=a[1]?wi(a,1):1;if(z(n))return n;return n<0?EV:l?t.slice(0,n):t.slice(t.length-n);};
const dp=(a,k)=>{const n=wi(a,0);if(z(n))return n;if(n<61||n>2958465)return EU;const d=new Date((n-25569)*864e5);return d['getUTC'+['FullYear','Month','Date'][k]]()+(k==1);};
const FN={SUM:a=>ag(a,x=>F(x.reduce((s,y)=>s+y,0))),AVERAGE:a=>ag(a,x=>x.length?F(x.reduce((s,y)=>s+y,0)/x.length):ED),
MIN:a=>ag(a,x=>x.length?Math.min(...x):0),MAX:a=>ag(a,x=>x.length?Math.max(...x):0),
COUNT(a){let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(typeof v==='number')n++;}else{const v=ev(x);if(typeof v==='number'||typeof v==='boolean'||(typeof v==='string'&&!z(N(v))))n++;}}return n;},
IF(a){if(!ac(a,2,3))return EV;const c=B(ev(a[0]));if(z(c))return c;if(c)return ev(a[1]);return a[2]?ev(a[2]):false;},
VLOOKUP(a){if(!ac(a,3,4))return EV;const v=ev(a[0]);if(z(v))return v;if(v==null)return EN;const q=rc(a[1]);if(!q)return EV;const col=wi(a,2);if(z(col))return col;const ap=a[3]?B(ev(a[3])):true;if(z(ap))return ap;if(col<1)return EV;if(col>q[3]-q[1]+1)return ER;const k=lk(v,cs([0,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?EN:gv(q[1]+col-1,q[2]+k);},
INDEX(a){if(!ac(a,2,3))return EV;const q=rc(a[0]);if(!q)return EV;let row=wi(a,1),col=1;if(z(row))return row;if(a[2]){col=wi(a,2);if(z(col))return col;}else if(q[2]===q[4]&&q[3]>q[1]){col=row;row=1;}if(row<1||col<1)return EV;if(row>q[4]-q[2]+1||col>q[3]-q[1]+1)return ER;return gv(q[1]+col-1,q[2]+row-1);},
MATCH(a){if(!ac(a,2,3))return EV;const v=ev(a[0]);if(z(v))return v;if(v==null)return EN;const q=rc(a[1]);if(!q)return EV;let t=1;if(a[2]){if(z(t=wi(a,2)))return t;t=Math.sign(t);}if(q[2]!==q[4]&&q[1]!==q[3])return EN;const k=lk(v,cs(q),t);return k<0?EN:k+1;},
CONCAT(a){let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){if(z(v))return v;s+=T(v);}}return s;},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN(a){if(!ac(a,1,1))return EV;const t=T(ev(a[0]));return z(t)?t:t.length;},
DATE(a){if(!ac(a,3,3))return EV;const p=a.map((x,j)=>wi(a,j));for(const x of p)if(z(x))return x;if(p[0]<1900||p[0]>9999)return EU;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s<61||s>2958465?EU:s;},
YEAR:a=>dp(a,0),MONTH:a=>dp(a,1),DAY:a=>dp(a,2)};
const ev=n=>{switch(n[0]){
case'l':return n[1];case'r':return gv(n[1],n[2]);case'R':return EV;case'w':return EM;
case'u':{if(n[1]==='+')return ev(n[2]);const x=N(ev(n[2]));return z(x)?x:-x||0;}case'p':{const x=N(ev(n[1]));return z(x)?x:x/100;}
case'f':{const f=FN[n[1]];return f?f(n[2]):EM;}case'b':{const op=n[1],a=ev(n[2]),b=ev(n[3]);
if(op==='&'){const s=T(a),t=T(b);return z(s)?s:z(t)?t:s+t;}
if(PR[op]===1){if(z(a))return a;if(z(b))return b;const o=C(a,b);return{'=':o===0,'<>':o!==0,'<':o<0,'>':o>0,'<=':o<=0,'>=':o>=0}[op];}
const x=N(a),y=N(b);if(z(x))return x;if(z(y))return y;
const o={'+':x+y,'-':x-y,'*':x*y}[op];if(o!==undefined)return F(o);if(op==='/')return y===0?ED:F(x/y);
if(x===0&&y<=0)return y?ED:EU;const p=x**y;return p!==p?EU:F(p);}}};
return{f:fc,g:gv};}
const{MAKEFUN_INPUT_DIR:IN,MAKEFUN_OUTPUT_DIR:OUT}=process.env;for(const id of fs.readdirSync(IN)){try{const{f:fc,g}=H(fs.readFileSync(`${IN}/${id}/workbook.txt`,'utf8'));let o='';for(const c of fc){o+=c.ref+'\t'+fv(g(c.c,c.r))+'\n';}fs.mkdirSync(OUT+'/'+id,{recursive:true});fs.writeFileSync(OUT+'/'+id+'/values.txt',o);}catch{}}
