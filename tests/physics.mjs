import assert from 'node:assert/strict';
import {simulate,makeHill,HILLS,forces,step,constantForces,atTime,TAKEOFF_ANGLE,G,aerodynamicForces,competitionDistance} from '../physics.js';
const base={hill:'normal',mass:70,speed:24,lift:350,drag:100};
// Vacuum integration agrees with the analytical solution.
let s={t:0,x:0,y:0,vx:24*Math.cos(TAKEOFF_ANGLE),vy:24*Math.sin(TAKEOFF_ANGLE)};
for(let i=0;i<200;i++)s=step(s,.01,{...base,lift:0,drag:0},constantForces(0,0));
assert(Math.abs(s.x-24*Math.cos(TAKEOFF_ANGLE)*2)<1e-10);
assert(Math.abs(s.y-(24*Math.sin(TAKEOFF_ANGLE)*2-G*2**2/2))<1e-10);
// Lift is perpendicular to velocity, drag removes kinetic energy at Fd*v.
for(const [vx,vy]of [[24,-10],[10,5],[.3,-10]]){
 const f=forces({t:0,vx,vy},base);assert(Math.abs(f.lx*vx+f.ly*vy)<1e-9);
 assert(Math.abs(f.dx*vx+f.dy*vy+f.drag*Math.hypot(vx,vy))<1e-9);
}
for(const id of Object.keys(HILLS)){
 const h=makeHill(id);assert(Math.abs(h.distanceAt(h.kx)-h.k)<1e-6);assert(Math.abs(h.distanceAt(h.L.x)-h.hs)<1e-6);assert(h.distanceAt(h.kx+5)>h.k);assert(h.distanceAt(h.kx-5)<h.k);
 // Value and slope remain continuous at the joins.
 for(const p of [h.P,{x:h.kx},h.L,h.U]){const e=1e-4;assert(Math.abs(h.ground(p.x+e)-h.ground(p.x-e))<.001);assert(Math.abs(h.slope(p.x-e)-h.slope(p.x+e))<.001);}
 const run=simulate({...base,hill:id});assert(run.landed);assert(Math.abs(run.last.y-h.ground(run.last.x))<1e-8);
 const fine=simulate({...base,hill:id},{dt:.005});assert(Math.abs(run.horizontal-fine.horizontal)<.001);
 assert.equal(atTime(run,run.duration),run.last);
 const a=simulate({...base,hill:id,lift:0,drag:0,mass:40}),b=simulate({...base,hill:id,lift:0,drag:0,mass:120});assert.equal(a.horizontal,b.horizontal);
}
const varying=simulate(base,{provider:(t)=>({lift:300+10*t,drag:80})});assert(varying.landed);
const incomplete=simulate({...base,lift:1000,drag:0,mass:40});assert(!incomplete.landed);assert(['stalled','time'].includes(incomplete.reason));
assert.throws(()=>simulate({...base,mass:0}));
console.log('physics: analytical vacuum, perpendicular forces, 3 smooth profiles, exact landing, step convergence, future time functions and incomplete-flight handling passed');

// Horizontal wind uses relative air velocity, with force magnitudes quadratic in airspeed.
for(const wind of [-3,0,3]){
 const p={...base,wind},v={t:0,vx:25,vy:0},f=forces(v,p);
 assert(Math.abs(f.airVx-(25+wind))<1e-12);
 assert(Math.abs(f.lift-base.lift*((25+wind)/25)**2)<1e-10);
 assert(Math.abs(f.lx*f.airVx+f.ly*f.airVy)<1e-9);
 assert(Math.abs(f.dx*f.airVx+f.dy*f.airVy+f.drag*f.airSpeed)<1e-8);
 const vacuum=simulate({...p,lift:0,drag:0}),calm=simulate({...base,lift:0,drag:0});assert.equal(vacuum.horizontal,calm.horizontal);
 const coarse=simulate(p),fine=simulate(p,{dt:.005});assert(Math.abs(coarse.distance-fine.distance)<.002);
}
const f25=forces({t:0,vx:25,vy:0},base),f50=forces({t:0,vx:50,vy:0},base);assert.equal(f50.lift,4*f25.lift);
const zero=forces({t:0,vx:5,vy:0},{...base,wind:-5});assert.equal(zero.lift,0);assert.equal(zero.drag,0);
assert.equal(competitionDistance(100.24),100);assert.equal(competitionDistance(100.25),100.5);assert.equal(competitionDistance(100.74),100.5);assert.equal(competitionDistance(100.75),101);
assert.throws(()=>simulate({...base,wind:3.1}));
console.log('wind: sign, quadratic scaling, zero airspeed, lift orthogonality and drag dissipation, vacuum invariance, convergence and 0.5 m distance rounding passed');
