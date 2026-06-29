import test from 'node:test';
import assert from 'node:assert/strict';
import { auditNpmPublish, formatReport } from '../src/index.js';
test('passes complete strict package',()=>{const r=auditNpmPublish('examples/good',{profile:'strict',failOnWarning:true}); assert.equal(r.ok,true); assert.equal(r.grade,'A')});
test('fails invalid package and private publish',()=>{const r=auditNpmPublish('examples/bad'); assert.equal(r.ok,false); assert.match(r.errors.join('\n'),/invalid/); assert.match(r.errors.join('\n'),/private=true/); assert.match(r.errors.join('\n'),/Missing README/); assert.match(r.errors.join('\n'),/missing file/) });
test('warns missing license metadata',()=>{const r=auditNpmPublish({root:'/tmp/x',pkg:{name:'x',version:'1.0.0'},files:['package.json'],parseError:null}); assert.match(r.warnings.join('\n'),/Missing license/); assert.match(r.warnings.join('\n'),/Missing description/) });
test('formats reports',()=>{const r=auditNpmPublish('examples/good'); assert.doesNotThrow(()=>JSON.parse(formatReport(r,'json'))); assert.match(formatReport(r,'markdown'),/NPM Publish Doctor Report/) });
