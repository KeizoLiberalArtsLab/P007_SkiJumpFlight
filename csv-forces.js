// No file is uploaded: CSV parsing and interpolation run only in this browser.
function records(text){
 const rows=[];let row=[],cell='',quoted=false,closed=false;
 text=String(text).replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
 const first=text.split('\n').find(s=>s.trim()&&!s.trimStart().startsWith('#'))??'';
 const delimiter=first.includes(',')?',':first.includes(';')?';':'\t';
 for(let i=0;i<=text.length;i++){
  const ch=i===text.length?'\n':text[i];
  if(quoted){if(ch==='"'){if(text[i+1]==='"'){cell+='"';i++;}else{quoted=false;closed=true;}}else cell+=ch;continue;}
  if(ch==='"'&&!cell.trim()&&!closed){quoted=true;cell='';continue;}
  if(ch===delimiter||ch==='\n'){
   row.push(cell.trim());cell='';closed=false;
   if(ch==='\n'){if(row.some(Boolean)&&!row[0].startsWith('#'))rows.push(row);row=[];}
  }else{if(closed&&ch.trim())throw Error('CSVの引用符の後に余分な文字があります。');cell+=ch;}
 }
 if(quoted)throw Error('CSVの引用符が閉じられていません。');
 return rows;
}
const normalized=s=>s.trim().toLowerCase().replace(/[\s_\[\]（）()²]/g,'');
const aliases={time:['times','time','ts','t','時刻s','時刻','時間s','時間'],lift:['fln','liftn','揚力n','揚力','fl'],drag:['fdn','dragn','抗力n','抗力','fd'],areaLift:['lm2','liftaream2','揚力面積m2'],areaDrag:['dm2','dragaream2','抗力面積m2']};
export function parseForceCsv(text){
 if(String(text).length>5_000_000)throw Error('CSVは5 MB以下にしてください。');
 const data=records(text);if(data.length<3)throw Error('ヘッダーと2行以上の時系列データが必要です。');
 if(data.length>100_001)throw Error('CSVは10万行以下にしてください。');
 const headers=data[0].map(normalized),indices={};
 for(const [key,names]of Object.entries(aliases)){const hits=headers.flatMap((h,i)=>names.includes(h)?[i]:[]);if(hits.length>1)throw Error(`${key}に対応する列が複数あります。列名を確認してください。`);indices[key]=hits[0]??-1;}
 const hasForce=indices.lift>=0||indices.drag>=0,hasArea=indices.areaLift>=0||indices.areaDrag>=0;
 if(hasForce&&hasArea)throw Error('FL_N・Fd_NとL_m2・D_m2は、どちらか一組だけ指定してください。');
 const kind=hasArea?'area':'force',li=kind==='area'?indices.areaLift:indices.lift,di=kind==='area'?indices.areaDrag:indices.drag;
 if(indices.time<0||li<0||di<0)throw Error('列名は time_s,FL_N,Fd_N（力）または time_s,L_m2,D_m2（面積）にしてください。');
 let previous=-1;
 const points=data.slice(1).map((row,index)=>{
  if(row.length!==headers.length)throw Error(`${index+2}行目：列数がヘッダーと一致しません。`);
  const values=[indices.time,li,di].map(i=>row[i]);
  if(values.some(v=>v===''))throw Error(`${index+2}行目：時刻・揚力・抗力の空欄があります。`);
  const [t,lift,drag]=values.map(Number);
  if(![t,lift,drag].every(Number.isFinite))throw Error(`${index+2}行目：有限の数値を入力してください。`);
  if(t<0||lift<0||drag<0)throw Error(`${index+2}行目：時刻・揚力・抗力は0以上にしてください。`);
  if(t<=previous)throw Error(`${index+2}行目：時刻は重複なく昇順にしてください。`);
  if(index===0&&t!==0)throw Error('最初の時刻は0秒にしてください。');
  if(t>3600||lift>(kind==='area'?20:10000)||drag>(kind==='area'?20:10000))throw Error(`${index+2}行目：単位と値を確認してください（時刻3600秒以下、力10000 N以下、面積20 m²以下）。`);
  previous=t;return{t,lift,drag};
 });
 return{kind,points,end:points.at(-1).t};
}
export function interpolateForces(data,time){
 const points=data.points;if(time<=0)return{lift:points[0].lift,drag:points[0].drag};
 if(time>=data.end){const p=points.at(-1);return{lift:p.lift,drag:p.drag};}
 let lo=0,hi=points.length-1;while(hi-lo>1){const mid=(lo+hi)>>1;if(points[mid].t<=time)lo=mid;else hi=mid;}
 const a=points[lo],b=points[hi],f=(time-a.t)/(b.t-a.t);
 return{lift:a.lift+(b.lift-a.lift)*f,drag:a.drag+(b.drag-a.drag)*f};
}
export function csvForceProvider(data,p,{density=1.15}={}){
 return(time,state)=>{const f=interpolateForces(data,time);if(data.kind==='force')return f;
 const v2=(state.vx+(p.wind??0))**2+state.vy**2,q=.5*density*v2;return{lift:q*f.lift,drag:q*f.drag};};
}
