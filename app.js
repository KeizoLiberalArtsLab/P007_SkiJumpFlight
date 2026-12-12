import {initLanguage,setLanguage,t,translateError} from './i18n.js?v=26';
import {drawSpeedGraph} from './speed-graph.js?v=26';
import {mountForceEditor} from './force-editor.js?v=26';
import {simulate,atTime,forces,HILLS} from './physics.js?v=24';
import {parseForceCsv,csvForceProvider} from './csv-forces.js?v=6';
const $=id=>document.getElementById(id),canvas=$('plot'),ctx=canvas.getContext('2d');
let run=null,current=0,playing=false,lastFrame=0;
let csvData=null,csvOriginal=null,csvName='',importVersion=0;
let inputError=null,csvError=null,playLabel='start';
const hillName=hill=>t(hill.name,({
 normal:'Courchevel Normal Hill',large:'Courchevel Large Hill',flying:'Planica Letalnica',sapporo:'Research Hill K120'
})[hill.id]);
function setPlayLabel(value=playLabel){
 playLabel=value;
 $('play').textContent=value==='pause'?t('一時停止','Pause'):value==='replay'?t('もう一度再生','Replay flight'):t('飛行を再生','Play flight');
}
function renderCsvStatus(){
 const name=Array.isArray(csvName)?t(...csvName):csvName;
 const count=csvData?.points.length,end=csvData?.end.toFixed(2);
 $('csvInfo').textContent=csvData?t(
  `${name} ／ ${count}行 ／ 0〜${end}秒 ／ ${csvData.kind==='area'?'面積[m²]':'力[N]'}`,
  `${name} / ${count} rows / 0–${end} s / ${csvData.kind==='area'?'Area [m²]':'Force [N]'}`
 ):t('CSVを選択してください。','Select a CSV file.');
 $('csvError').textContent=csvError?translateError(csvError.message)+(csvError.retained?t(' 前に読み込んだCSVを引き続き使用しています。',' The previously loaded CSV is still in use.'):''):'';
}
function renderInputError(){ $('error').textContent=inputError?translateError(inputError):''; }

const forceEditor=mountForceEditor({getData:()=>$('forceMode').value==='csv'?csvData:null,getOriginal:()=>csvOriginal,getComputedData:()=>run?{end:run.duration,points:run.samples.map(s=>({t:s.t,...forces(s,run.params,run.provider)}))}:null,onChange:update});
const defaults={hill:'large',mass:65,speed:90,lift:350,drag:250,rampAngle:11.5,jumpSpeed:2.5};
const n=(v,d=1)=>Number.isFinite(v)?v.toFixed(d):'—';
function inputs(){if(!$('speed').validity.valid)throw Error('助走速度は36.0〜144.0 km/h、0.1 km/h刻みで入力してください。');const p={hill:document.querySelector('[name=hill]:checked').value,...Object.fromEntries(['mass','speed','lift','drag'].map(k=>[k,$(k).valueAsNumber]))};p.rampAngle=HILLS[p.hill]?.alpha??11;p.jumpSpeed=2.5;p.wind=0;p.speed/=3.6;p.forceMode=$('forceMode').value==='csv'?(csvData?.kind==='area'?'csv-area':'csv-force'):'reference';if(p.forceMode!=='reference'){p.lift=defaults.lift;p.drag=defaults.drag;}return p;}
function syncForceUi(){
 $('paperCitation').hidden=document.querySelector('[name=hill]:checked').value!=='sapporo';
 const csv=$('forceMode').value==='csv';$('baseForces').hidden=csv;$('csvForces').hidden=!csv;
 for(const k of ['lift','drag','liftRange','dragRange'])$(k).disabled=csv;
 $('forceModelNote').textContent=!csv?t('FL・Fdは対気速度25 m/sでの基準値です。実際の力は対気速度の2乗で変化します。助走速度に、踏切台に垂直な蹴り上げ速度を加えます。','FL and Fd are reference values at 25 m/s airspeed. The forces scale with the square of airspeed. Initial velocity combines the inrun velocity and push-off perpendicular to the ramp.'):csvData?.kind==='area'?t('面積CSVのL・Dから、空気密度1.15 kg/m³と現在の対気速度で揚力・抗力を計算します。','Lift and drag are calculated from the area CSV’s L and D, the current airspeed, and an air density of 1.15 kg/m³.'):t('力CSVのFL・Fd[N]を時刻の関数としてそのまま使用します。速度2乗の補正は重ねません。','The CSV’s FL and Fd values (N) are used as time-varying forces, without further speed-squared adjustment.');
}
function applyCsv(text,name){
 const parsed=parseForceCsv(text);csvData=parsed;csvOriginal=structuredClone(parsed);forceEditor.clearReadout();csvName=name;$('forceMode').value='csv';csvError=null;renderCsvStatus();
 update();
}
$('forceMode').addEventListener('change',update);$('csvEndMode').addEventListener('change',update);
$('forceCsv').addEventListener('change',async()=>{const file=$('forceCsv').files[0],version=++importVersion;if(!file)return;try{if(file.size>5_000_000)throw Error('CSVは5 MB以下にしてください。');const text=await file.text();if(version!==importVersion)return;applyCsv(text,file.name);}catch(e){if(version===importVersion){csvError={message:e.message,retained:!!csvData};renderCsvStatus();}}});
$('loadPaperSample').addEventListener('click',async()=>{const version=++importVersion;try{$('loadPaperSample').disabled=true;const r=await fetch('samples/schmoelzer-2002-model-a-reconstructed-forces.csv');if(!r.ok)throw Error('サンプルを取得できませんでした。');const text=await r.text();if(version!==importVersion)return;applyCsv(text,['論文Table 4(a)から再計算したFL・Fd','FL and Fd recalculated from Table 4(a)']);$('forceCsv').value='';}catch(e){if(version===importVersion){csvError={message:e.message,retained:!!csvData};renderCsvStatus();}}finally{$('loadPaperSample').disabled=false;}});
async function applyPaperPreset(){
 const version=++importVersion;
 try{const r=await fetch('samples/schmoelzer-2002-table4a-areas.csv');if(!r.ok)throw Error('論文データを取得できませんでした。');const text=await r.text();parseForceCsv(text);if(version!==importVersion)return;
 for(const [k,v]of Object.entries({mass:65,speed:93.6}))$(k).value=v;
 document.querySelector('[name=hill][value=sapporo]').checked=true;$('csvEndMode').value='hold';applyCsv(text,['論文Table 4(a)：L・D面積データ','L and D area data from Table 4(a)']);$('forceCsv').value='';
 }catch(e){if(version===importVersion){inputError=e.message;renderInputError();}}
}
function renderRunText(){
 if(!run){
  $('hillTitle').textContent='';$('profileNote').textContent='';$('hsLegend').textContent=t('HS点','HS point');
  $('profilePdf').hidden=true;$('message').textContent='';$('status').textContent=t('入力を確認','Check inputs');
  return;
 }
 $('profileNote').textContent=run.hill.paper?t(
  '論文データK120：B. Schmölzer・W. Müller（2002）Fig.4の寸法に基づく復元形状。斜面接続点は補間上の点で、公認HS点ではありません。',
  'Research Hill K120: reconstructed from dimensions in Fig. 4 of B. Schmölzer and W. Müller (2002). The interpolated slope transition is not a certified HS point.'
 ):t(
  `${hillName(run.hill)}：${run.hill.year}年FIS公認証の寸法に基づく復元形状。ノール・アウトランは補間しています。`,
  `${hillName(run.hill)}: reconstructed from the ${run.hill.year} FIS certificate. The knoll and outrun are interpolated.`
 );
 $('hsLegend').textContent=run.hill.paper?t('斜面接続点（補間・HSではありません）','Slope transition (interpolated; not HS)'):t('HS点','HS point');
 $('hillTitle').textContent=run.hill.paper?t('論文データ K120 · 原著パラメータから復元','Research Hill K120 · reconstructed from the paper'):`${hillName(run.hill)} · K${run.hill.k} / HS${run.hill.hs}`;
 let message=run.reason==='csvEnd'?t(
  `CSV最終時刻（${n(run.csvEnd,2)}秒）で計算を終了しました。着地には達していません。`,
  `The calculation stopped at the final CSV timestamp (${n(run.csvEnd,2)} s), before landing.`
 ):run.reason==='time'?t('30秒以内に着地しませんでした。表示は30秒までの軌跡です。','No landing within 30 s. The trajectory is shown up to 30 s.'):
 run.reason==='stalled'?t('前進が止まるため計算を終了しました。この前進飛行モデルでは、この先を扱いません。','The calculation stopped when forward motion ceased. This model does not continue beyond that point.'):
 run.last.x>run.hill.U.x?t('この設定では、斜面の先の平坦なアウトランに到達します。','With these settings, the jumper reaches the flat outrun beyond the slope.'):'';
 if(run.csvEndMode==='hold'&&run.duration>run.csvEnd+1e-8)message+=t(
  ` CSV最終時刻（${n(run.csvEnd,2)}秒）以降は最後の値を維持しています。`,
  ` The final values are held after the last CSV timestamp (${n(run.csvEnd,2)} s).`
 );
 $('message').textContent=message.trim();
}
function update(){
 playing=false;setPlayLabel('start');current=0;syncForceUi();
 try{
  const p=inputs();
  if(p.forceMode!=='reference'&&!csvData)throw Error('時刻・揚力・抗力のCSVを選択するか、論文サンプルを読み込んでください。');
  const csv=p.forceMode!=='reference',options=csv?{provider:csvForceProvider(csvData,p),maxTime:$('csvEndMode').value==='stop'?Math.min(30,csvData.end):30}:{};
  run=simulate(p,options);run.csvEnd=csv?csvData.end:null;run.csvEndMode=csv?$('csvEndMode').value:null;
  if(csv&&run.reason==='time'&&$('csvEndMode').value==='stop'&&csvData.end<=30)run.reason='csvEnd';
  for(const k of ['mass','speed','lift','drag'])$(k+'Range').value=k==='speed'?p.speed*3.6:p[k];
  inputError=null;renderInputError();
  $('profilePdf').hidden=!!run.hill.paper;if(!run.hill.paper)$('profilePdf').href=run.hill.certificate;
  $('timeRange').max=run.duration;$('timeRange').value=0;
  $('distance').textContent=$('plotDistance').textContent=run.landed?n(run.competitionDistance):'—';
  renderRunText();
  $('status').className=run.landed?'badge':'badge incomplete';
  $('play').disabled=$('restart').disabled=$('csv').disabled=$('timeRange').disabled=false;
 }catch(e){
  run=null;inputError=e.message;renderInputError();renderRunText();
  $('distance').textContent=$('plotDistance').textContent='—';$('time').textContent='—';
  $('play').disabled=$('restart').disabled=$('csv').disabled=$('timeRange').disabled=true;
 }
 render();forceEditor.draw();
}
for(const k of ['mass','speed','lift','drag']){
 $(k).addEventListener('input',update);$(k+'Range').addEventListener('input',()=>{$(k).value=$(k+'Range').value;update();});
}
document.querySelectorAll('[name=hill]').forEach(e=>e.addEventListener('change',()=>{if(e.value==='sapporo'){applyPaperPreset();return;}++importVersion;$('mass').value=65;$('speed').value=({normal:80,large:90,flying:100,sapporo:93.6})[e.value];update();}));
$('reset').onclick=()=>{++importVersion;$('forceMode').value='reference';csvError=null;renderCsvStatus();document.querySelector('[name=hill][value=large]').checked=true;for(const k of ['mass','speed','lift','drag'])$(k).value=defaults[k];update();};
$('play').onclick=()=>{if(!run)return;if(current>=run.duration)current=0;playing=!playing;setPlayLabel(playing?'pause':'start');lastFrame=performance.now();render();};
$('restart').onclick=()=>{playing=false;current=0;setPlayLabel('start');render();};
$('timeRange').addEventListener('input',()=>{playing=false;current=$('timeRange').valueAsNumber;if(run&&current>=run.duration-1e-8)current=run.duration;setPlayLabel('start');render();});
$('showForces').onchange=render;
document.addEventListener('visibilitychange',()=>{if(document.hidden){playing=false;setPlayLabel('start');}});
function niceStep(span){const raw=span/6,pow=10**Math.floor(Math.log10(raw)),f=raw/pow;return(f<=1?1:f<=2?2:f<=5?5:10)*pow;}
function path(points,X,Y){ctx.beginPath();for(let i=0;i<points.length;i++){const s=points[i];if(i)ctx.lineTo(X(s.x),Y(s.y));else ctx.moveTo(X(s.x),Y(s.y));}ctx.stroke();}
function label(text,x,y,color='#708896',align='left'){ctx.fillStyle=color;ctx.textAlign=align;ctx.fillText(text,x,y);}
function arrow(x,y,fx,fy,color,name){
 const length=Math.hypot(fx,fy)*.075;if(length<1)return;
 const angle=Math.atan2(-fy,fx),tx=x+length*Math.cos(angle),ty=y+length*Math.sin(angle),head=Math.min(7,length*.45);
 ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(tx-head*.7*Math.cos(angle),ty-head*.7*Math.sin(angle));ctx.stroke();
 ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(tx-head*Math.cos(angle-.45),ty-head*Math.sin(angle-.45));ctx.lineTo(tx-head*Math.cos(angle+.45),ty-head*Math.sin(angle+.45));ctx.closePath();ctx.fill();
 ctx.font='600 11px system-ui';ctx.textAlign=fx<0?'right':'left';ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.strokeText(name,tx+(fx<0?-5:5),ty-3);ctx.fillText(name,tx+(fx<0?-5:5),ty-3);
}
function render(){
 drawSpeedGraph(run,current);
 const box=canvas.getBoundingClientRect(),w=box.width,dpr=window.devicePixelRatio||1;
 let h=box.height,view=null;
 if(run){
  const hill=run.hill,points=run.samples,xMin=-16,xMax=Math.max(hill.end,...points.map(s=>s.x))+10;
  const lowest=Math.min(hill.ground(xMax),...points.map(s=>s.y)),highest=Math.max(0,...points.map(s=>s.y));
  const sy=niceStep(Math.max(20,highest-lowest+10));
  const yMin=Math.floor((lowest-2)/sy)*sy,yMax=Math.ceil((highest+5)/sy)*sy;
  const left=w<500?48:58,right=20,top=30,bottom=43;
  // Keep equal metre scales, but shrink the canvas to the actual vertical range.
  const scale=Math.min((w-left-right)/(xMax-xMin),((w<500?340:410)-top-bottom)/(yMax-yMin));
  h=Math.ceil(top+bottom+scale*(yMax-yMin));
  if(canvas.style.height!==h+'px')canvas.style.height=h+'px';
  view={hill,points,xMin,xMax,yMin,yMax,left,right,top,bottom,scale,sy};
 }
 if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);}
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h);ctx.fillStyle='#fcfdfe';ctx.fillRect(0,0,w,h);
 if(!run){ctx.font='14px system-ui';label(t('条件を入力すると軌跡を表示します。','Enter flight conditions to see the trajectory.'),w/2,h/2,'#8b9fa9','center');return;}
 const {hill,points,xMin,xMax,yMin,yMax,left,right,top,bottom,scale,sy}=view;
 const px=left,py=top;
 const X=x=>px+(x-xMin)*scale,Y=y=>py+(yMax-y)*scale;
 ctx.save();ctx.beginPath();ctx.rect(left,top,w-left-right,h-top-bottom);ctx.clip();
 ctx.font='11px system-ui';ctx.lineWidth=1;ctx.strokeStyle='#e6edf1';
 const sx=niceStep(xMax-xMin);
 for(let x=0;x<=xMax;x+=sx){ctx.beginPath();ctx.moveTo(X(x),top);ctx.lineTo(X(x),h-bottom);ctx.stroke();}
 for(let y=Math.ceil(yMin/sy)*sy;y<=yMax;y+=sy){ctx.beginPath();ctx.moveTo(left,Y(y));ctx.lineTo(w-right,Y(y));ctx.stroke();}
 // Restore the ground shading, clipped at the compact vertical axis limit.
 ctx.beginPath();ctx.moveTo(X(0),Y(hill.ground(0)));for(let x=0;x<=xMax;x+=.5)ctx.lineTo(X(x),Y(hill.ground(x)));ctx.lineTo(X(xMax),h-bottom);ctx.lineTo(X(0),h-bottom);ctx.closePath();ctx.fillStyle='#eaf0ed';ctx.fill();
 ctx.beginPath();for(let x=0;x<=xMax;x+=.5){if(x===0)ctx.moveTo(X(x),Y(hill.ground(x)));else ctx.lineTo(X(x),Y(hill.ground(x)));}ctx.strokeStyle='#7a9189';ctx.lineWidth=2.5;ctx.setLineDash([]);ctx.stroke();
 ctx.beginPath();ctx.moveTo(X(-12),Y(12*Math.tan(run.params.rampAngle*Math.PI/180)));ctx.lineTo(X(0),Y(0));ctx.strokeStyle='#657e88';ctx.lineWidth=3;ctx.stroke();
 ctx.strokeStyle='#a4d3ca';ctx.lineWidth=2;path(run.samples,X,Y);
 const now=atTime(run,current),past=run.samples.filter(p=>p.t<=current);past.push(now);ctx.strokeStyle='#168e7c';ctx.lineWidth=2.6;path(past,X,Y);
 for(const [p,text,color]of [[{x:hill.kx,y:hill.ky},'K','#b98536'],[hill.L,hill.paper?t('接続点（補間）','Slope transition'):'HS','#657cad']]){ctx.beginPath();ctx.arc(X(p.x),Y(p.y),3,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();ctx.font='600 11px system-ui';label(text,X(p.x),Y(p.y)+17,color,'center');}
 if(run.landed){ctx.beginPath();ctx.arc(X(run.last.x),Y(run.last.y),4,0,Math.PI*2);ctx.strokeStyle='#178672';ctx.lineWidth=1.5;ctx.stroke();}
 const bx=X(now.x),by=Y(now.y);
 if($('showForces').checked){const f=forces(now,run.params,run.provider);arrow(bx,by,f.gx,f.gy,'#bc6255','mg');arrow(bx,by,f.dx,f.dy,'#3b70a1','Fd');arrow(bx,by,f.lx,f.ly,'#188776','FL');}
 // Align the ski centerline (local y=4) with the force-vector origin.
 // Physics, trajectory and force origins remain at the original point mass.
 ctx.save();ctx.translate(bx,by);ctx.rotate(Math.atan2(-now.vy,now.vx));ctx.translate(0,-4);ctx.strokeStyle='#284c5c';ctx.lineWidth=2;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-12,4);ctx.lineTo(13,4);ctx.moveTo(-4,2);ctx.lineTo(1,-4);ctx.lineTo(8,-6);ctx.moveTo(1,-4);ctx.lineTo(-5,-7);ctx.stroke();ctx.beginPath();ctx.arc(9,-7,2.7,0,Math.PI*2);ctx.fillStyle='#284c5c';ctx.fill();ctx.restore();ctx.restore();
 ctx.font='11px system-ui';for(let x=0;x<=xMax;x+=sx)label(n(x,0),X(x),h-bottom+18,'#8197a3','center');
 for(let y=Math.ceil(yMin/sy)*sy;y<=yMax;y+=sy)label(n(y,0),left-8,Y(y)+4,'#8197a3','right');
 ctx.font='11px system-ui';label(t('踏切点からの高さ (m)','Height from takeoff (m)'),left,15,'#8197a3');label(t('水平距離 x (m)','Horizontal distance x (m)'),w-right,h-7,'#8197a3','right');
 $('time').textContent=`${n(current,2)} s`;$('timeRange').value=current;
 $('status').textContent=playing?t('再生中','Playing'):current>=run.duration?(run.landed?t('着地','Landed'):run.reason==='stalled'?t('前進停止','Forward motion stopped'):run.reason==='csvEnd'?t('CSV終端','End of CSV'):t('30秒で終了','Stopped at 30 s')):t('計算済み','Ready');
 canvas.setAttribute('aria-label',t(
  `${hillName(hill)}の飛行軌跡。縦軸${yMin}〜${yMax}m。${run.landed?`飛距離${n(run.competitionDistance)}m。`:'この条件では着地結果はありません。'}現在${n(current,2)}秒。`,
  `Flight path at ${hillName(hill)}. Height axis: ${yMin} to ${yMax} m. ${run.landed?`Jump distance: ${n(run.competitionDistance)} m.`:'No landing under these conditions.'} Current time: ${n(current,2)} s.`
 ));
}
$('csv').onclick=()=>{
 if(!run)return;const lines=['time_s,x_m,y_m,vx_m_s,vy_m_s,speed_m_s,lift_N,drag_N,weight_N,air_speed_m_s,chord_m,hill_distance_m,competition_distance_m,flight_time_s,landing_speed_m_s,entry_angle_deg,reference_lift_N,reference_drag_N,landing_horizontal_distance_m,landing_chord_distance_m,ramp_angle_deg,jump_speed_m_s,air_density_kg_m3,force_mode,csv_end_mode,status'];
 for(const s of run.samples){const f=forces(s,run.params,run.provider);const vals=[s.t,s.x,s.y,s.vx,s.vy,Math.hypot(s.vx,s.vy),f.lift,f.drag,run.params.mass*9.81,f.airSpeed,Math.hypot(s.x,s.y),run.landed?run.distance:null,run.competitionDistance,run.landed?run.duration:null,run.landed?run.landingSpeed:null,run.landed?run.entryAngle:null,run.params.forceMode==='reference'?run.params.lift:null,run.params.forceMode==='reference'?run.params.drag:null,run.landed?run.horizontal:null,run.landed?run.chord:null,run.params.rampAngle,run.params.jumpSpeed,run.params.forceMode==='csv-area'?1.15:null];lines.push(vals.map(v=>v===null?'':v.toFixed(8)).join(',')+','+run.params.forceMode+','+(run.csvEndMode??'')+','+(s===run.last?run.reason:'flight'));}
 const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=`ski-jump-${run.params.hill}-${run.params.mass}kg-${run.params.speed}ms.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
};
new ResizeObserver(render).observe(canvas);
new ResizeObserver(()=>drawSpeedGraph(run,current)).observe($('speedGraph'));
$('speedSection').addEventListener('toggle',()=>drawSpeedGraph(run,current));
function frame(now){if(playing&&run){current=Math.min(run.duration,current+Math.max(0,now-lastFrame)/1000*Number($('rate').value));if(current>=run.duration){playing=false;setPlayLabel('replay');}render();}lastFrame=now;requestAnimationFrame(frame);}
initLanguage();
$('language').addEventListener('change',()=>{
 setLanguage($('language').value);
 // Translate the existing view; never rerun the simulation or reset playback.
 syncForceUi();setPlayLabel();renderInputError();renderCsvStatus();renderRunText();render();forceEditor.draw();
});
update();requestAnimationFrame(frame);
