// Fig.4 Sapporo K120: N(K)=103.391, H(K)=59.449, beta=37°,
// R1=105, R2=120, M=20, S=3.3. Landing is a straight 37° segment.
// Reconstruct the knoll as a tangent R1 circle from (0,-S) to that segment.
export function makePaperHill(){
 const k=120,kx=103.391,kz=59.449,b=37*Math.PI/180,r1=105,r2=120,S=3.3;
 const residual=a=>S+r1*(Math.cos(a)-Math.cos(b))+(kx-r1*(Math.sin(b)-Math.sin(a)))*Math.tan(b)-kz;
 let lo=-.2,hi=.3;for(let i=0;i<80;i++){const mid=(lo+hi)/2;if(residual(mid)>0)hi=mid;else lo=mid;}const a=(lo+hi)/2;
 const px=r1*(Math.sin(b)-Math.sin(a)),pz=S+r1*(Math.cos(a)-Math.cos(b));
 const lx=kx+20*Math.cos(b),lz=kz+20*Math.sin(b),ux=lx+r2*Math.sin(b),uz=lz+r2*(1-Math.cos(b));
 const z=x=>x<=0?S+Math.tan(a)*x:x<px?S+r1*(Math.cos(a)-Math.sqrt(1-(Math.sin(a)+x/r1)**2)):x<lx?kz+(x-kx)*Math.tan(b):x<ux?lz+r2*(Math.sqrt(1-(Math.sin(b)-(x-lx)/r2)**2)-Math.cos(b)):uz;
 const ground=x=>-z(x),slope=x=>{const e=.0001;return(ground(x+e)-ground(x-e))/(2*e);};
 const distanceAt=x=>{if(x>=px&&x<=lx)return Math.max(0,k+(x-kx)/Math.cos(b));let sum=0,n=Math.max(10,2*Math.ceil(Math.abs(x-kx)/.1)),dx=(x-kx)/n;for(let i=0;i<=n;i++)sum+=(i===0||i===n?1:i%2?4:2)*Math.hypot(1,slope(kx+i*dx));return Math.max(0,k+dx*sum/3);};
 return{id:'sapporo',name:'論文：大倉山ジャンプ台 K120',k,hs:null,kx,ky:-kz,P:{x:px,y:-pz},L:{x:lx,y:-lz},U:{x:ux,y:-uz},end:ux+50,ground,slope,distanceAt,paper:true};
}
