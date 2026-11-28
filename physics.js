import {makePaperHill} from './paper-hill.js';
export const REFERENCE_AIRSPEED=25;
export const G=9.81, TAKEOFF_ANGLE=-10*Math.PI/180;
export const HILLS={
 normal:{id:'normal',name:'ノーマルヒル',k:90,hs:100,ratio:.52,beta:33},
 large:{id:'large',name:'ラージヒル',k:125,hs:140,ratio:.56,beta:33},
 flying:{id:'flying',name:'フライングヒル',k:200,hs:225,ratio:.61,beta:30}
};
const rad=d=>d*Math.PI/180;
export function hermite(x,x0,y0,m0,x1,y1,m1){const h=x1-x0,t=(x-x0)/h;return(2*t**3-3*t*t+1)*y0+(t**3-2*t*t+t)*h*m0+(-2*t**3+3*t*t)*y1+(t**3-t*t)*h*m1;}
// Teaching profiles: a smooth knoll, circular landing zone, smooth transition and flat outrun.
// These are not certified hill designs. K anchors a slope-based distance scale.
export function makeHill(id){
 if(id==='sapporo')return makePaperHill();
 const h=HILLS[id];if(!h)throw Error('ジャンプ台を選択してください。');
 const kx=h.k/1.005/Math.hypot(1,h.ratio),kz=kx*h.ratio,b=rad(h.beta),r=3.3*h.k,bp=b+rad(2);
 const circle=angle=>({x:kx+r*(Math.sin(b)-Math.sin(angle)),z:kz+r*(Math.cos(angle)-Math.cos(b))});
 const bl=b-(h.hs-h.k)/r,P=circle(bp),L=circle(bl),U={x:L.x+.4*h.k,z:L.z+.2*h.k*Math.tan(bl)};
 function z(x){
  if(x<=0)return 3+Math.tan(bp/6)*x;
  if(x<P.x)return hermite(x,0,3,Math.tan(bp/6),P.x,P.z,Math.tan(bp));
  if(x<=L.x){const s=Math.sin(b)-(x-kx)/r;return kz+r*(Math.sqrt(Math.max(0,1-s*s))-Math.cos(b));}
  if(x<U.x)return hermite(x,L.x,L.z,Math.tan(bl),U.x,U.z,0);
  return U.z;
 }
 const ground=x=>-z(x);
 const slope=x=>{const e=.001;return(ground(x+e)-ground(x-e))/(2*e);};
 const slopeLength=(a,c)=>{if(a===c)return 0;const sign=c>a?1:-1;if(sign<0)[a,c]=[c,a];const count=Math.max(4,2*Math.ceil((c-a)/.2));const dx=(c-a)/count;let sum=0;for(let i=0;i<=count;i++){const v=Math.hypot(1,slope(a+i*dx));sum+=(i===0||i===count?1:i%2?4:2)*v;}return sign*dx*sum/3;};
 const distanceAt=x=>Math.max(0,h.k+slopeLength(kx,x));
 return {...h,kx,ky:-kz,distanceAt,P:{x:P.x,y:-P.z},L:{x:L.x,y:-L.z},U:{x:U.x,y:-U.z},end:U.x+.5*h.k,ground,slope};
}
export function constantForces(lift,drag){return(_time,_state)=>({lift,drag});}
export function aerodynamicForces(p){return(_time,s)=>{const airSpeed=Math.hypot(s.vx+(p.wind??0),s.vy),q=(airSpeed/REFERENCE_AIRSPEED)**2;return{lift:p.lift*q,drag:p.drag*q};};}
export function competitionDistance(value){return Math.max(0,Math.round((value+1e-9)*2)/2);}
export function forces(s,p,provider=aerodynamicForces(p)){
 const {lift,drag}=provider(s.t,s);if(!Number.isFinite(lift)||!Number.isFinite(drag)||lift<0||drag<0)throw Error('揚力・抗力には0以上の有限値を指定してください。');
 const airVx=s.vx+(p.wind??0),airVy=s.vy,airSpeed=Math.hypot(airVx,airVy),ux=airSpeed>1e-8?airVx/airSpeed:1,uy=airSpeed>1e-8?airVy/airSpeed:0;
 return {lift,drag,airVx,airVy,airSpeed,lx:-lift*uy,ly:lift*ux,dx:-drag*ux,dy:-drag*uy,gx:0,gy:-p.mass*G};
}
function derivative(s,p,provider){const f=forces(s,p,provider);return{x:s.vx,y:s.vy,vx:(f.lx+f.dx)/p.mass,vy:(f.ly+f.dy)/p.mass-G};}
export function step(s,dt,p,provider){
 const add=(a,k,h)=>({t:a.t+h,x:a.x+k.x*h,y:a.y+k.y*h,vx:a.vx+k.vx*h,vy:a.vy+k.vy*h});
 const a=derivative(s,p,provider),b=derivative(add(s,a,dt/2),p,provider),c=derivative(add(s,b,dt/2),p,provider),d=derivative(add(s,c,dt),p,provider);
 const next={t:s.t+dt};for(const k of ['x','y','vx','vy'])next[k]=s[k]+dt/6*(a[k]+2*b[k]+2*c[k]+d[k]);return next;
}
export function initialVelocity(p){
 const angle=p.rampAngle??10,jump=p.jumpSpeed??0;
 if(!Number.isFinite(angle)||angle<0||angle>20||!Number.isFinite(jump)||jump<0||jump>5)throw Error('踏切斜度は0〜20°、蹴り上げ速度は0〜5 m/sにしてください。');
 const a=angle*Math.PI/180;return{vx:p.speed*Math.cos(a)+jump*Math.sin(a),vy:-p.speed*Math.sin(a)+jump*Math.cos(a)};
}
export function simulate(p,{dt=.01,maxTime=30,provider=aerodynamicForces(p)}={}){
 for(const k of ['mass','speed','lift','drag'])if(!Number.isFinite(p[k]))throw Error('すべてのパラメータに数値を入力してください。');
 if(p.mass<40||p.mass>120||p.speed<10||p.speed>40||p.lift<0||p.lift>1000||p.drag<0||p.drag>600)throw Error('入力範囲を確認してください。');
 if(!Number.isFinite(p.wind??0)||Math.abs(p.wind??0)>5)throw Error('自然風は−5〜+5 m/sで入力してください。');
 const hill=makeHill(p.hill);let s={t:0,x:0,y:0,...initialVelocity(p)};
 const samples=[s];let reason='time';
 while(s.t<maxTime-1e-9){
  const h=Math.min(dt,maxTime-s.t),next=step(s,h,p,provider);
  if(!['x','y','vx','vy'].every(k=>Number.isFinite(next[k])))throw Error('この条件では計算を続けられません。');
  if(next.y<=hill.ground(next.x)){
   let lo=0,hi=h;for(let i=0;i<35;i++){const mid=(lo+hi)/2,q=step(s,mid,p,provider);if(q.y>hill.ground(q.x))lo=mid;else hi=mid;}
   s=step(s,(lo+hi)/2,p,provider);samples.push(s);reason='landed';break;
  }
  if(next.vx<=.1||Math.hypot(next.vx,next.vy)<.5){reason='stalled';s=next;samples.push(s);break;}
  s=next;samples.push(s);
 }
 const angle=Math.atan2(s.vy,s.vx),hillAngle=Math.atan(hill.slope(s.x));
 return{params:{...p},hill,samples,reason,last:s,duration:s.t,landed:reason==='landed',distance:reason==='landed'?hill.distanceAt(s.x):null,competitionDistance:reason==='landed'?competitionDistance(hill.distanceAt(s.x)):null,horizontal:s.x,chord:Math.hypot(s.x,s.y),landingSpeed:Math.hypot(s.vx,s.vy),entryAngle:Math.abs(angle-hillAngle)*180/Math.PI,provider};
}
export function atTime(run,t){const a=run.samples;if(t<=0)return a[0];if(t>=run.duration)return run.last;let lo=0,hi=a.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(a[m].t<=t)lo=m;else hi=m;}const f=(t-a[lo].t)/(a[hi].t-a[lo].t),out={t};for(const k of ['x','y','vx','vy'])out[k]=a[lo][k]+f*(a[hi][k]-a[lo][k]);return out;}
