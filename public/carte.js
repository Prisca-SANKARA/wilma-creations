// Carte de fidélité : un numéro à 8 chiffres (le dernier détecte les fautes de frappe) et son code QR, dessiné ici sans service extérieur.
const Carte=(()=>{
const cle=s=>{let t=0;[...s].reverse().forEach((c,i)=>{let n=+c;if(i%2===0){n*=2;if(n>9)n-=9}t+=n});return(10-t%10)%10};
const neuf=()=>{const a=crypto.getRandomValues(new Uint32Array(1))[0],s=String(1000000+a%9000000);return s+cle(s)};
const juste=s=>/^\d{8}$/.test(s)&&cle(s.slice(0,7))===+s[7];
const ecrit=s=>s.replace(/(\d{4})(\d{4})/,'$1 $2');
// numéro court d'une commande, le même pour la cliente et pour Wilma
const num=c=>c.ref?c.ref:typeof c.id==='number'?String(c.id).slice(-5):String(10000+[...String(c.id)].reduce((h,x)=>(h*31+x.charCodeAt(0))>>>0,7)%90000);
// QR version 1, correction M, 20 caractères au plus
function qr(texte){const A='0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:',b=[],met=(v,n)=>{for(let i=n-1;i>=0;i--)b.push(v>>i&1)};met(2,4);met(texte.length,9);for(let i=0;i<texte.length;i+=2)i+1<texte.length?met(A.indexOf(texte[i])*45+A.indexOf(texte[i+1]),11):met(A.indexOf(texte[i]),6);
 met(0,Math.min(4,128-b.length));while(b.length%8)b.push(0);const o=[];for(let i=0;i<b.length;i+=8)o.push(parseInt(b.slice(i,i+8).join(''),2));for(let p=0xEC;o.length<16;p^=0xEC^0x11)o.push(p);
 const mul=(x,y)=>{let z=0;for(let i=7;i>=0;i--){z=(z<<1)^((z>>>7)*0x11D);z^=((y>>>i)&1)*x}return z};let g=Array(9).fill(0).concat(1),r=1;for(let i=0;i<10;i++){for(let j=0;j<10;j++){g[j]=mul(g[j],r);if(j<9)g[j]^=g[j+1]}r=mul(r,2)}
 let e=Array(10).fill(0);for(const x of o){const f=x^e.shift();e.push(0);g.forEach((c,i)=>e[i]^=mul(c,f))}const d=[...o,...e],N=21,m=[...Array(N)].map(()=>Array(N).fill(0)),u=[...Array(N)].map(()=>Array(N).fill(0)),S=(x,y,v)=>{if(x>=0&&y>=0&&x<N&&y<N){m[y][x]=+v;u[y][x]=1}};
 for(let i=0;i<N;i++){S(6,i,i%2===0);S(i,6,i%2===0)}for(const[cx,cy]of[[3,3],[N-4,3],[3,N-4]])for(let y=-4;y<5;y++)for(let x=-4;x<5;x++){const k=Math.max(Math.abs(x),Math.abs(y));S(cx+x,cy+y,k!==2&&k!==4)}
 const F=0x5412,B=i=>F>>i&1;for(let i=0;i<6;i++)S(8,i,B(i));S(8,7,B(6));S(8,8,B(7));S(7,8,B(8));for(let i=9;i<15;i++)S(14-i,8,B(i));for(let i=0;i<8;i++)S(N-1-i,8,B(i));for(let i=8;i<15;i++)S(8,N-15+i,B(i));S(8,N-8,1);
 let i=0;for(let a=N-1;a>=1;a-=2){if(a===6)a=5;for(let v=0;v<N;v++)for(let j=0;j<2;j++){const x=a-j,y=((a+1)&2)===0?N-1-v:v;if(!u[y][x]&&i<208){m[y][x]=(d[i>>3]>>(7-(i&7))&1)^+((x+y)%2===0);i++}else if(!u[y][x])m[y][x]=+((x+y)%2===0)}}return m}
function code(carte){const m=qr('WILMA '+carte),s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS('http://www.w3.org/2000/svg','path');s.setAttribute('viewBox','-3 -3 27 27');s.setAttribute('class','qr');s.setAttribute('role','img');s.setAttribute('aria-label','Code QR de la carte '+ecrit(carte));s.setAttribute('shape-rendering','crispEdges');p.setAttribute('d',m.flatMap((l,y)=>l.map((v,x)=>v?`M${x} ${y}h1v1h-1z`:'')).join(''));s.append(p);return s}
return{neuf,juste,ecrit,code,num,cle}})();
