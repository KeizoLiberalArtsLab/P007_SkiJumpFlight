import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {step} from '../physics.js';
import {parseForceCsv,csvForceProvider} from '../csv-forces.js';
const root=new URL('../',import.meta.url),areas=parseForceCsv(fs.readFileSync(new URL('samples/schmoelzer-2002-table4a-areas.csv',root),'utf8'));
// Source: Table 4(a) and reference-jump conditions in §3.3.1 / Fig.4 caption.
// Reconstructed forces, NOT author-supplied force time-series or graph digitization.
const p={mass:65,wind:0},provider=csvForceProvider(areas,p,{density:1.15}),a=11*Math.PI/180;
let s={t:0,x:0,y:0,vx:26*Math.cos(a)+2.5*Math.sin(a),vy:-26*Math.sin(a)+2.5*Math.cos(a)};
const lines=['time_s,FL_N,Fd_N'];
for(let i=0;i<=4320;i++){
 if(i%10===0){const f=provider(s.t,s);lines.push([i/1000,f.lift,f.drag].map(n=>n.toFixed(8)).join(','));}
 if(i<4320)s=step(s,.001,p,provider);
}
const path=new URL('samples/schmoelzer-2002-model-a-reconstructed-forces.csv',root);
fs.writeFileSync(path,lines.join('\n')+'\n');
console.log(JSON.stringify({file:fileURLToPath(path),rows:lines.length-1,last:s,speed:Math.hypot(s.vx,s.vy),forces:provider(s.t,s)}));
