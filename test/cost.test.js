import {test} from 'node:test';
import assert from 'node:assert/strict';
import {estimate, update} from '../public/cost.js';

test('time is billed per attempt at $20 an hour', () => {
  assert.deepEqual(estimate(60,6), {review:'33.3',margin:'21.7',missed:40,limit:99,loss:false});
  assert.deepEqual(estimate(99,6), {review:'55.0',margin:'0.0',missed:40,limit:99,loss:false});
  assert.deepEqual(estimate(180,10), {review:'100.0',margin:'-5.0',missed:0,limit:171,loss:true});
  assert.deepEqual(estimate(0,0), {review:'0.0',margin:'-5.0',missed:100,limit:-9,loss:true});
});

test('changing the controls updates the printed amounts, break-even point and meter', () => {
  const elements = Object.fromEntries('time rate review missed margin limit'.split(' ').map(name => [name,{}]));
  const values = {};
  const slip = {elements, style:{setProperty(key,value){values[key]=value;}},classList:{toggle(key,value){values[key]=value;}}};
  elements.seconds={valueAsNumber:120};
  elements.accepted={valueAsNumber:6};
  update(slip);
  assert.deepEqual(Object.values(elements).slice(0,6).map(e=>e.value),['120 s','6 of 10','66.7¢','40¢','-11.7¢','99 s to break even']);
  assert.deepEqual(values,{'--missed':'40%','--review':'66.7%',loss:true});
  elements.accepted.valueAsNumber=0;
  update(slip);
  assert.equal(elements.limit.value,'No break-even');
  elements.accepted.valueAsNumber=0.5;
  update(slip);
  assert.equal(elements.limit.value,"0 s to break even");
});
