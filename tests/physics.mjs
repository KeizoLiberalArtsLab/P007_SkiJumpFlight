import assert from 'node:assert/strict';
import {simulate,makeHill,HILLS,forces,step,constantForces,atTime,TAKEOFF_ANGLE,G} from '../physics.js';
const base={hill:'normal',mass:70,speed:24,lift:350,drag:100};
// Vacuum integration agrees with the analytical solution.
let s={t:0,x:0,y:0,vx:24*Math.cos(TAKEOFF_ANGLE),vy:24*Math.sin(TAKEOFF_ANGLE)};
for(let i=0;i<200;i++)s=step(s,.01,{...base,lift:0,drag:0},constantForces(0,0));
assert(Math.abs(s.x-24*Math.cos(TAKEOFF_ANGLE)*2)<1e-10);
assert(Math.abs(s.y-(24*Math.sin(TAKEOFF_ANGLE)*2-G*2**2/2))<1e-10);
// Lift is perpendicular to velocity, drag removes kinetic energy at Fd*v.
for(const [vx,vy]of [[24,-10],[10,5],[.3,-10]]){
 const f=forces({t:0,vx,vy},base);assert(Math.abs(f.lx*vx+f.ly*vy)<1e-9);
 assert(Math.abs(f.dx*vx+f.dy*vy+base.drag*Math.hypot(vx,vy))<1e-9);
}
for(const id of Object.keys(HILLS)){
 const h=makeHill(id);assert(Math.abs(1.005*Math.hypot(h.kx,h.ky)-h.k)<1e-9);assert(Math.abs(1.005*Math.hypot(h.L.x,h.L.y)-h.hs)<1e-9);
 // Value and slope remain continuous at the joins.
 for(const p of [h.P,{x:h.kx},h.L,h.U]){const e=1e-4;assert(Math.abs(h.ground(p.x+e)-h.ground(p.x-e))<.001);assert(Math.abs(h.slope(p.x-e)-h.slope(p.x+e))<.001);}
 const run=simulate({...base,hill:id});assert(run.landed);assert(Math.abs(run.last.y-h.ground(run.last.x))<1e-8);
 const fine=simulate({...base,hill:id},{dt:.005});assert(Math.abs(run.horizontal-fine.horizontal)<.001);
 assert.equal(atTime(run,run.duration),run.last);
 const a=simulate({...base,hill:id,lift:0,drag:0,mass:40}),b=simulate({...base,hill:id,lift:0,drag:0,mass:120});assert.equal(a.horizontal,b.horizontal);
}
const varying=simulate(base,{provider:(t)=>({lift:300+10*t,drag:80})});assert(varying.landed);
const incomplete=simulate({...base,lift:1000,drag:0,mass:40});assert(!incomplete.landed);assert.equal(incomplete.reason,'stalled');
assert.throws(()=>simulate({...base,mass:0}));
console.log('physics: analytical vacuum, perpendicular forces, 3 smooth profiles, exact landing, step convergence, future time functions and incomplete-flight handling passed');
