import {t} from './i18n.js?v=26';
import {niceAxis} from './graph-axis.js?v=12';
import {drawRatioGraph} from './ratio-graph.js?v=26';
// Edit a local time interval while preserving the original sampling times.
export function deform(points,key,center,delta,radius,limit){
 return points.map(p=>({...p,[key]:Math.max(0,Math.min(limit,p[key]+delta*(Math.abs(p.t-center)<radius?(1+Math.cos(Math.PI*(p.t-center)/radius))/2:0)))}));
}
export function mountForceEditor({getData,getOriginal,getComputedData,onChange}){
 const el=document.getElementById('forceGraph'),c=el.getContext('2d'),select=document.getElementById('editForce');let drag=null,scale=null,frame=0,readout=null;
 function renderReadout(){
  document.getElementById('editReadout').textContent=!readout?'':readout.restored?
   t('読み込み時の波形に戻しました。','Restored the imported waveform.'):
   t(`${readout.key==='lift'?'揚力':'抗力'}：${readout.t}秒付近を編集`,
     `Edited ${readout.key==='lift'?'lift':'drag'} near ${readout.t} s.`);
 }
 const svgColors={lift:'#188776',drag:'#3b70a1'};
 function draw(){
  renderReadout();
  const d=getData();drawRatioGraph(d??getComputedData(),d?getOriginal():null);document.getElementById('forceEditor').hidden=!d;if(!d)return;
  const w=el.clientWidth,h=280,ratio=devicePixelRatio||1;el.width=w*ratio;el.height=h*ratio;c.setTransform(ratio,0,0,ratio,0,0);c.clearRect(0,0,w,h);
  const original=getOriginal();
  const dataMax=[d,original].filter(Boolean).reduce((m,data)=>data.points.reduce((a,p)=>Math.max(a,p.lift,p.drag),m),d.kind==='area'?.1:100);
  const axis=drag?.axis??niceAxis(dataMax);
  const left=56,right=w-18,top=22,bottom=242,maximum=axis.max;
  scale={left,right,top,bottom,maximum,axis,end:d.end};const X=t=>left+t/d.end*(right-left),Y=v=>bottom-v/maximum*(bottom-top);
  c.font='11px system-ui';c.textAlign='right';
  for(const v of axis.ticks){const y=Y(v);c.strokeStyle='#e1e9ee';c.beginPath();c.moveTo(left,y);c.lineTo(right,y);c.stroke();c.fillStyle='#718693';c.fillText(axis.format(v),left-8,y+4);}
  c.textAlign='center';for(let i=0;i<=4;i++){const t=d.end*i/4,x=X(t);c.strokeStyle='#e1e9ee';c.beginPath();c.moveTo(x,top);c.lineTo(x,bottom);c.stroke();c.fillStyle='#718693';c.fillText(t.toFixed(2),x,bottom+18);}
  c.textAlign='left';c.fillText(d.kind==='area'?t('面積（m²）','Area (m²)'):t('力（N）','Force (N)'),left,13);c.textAlign='right';c.fillText(t('時刻（s）','Time (s)'),right,278);
  for(const key of ['lift','drag']){
   if(original){c.strokeStyle='#bdcbd2';c.lineWidth=1;c.setLineDash([3,4]);c.beginPath();original.points.forEach((p,i)=>i?c.lineTo(X(p.t),Y(p[key])):c.moveTo(X(p.t),Y(p[key])));c.stroke();c.setLineDash([]);}
   c.strokeStyle=svgColors[key];c.lineWidth=key===select.value?3:1.5;c.beginPath();d.points.forEach((p,i)=>i?c.lineTo(X(p.t),Y(p[key])):c.moveTo(X(p.t),Y(p[key])));c.stroke();
  }
  const key=select.value;c.fillStyle='#fff';c.strokeStyle=svgColors[key];c.lineWidth=2;
  for(let j=0;j<Math.min(13,d.points.length);j++){const p=d.points[Math.round(j*(d.points.length-1)/(Math.min(13,d.points.length)-1))];c.beginPath();c.arc(X(p.t),Y(p[key]),4,0,Math.PI*2);c.fill();c.stroke();}
 }
 function position(e){const b=el.getBoundingClientRect();return{x:e.clientX-b.left,y:e.clientY-b.top};}
 el.addEventListener('pointerdown',e=>{if(e.button!==0)return;const d=getData();if(!d||!scale)return;const q=position(e),s=scale;if(q.x<s.left||q.x>s.right||q.y<s.top||q.y>s.bottom)return;
  const t=(q.x-s.left)/(s.right-s.left)*d.end;let idx=0;for(let i=1;i<d.points.length;i++)if(Math.abs(d.points[i].t-t)<Math.abs(d.points[idx].t-t))idx=i;
  drag={id:e.pointerId,points:d.points.map(p=>({...p})),t:d.points[idx].t,y:q.y,key:select.value,maximum:s.maximum,axis:s.axis};el.setPointerCapture(e.pointerId);e.preventDefault();
 });
 el.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const q=position(e),delta=(drag.y-q.y)*scale.maximum/(scale.bottom-scale.top),d=getData();d.points=deform(drag.points,drag.key,drag.t,delta,Math.max(d.end/8,.001),d.kind==='area'?20:10000);
  readout={key:drag.key,t:drag.t.toFixed(2)};
  draw();if(!frame)frame=requestAnimationFrame(()=>{frame=0;onChange();});
 });
 function finish(e){if(drag&&e.pointerId===drag.id){drag=null;if(frame){cancelAnimationFrame(frame);frame=0;}onChange();draw();}}
 el.addEventListener('pointerup',finish);el.addEventListener('pointercancel',finish);el.addEventListener('lostpointercapture',finish);
 select.addEventListener('change',draw);new ResizeObserver(draw).observe(el);new ResizeObserver(draw).observe(document.getElementById('ratioGraph'));
 document.getElementById('restoreForces').onclick=()=>{const d=getData(),o=getOriginal();if(!d||!o)return;d.points=o.points.map(p=>({...p}));readout={restored:true};onChange();draw();};
 document.getElementById('saveForces').onclick=()=>{const d=getData();if(!d)return;const rows=[d.kind==='area'?'time_s,L_m2,D_m2':'time_s,FL_N,Fd_N',...d.points.map(p=>[p.t,p.lift,p.drag].join(','))];const url=URL.createObjectURL(new Blob(['\ufeff'+rows.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='edited-aerodynamic-forces.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
 return{draw,clearReadout(){readout=null;renderReadout();}};
}
