import test from "node:test";
import assert from "node:assert/strict";
import { canPrefetchModel, isDeliberateMouseHover, MODEL_PREFETCH_LIMIT, MODEL_PREFETCH_DWELL_MS } from "../app/lib/model-prefetch.ts";

test("speculative GLBs require deliberate desktop mouse hover", () => {
  assert.equal(isDeliberateMouseHover("mouse"), true);
  for (const input of ["touch", "pen", ""]) assert.equal(isDeliberateMouseHover(input), false);
  assert.ok(MODEL_PREFETCH_DWELL_MS >= 200);
});
test("data saver and slow connections never speculate", () => {
  assert.equal(canPrefetchModel({ saveData: true, effectiveType: "4g" },0,false,false),false);
  for(const type of ["slow-2g","2g","3g"]) assert.equal(canPrefetchModel({effectiveType:type},0,false,false),false);
});
test("only two new candidates can be warmed on an eligible connection", () => {
  assert.equal(canPrefetchModel({effectiveType:"4g"},0,false,false),true);
  assert.equal(canPrefetchModel(undefined,1,false,false),true);
  assert.equal(canPrefetchModel(undefined,MODEL_PREFETCH_LIMIT,false,false),false);
  assert.equal(canPrefetchModel(undefined,0,true,false),false);
  assert.equal(canPrefetchModel(undefined,0,false,true),false);
});
