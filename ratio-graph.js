import {t} from './i18n.js?v=26';
import {niceAxis} from './graph-axis.js?v=12';
// Evaluate the ratio after interpolating lift and drag, rather than interpolating ratios.
export function ratioSeries(data){
 const out=[];for(let i=0;i<data.points.length-1;i++){
  const a=data.points[i],b=data.points[i+1],steps=Math.max(1,Math.ceil(600*(b.t-a.t)/data.end));
  for(let j=0;j<steps;j++){const f=j/steps,lift=a.lift+(b.lift-a.lift)*f,drag=a.drag+(b.drag-a.drag)*f;out.push({t:a.t+(b.t-a.t)*f,value:drag>0?lift/drag:null});}
 }
 const last=data.points.at(-1);out.push({t:last.t,value:last.drag>0?last.lift/last.drag:null});return out;
}
export function drawRatioGraph(data,original){
 const section=document.getElementById('ratioSection');section.hidden=!data;if(!data)return;
 const el=document.getElementById('ratioGraph'),c=el.getContext('2d'),w=el.clientWidth,h=240,dpr=devicePixelRatio||1;
 if(w<1)return;el.width=Math.round(w*dpr);el.height=Math.round(h*dpr);c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,w,h);
 const values=ratioSeries(data),baseline=original?ratioSeries(original):[],dataMax=[...values,...baseline].reduce((m,p)=>Number.isFinite(p.value)?Math.max(m,p.value):m,1),axis=niceAxis(dataMax),maximum=axis.max;
 const left=56,right=w-18,top=24,bottom=202,X=t=>left+t/data.end*(right-left),Y=v=>bottom-v/maximum*(bottom-top);
 c.font='11px system-ui';c.fillStyle='#718693';c.textAlign='right';
 for(const v of axis.ticks){const y=Y(v);c.strokeStyle='#e1e9ee';c.lineWidth=1;c.beginPath();c.moveTo(left,y);c.lineTo(right,y);c.stroke();c.fillText(axis.format(v),left-8,y+4);}
 c.textAlign='center';for(let i=0;i<=4;i++){const t=data.end*i/4,x=X(t);c.strokeStyle='#e1e9ee';c.beginPath();c.moveTo(x,top);c.lineTo(x,bottom);c.stroke();c.fillText(t.toFixed(2),x,bottom+18);}
 c.textAlign='left';c.fillText(t('揚抗比（無次元）','Lift-to-drag ratio'),left,13);c.textAlign='right';c.fillText(t('時刻（s）','Time (s)'),right,h-3);
 c.strokeStyle='#bca7d0';c.setLineDash([4,4]);c.beginPath();c.moveTo(left,Y(1));c.lineTo(right,Y(1));c.stroke();c.setLineDash([]);
 function line(series,color,dash,width){c.strokeStyle=color;c.lineWidth=width;c.setLineDash(dash);c.beginPath();let connected=false;for(const p of series){if(!Number.isFinite(p.value)){connected=false;continue;}if(connected)c.lineTo(X(p.t),Y(p.value));else c.moveTo(X(p.t),Y(p.value));connected=true;}c.stroke();c.setLineDash([]);}
 if(original)line(baseline,'#bdcbd2',[3,4],1);line(values,'#8252a0',[],2.5);
 const count=values.filter(p=>!Number.isFinite(p.value)).length;
 document.getElementById('ratioNote').textContent=t('揚抗比 = FL / Fd。面積CSVでは L / D と同じ値です。紫：現在の波形、水平の破線：揚抗比1。','Lift-to-drag ratio = FL / Fd. For an area CSV this equals L / D. Purple: current waveform. Horizontal dashed line: ratio of 1.')+(original?t(' 灰色の点線：読み込み時。',' Gray dotted line: imported waveform.'):'')+(count?t(' 抗力が0の時刻は揚抗比を定義できないため、線を表示しません。',' The ratio is undefined where drag is zero; those points are not plotted.'):'');
 el.setAttribute('aria-label',t(`揚抗比の時間変化。0〜${data.end.toFixed(2)}秒。${count?'抗力0の時刻は欠測表示。':''}`,`Lift-to-drag ratio over time, 0 to ${data.end.toFixed(2)} s.${count?' Gaps indicate zero drag.':''}`));
}
