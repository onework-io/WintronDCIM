import test from 'node:test';import assert from 'node:assert/strict';
import {translateText,matchesText} from '../src/i18n/translate.js';
import {queryOperations,resolveScope} from '../shared/operations-query.mjs';
import {answerQuestion} from '../shared/chat.mjs';import {createRun} from '../shared/rfi.mjs';
const now=Date.parse('2026-11-11T04:00:00Z');
const data={telemetry:{timestamp:new Date(now).toISOString(),racks:[{id:'4F-A-01',zone:'A',temperature:24,humidity:50,powerKw:4},{id:'4F-B-07',zone:'B',temperature:29,humidity:52,powerKw:5}],pue:1.4,facilityPower:14,itPower:10},assets:[],alerts:[],users:[],workorders:[{id:'WO-1',rackId:'4F-B-07',state:'assigned',due:'2026-11-10'},{id:'WO-2',rackId:'4F-A-01',state:'review',due:'2026-11-12'}],inspections:[]};
test('English operations intents preserve scope and Chinese query results',()=>{
 for(const [en,zh] of [['Which work orders in Zone B are overdue?','B 區逾期工單'],['Which work orders await review?','待驗收工單'],['Zone B racks above 28°C','B 區溫度超過 28°C'],['Top 5 racks by power','功率最高前 5 名'],['Current 4F PUE and recommendations','4F 目前 PUE 與建議']])assert.deepEqual(queryOperations(en,data,'all',now),queryOperations(zh,data,'all',now),en);
 assert.equal(resolveScope('Zone A work orders','B'),'A');assert.equal(resolveScope('all zones','B'),'all');
 assert.equal(queryOperations('Delete work order WO-1',data,'all',now).rows.length,0);
 assert.match(queryOperations('Yesterday work orders',data,'all',now).text,/歷史期間/);
});
test('English decision queries are grounded and do not issue commands',()=>{
 const run=createRun('normal','TEST',new Date(now).toISOString()),before=JSON.stringify(run);
 for(const q of ['Why is demand above the limit?','What safety conditions apply?','When can we restore the load?','How much can load shedding save?'])assert.doesNotMatch(translateText(answerQuestion(q,run).text),/[\u3400-\u9fff]/);
 assert.equal(JSON.stringify(run),before);
 assert.match(translateText(answerQuestion('How much can load shedding save?',run).text),/TWD 24\.0/);
});
test('translations support dynamic values, numbers, IDs and language roundtrip',()=>{
 assert.equal(translateText('找到 3 張符合條件工單。'),'Found 3 matching work orders.');
 assert.equal(translateText('找到 3 張符合條件工單。','zh'),'找到 3 張符合條件工單。');
 assert.equal(translateText('4F-B-07'),'4F-B-07');assert.equal(translateText(25.4),25.4);
 assert.equal(translateText('進風溫度趨勢'),'Inlet temperature trend');
 assert.equal(translateText('WL-B-01 · B 區空調排水附近'),'WL-B-01 · Zone B cooling drain');
 assert.ok(matchesText('運算節點 1','compute node'));
});
import {parseCsv,localizedBlob} from '../src/i18n/exports.js';
test('CSV localization preserves field counts, commas, quotes and numeric readings',async()=>{
 const previous=globalThis.localStorage;globalThis.localStorage={getItem:()=>JSON.stringify({lang:'en'})};
 try{const csv='\ufeff"名稱","數值","備註"\r\n"機櫃","28.5","Note, with ""quotes"""';const blob=localizedBlob([csv],{type:'text/csv'});assert.deepEqual(parseCsv(await blob.text()),[['Name','Value','Notes'],['Rack','28.5','Note, with "quotes"']]);const json='{"role":"管理員"}';assert.equal(await localizedBlob([json],{type:'application/json'}).text(),json);}finally{globalThis.localStorage=previous;}
});
test('English all-work-order query includes closed records and resets explicit floor scope',()=>{
 const d=structuredClone(data);d.workorders.push({id:'WO-3',rackId:'4F-A-01',state:'closed',due:'2026-11-01'});
 assert.equal(queryOperations('Show all work orders',d,'all',now).rows.length,3);
 assert.equal(resolveScope('Current 4F PUE and recommendations','B'),'all');
});
