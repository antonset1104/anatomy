import test from "node:test";
import assert from "node:assert/strict";
import { ui as enUi } from "../app/i18n/ui/en.ts";
import { ui as ptUi } from "../app/i18n/ui/pt.ts";
import { organs as enOrgans } from "../app/i18n/organs/en.ts";
import { organs as ptOrgans } from "../app/i18n/organs/pt.ts";
import { organStructures } from "../app/lib/anatomy-data.ts";
const placeholders = s => (s.match(/\{\w+\}/g) ?? []).sort();
function verify(source,target,path,same) {
  if(typeof source === "string"){
    assert.equal(typeof target,"string",path);
    assert.ok(target.trim(),path);
    assert.deepEqual(placeholders(target),placeholders(source),path);
    if(target===source) same.push([path,target]);
  }else if(Array.isArray(source)){
    assert.ok(Array.isArray(target),path);
    assert.equal(target.length,source.length,path);
    source.forEach((v,i)=>verify(v,target[i],path+"."+i,same));
  }else{
    assert.ok(target && typeof target === "object",path);
    assert.deepEqual(Object.keys(target).sort(),Object.keys(source).sort(),path);
    for(const [k,v] of Object.entries(source)) verify(v,target[k],path+"."+k,same);
  }
}
test("Brazilian Portuguese UI coverage and placeholder parity are complete",()=>{
  const same=[];verify(enUi,ptUi,"ui",same);
  // Shared brand names, placeholders and cognate anatomical terms are legitimate.
  assert.ok(same.length<=12,JSON.stringify(same));
  console.log("UI identical terms:",same.map(x=>x.join(": ")).join("; "));
});
test("all twenty organs and anatomical hotspots have Portuguese text",()=>{
  const same=[];verify(enOrgans,ptOrgans,"organs",same);
  assert.equal(organStructures.length,20);
  for(const o of organStructures)
    for(const h of o.hotspots) assert.ok(ptOrgans[o.id].hotspots[h.id]?.label && ptOrgans[o.id].hotspots[h.id]?.detail,o.id+"."+h.id);
  console.log("Organ identical terms:",same.map(x=>x.join(": ")).join("; "));
  assert.ok(same.every(([,v])=>!v.includes(" ") || /^[\d.\-–\s×x]+(?:kg|g|m|mm|cm|L|mL)$/.test(v)),JSON.stringify(same));
});
