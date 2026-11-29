// FIS certificate dimensions. r1 is the INRUN radius, never the knoll radius.
export const CERTIFIED_HILLS={
 normal:{id:'normal',name:'クールシュヴェル・ノーマルヒル',k:90,hs:96,p:82,n:78.51,h:42.95,s:3.5,betaP:36,beta:36,betaL:32.3,l1:8,l2:6,alpha:10.5,v0:24,r2:107,zu:null,year:2023,certificate:'references/courchevel-hs96-2023.pdf'},
 large:{id:'large',name:'クールシュヴェル・ラージヒル',k:125,hs:132,p:109,n:107.13,h:62.45,s:3.9,betaP:37.5,beta:34,betaL:32.5,l1:15.57,l2:6.68,alpha:11.5,v0:25.6,r2:131,zu:85.17,year:2023,certificate:'references/courchevel-hs132-2023.pdf'},
 flying:{id:'flying',name:'プラニツァ・レタルニツァ',k:200,hs:240,p:183,n:170.45,h:102,s:3.55,betaP:35.9,beta:33.4,betaL:28.7,l1:17,l2:40,alpha:11.5,v0:30,r2:100,zu:135,exitAngle:4.5,year:2026,certificate:'references/planica-hs240-2026.pdf'}
};
const rad=d=>d*Math.PI/180;
function hermite(x,a,ya,ma,b,yb,mb){const h=b-a,t=(x-a)/h;return(2*t**3-3*t*t+1)*ya+(t**3-2*t*t+t)*h*ma+(-2*t**3+3*t*t)*yb+(t**3-t*t)*h*mb;}
export function makeCertifiedHill(id){
 const c=CERTIFIED_HILLS[id];if(!c)throw Error('ジャンプ台を選択してください。');
 const b=rad(c.beta),bp=rad(c.betaP),bl=rad(c.betaL),exit=rad(c.exitAngle??0),k1=(b-bp)/c.l1,k2=(bl-b)/c.l2;
 function arc(s,curvature){if(Math.abs(curvature)<1e-12)return{x:c.n+s*Math.cos(b),z:c.h+s*Math.sin(b)};const angle=b+curvature*s;return{x:c.n+(Math.sin(angle)-Math.sin(b))/curvature,z:c.h+(Math.cos(b)-Math.cos(angle))/curvature};}
 const P=arc(-c.l1,k1),L=arc(c.l2,k2),U={x:L.x+c.r2*(Math.sin(bl)-Math.sin(exit)),z:c.zu??L.z+c.r2*(Math.cos(exit)-Math.cos(bl))};
 function inverse(x,curvature){if(Math.abs(curvature)<1e-12)return(x-c.n)/Math.cos(b);return(Math.asin(Math.max(-1,Math.min(1,Math.sin(b)+curvature*(x-c.n))))-b)/curvature;}
 function z(x){
  if(x<=0)return c.s;
  // Knoll: inferred cubic, horizontal under the takeoff, tangent to P.
  if(x<P.x)return hermite(x,0,c.s,0,P.x,P.z,Math.tan(bp));
  if(x<=c.n)return arc(inverse(x,k1),k1).z;
  if(x<=L.x)return arc(inverse(x,k2),k2).z;
  // Outrun transition: endpoints and slopes retained; not the exact survey/clothoid.
  if(x<U.x)return hermite(x,L.x,L.z,Math.tan(bl),U.x,U.z,Math.tan(exit));
  return U.z+(x-U.x)*Math.tan(exit);
 }
 const ground=x=>-z(x),slope=x=>{const e=.0001;return(ground(x+e)-ground(x-e))/(2*e);};
 function length(a,bx){const sign=bx>=a?1:-1;if(sign<0)[a,bx]=[bx,a];const n=Math.max(4,2*Math.ceil((bx-a)/.1)),dx=(bx-a)/n;let total=0;for(let i=0;i<=n;i++)total+=(i===0||i===n?1:i%2?4:2)*Math.hypot(1,slope(a+i*dx));return sign*dx*total/3;}
 // Certificates round P/K/HS labels independently of l1/l2. Preserve all three labels.
 function distanceAt(x){if(x<P.x)return Math.max(0,c.p+length(P.x,x));if(x<=c.n)return c.k+inverse(x,k1)*(c.k-c.p)/c.l1;if(x<=L.x)return c.k+inverse(x,k2)*(c.hs-c.k)/c.l2;return c.hs+length(L.x,x);}
 return{...c,kx:c.n,ky:-c.h,P:{x:P.x,y:-P.z},L:{x:L.x,y:-L.z},U:{x:U.x,y:-U.z},end:U.x+(id==='flying'?128:98),ground,slope,distanceAt,certifiedSource:true};
}
