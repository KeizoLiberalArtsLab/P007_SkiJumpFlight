import {t} from './i18n.js?v=26';
import {niceAxis} from './graph-axis.js?v=12';
import {atTime} from './physics.js?v=18';
export function drawSpeedGraph(run,time=0){
 const section=document.getElementById('speedSection');section.hidden=!run;if(!run||!section.open)return;
 const el=document.getElementById('speedGraph'),c=el.getContext('2d'),w=el.clientWidth,h=250,dpr=devicePixelRatio||1;if(w<1)return;
 const points=run.samples.map(s=>({t:s.t,v:Math.hypot(s.vx,s.vy)*3.6}));
 const low=points.reduce((m,p)=>Math.min(m,p.v),Infinity),high=points.reduce((m,p)=>Math.max(m,p.v),0),step=niceAxis(Math.max(10,high-low)).step;
 const ymin=Math.max(0,Math.floor((low-step*.15)/step)*step),ymax=Math.ceil((high+step*.15)/step)*step,decimals=step<1?Math.ceil(-Math.log10(step)):0;
 const left=56,right=w-18,top=26,bottom=211,X=t=>left+t/run.duration*(right-left),Y=v=>bottom-(v-ymin)/(ymax-ymin)*(bottom-top);
 const width=Math.round(w*dpr),height=Math.round(h*dpr);if(el.width!==width||el.height!==height){el.width=width;el.height=height;}c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);c.font='11px system-ui';c.fillStyle='#718693';c.lineWidth=1;c.textAlign='right';
 for(let v=ymin;v<=ymax+step*1e-8;v+=step){const y=Y(v);c.strokeStyle='#e1e9ee';c.beginPath();c.moveTo(left,y);c.lineTo(right,y);c.stroke();c.fillText(v.toFixed(decimals),left-8,y+4);}
 const dt=niceAxis(run.duration).step;c.textAlign='center';for(let t=0;t<=run.duration+1e-8;t+=dt){const x=X(t);c.strokeStyle='#e1e9ee';c.beginPath();c.moveTo(x,top);c.lineTo(x,bottom);c.stroke();c.fillText(t.toFixed(dt<1?Math.ceil(-Math.log10(dt)):0),x,bottom+18);}
 c.textAlign='left';c.fillText(t('速さ（km/h）','Speed (km/h)'),left,13);c.textAlign='right';c.fillText(t('時間（s）','Time (s)'),right,h-3);
 c.strokeStyle='#188776';c.lineWidth=2.5;c.beginPath();points.forEach((p,i)=>i?c.lineTo(X(p.t),Y(p.v)):c.moveTo(X(p.t),Y(p.v)));c.stroke();
 const state=atTime(run,time),speed=Math.hypot(state.vx,state.vy)*3.6,x=X(state.t),y=Y(speed);c.strokeStyle='#91aaa3';c.lineWidth=1;c.setLineDash([3,4]);c.beginPath();c.moveTo(x,top);c.lineTo(x,bottom);c.stroke();c.setLineDash([]);c.fillStyle='#188776';c.beginPath();c.arc(x,y,4,0,Math.PI*2);c.fill();
 document.getElementById('speedReadout').textContent=t(`${state.t.toFixed(2)} s：${speed.toFixed(1)} km/h`,`${state.t.toFixed(2)} s: ${speed.toFixed(1)} km/h`);
 el.setAttribute('aria-label',t(`飛行中の速さ。横軸は時間0〜${run.duration.toFixed(2)}秒、縦軸は速さ${ymin}〜${ymax}km/h。初速${points[0].v.toFixed(1)}、最低${low.toFixed(1)}、終了時${points.at(-1).v.toFixed(1)}km/h。`,`Flight speed over time, 0 to ${run.duration.toFixed(2)} s. Speed axis: ${ymin} to ${ymax} km/h. Initial: ${points[0].v.toFixed(1)}, minimum: ${low.toFixed(1)}, final: ${points.at(-1).v.toFixed(1)} km/h.`));
}
