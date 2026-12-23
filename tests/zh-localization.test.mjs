import test from "node:test";
import assert from "node:assert/strict";
import { ui as enUi } from "../app/i18n/ui/en.ts";
import { ui as zhUi } from "../app/i18n/ui/zh.ts";
import { organs as enOrgans } from "../app/i18n/organs/en.ts";
import { organs as zhOrgans } from "../app/i18n/organs/zh.ts";
import { organStructures } from "../app/lib/anatomy-data.ts";
const placeholders = s => (s.match(/\{\w+\}/g) ?? []).sort();
const han = /[\u4e00-\u9fff]/;
function verify(source, target, path) {
  if(typeof source === "string"){
    assert.equal(typeof target, "string", path);
    assert.ok(target.trim(), path);
    assert.deepEqual(placeholders(target),placeholders(source),path);
    // The proper brand and pure format string should remain unchanged.
    if(!["ui.print.source","ui.physiology.value","ui.info.kicker"].includes(path)) assert.match(target,han,path);
  }else if(Array.isArray(source)){
    assert.ok(Array.isArray(target),path); assert.equal(target.length,source.length,path);
    source.forEach((v,i)=>verify(v,target[i],path+"."+i));
  }else{
    assert.ok(target && typeof target==="object",path);
    assert.deepEqual(Object.keys(target).sort(),Object.keys(source).sort(),path);
    for(const [k,v] of Object.entries(source)) verify(v,target[k],path+"."+k);
  }
}
test("Simplified Chinese UI coverage and placeholder parity are complete",()=>{
  verify(enUi,zhUi,"ui");
});
test("all twenty organs and their anatomical hotspots have Mandarin text",()=>{
  verify(enOrgans,zhOrgans,"organs");
  assert.equal(organStructures.length,20);
  for(const o of organStructures){
    for(const h of o.hotspots) assert.ok(zhOrgans[o.id].hotspots[h.id]?.label && zhOrgans[o.id].hotspots[h.id]?.detail, o.id+"."+h.id);
  }
});
