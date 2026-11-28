import assert from 'node:assert/strict';import fs from 'node:fs';
import {simulate,initialVelocity,makeHill} from '../physics.js';import{parseForceCsv,csvForceProvider}from'../csv-forces.js';
const data=parseForceCsv(fs.readFileSync(new URL('../samples/schmoelzer-2002-table4a-areas.csv',import.meta.url),'utf8'));
const p={hill:'sapporo',mass:65,speed:26,rampAngle:11,jumpSpeed:2.5,lift:290,drag:250,wind:0};
const v=initialVelocity(p),a=11*Math.PI/180;
assert.ok(Math.abs(v.vx*Math.sin(a)+v.vy*Math.cos(a)-2.5)<1e-12);
assert.ok(Math.abs(v.vx*Math.cos(a)-v.vy*Math.sin(a)-26)<1e-12);
assert.throws(()=>initialVelocity({...p,jumpSpeed:-1}));
const h=makeHill('sapporo');assert.ok(Math.abs(h.ground(103.391)+59.449)<1e-9);
for(const q of [h.P,{x:h.kx},h.L,h.U]){const e=.0001;assert.ok(Math.abs(h.ground(q.x+e)-h.ground(q.x-e))<.001);assert.ok(Math.abs(h.slope(q.x+e)-h.slope(q.x-e))<.001);}
const provider=csvForceProvider(data,p),r=simulate(p,{provider}),fine=simulate(p,{provider,dt:.005});
assert.equal(r.competitionDistance,112.5);assert.ok(Math.abs(r.duration-4.32)<.002);assert.ok(Math.abs(r.landingSpeed-28.69)<.02);assert.ok(Math.abs(r.distance-fine.distance)<.001);assert.ok(Math.abs(r.last.y-h.ground(r.last.x))<1e-8);
const noJump=simulate({...p,jumpSpeed:0},{provider});assert.ok(r.distance>noJump.distance+40);
console.log('Paper comparison:',{distance:r.distance,time:r.duration,landingSpeed:r.landingSpeed});
