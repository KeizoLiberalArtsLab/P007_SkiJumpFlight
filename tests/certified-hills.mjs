import assert from 'node:assert/strict';
import {CERTIFIED_HILLS,makeCertifiedHill} from '../certified-hills.js';
import {simulate} from '../physics.js';
for(const [id,c]of Object.entries(CERTIFIED_HILLS)){
 const h=makeCertifiedHill(id);assert.equal(h.kx,c.n);assert.equal(h.ground(h.kx),-c.h);assert.equal(h.ground(0),-c.s);
 for(const [p,d,beta]of [[h.P,c.p,c.betaP],[{x:h.kx},c.k,c.beta],[h.L,c.hs,c.betaL]]){
  assert.ok(Math.abs(h.distanceAt(p.x)-d)<1e-8);
  assert.ok(Math.abs(-Math.atan(h.slope(p.x))*180/Math.PI-beta)<.001);
 }
 for(const p of [h.P,{x:h.kx},h.L,h.U]){const e=.001;assert.ok(Math.abs(h.ground(p.x+e)-h.ground(p.x-e))<.003);assert.ok(Math.abs(h.slope(p.x+e)-h.slope(p.x-e))<.001);}
 let previous=-Infinity;for(let x=0;x<h.end;x+=.2){const d=h.distanceAt(x);assert.ok(Number.isFinite(h.ground(x)));assert.ok(d>=previous);previous=d;assert.ok(h.slope(x)<.001);}
 const p={hill:id,mass:70,speed:c.v0,rampAngle:c.alpha,jumpSpeed:2.5,lift:290,drag:250,wind:0};const run=simulate(p),fine=simulate(p,{dt:.005});assert.ok(run.landed);assert.ok(Math.abs(run.last.y-h.ground(run.last.x))<1e-8);assert.ok(Math.abs(run.distance-fine.distance)<.002);
 console.log(id,`${c.k}/${c.hs}`,{distance:run.distance,angle:c.alpha});
}
