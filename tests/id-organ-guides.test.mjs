import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const page = (locale, organ) => readFile(new URL(`../dist/client/${locale}/organ/${organ}.html`, import.meta.url), "utf8");
const origin = "https://anatomy.vijeron.com";

test("Indonesian organ guides contain educational sections, model references and primary sources", async () => {
  for (const [organ, heading, process, source] of [
    ["brain", "Bagian otak dan fungsinya", "Bagaimana otak mengolah informasi?", "https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-know-your-brain"],
    ["lungs", "Bagian paru-paru dan fungsinya", "Urutan pernapasan dan pertukaran gas", "https://www.nhlbi.nih.gov/health/lungs/respiratory-system"],
  ]) {
    const markup = await page("id", organ);
    assert.ok(markup.includes(`id="${organ}-study-guide"`));
    assert.ok(markup.includes(heading));
    assert.ok(markup.includes(process));
    assert.ok(markup.includes(source));
    assert.ok(markup.includes("belum ditinjau secara independen oleh tenaga medis"));
    assert.ok(markup.includes(`${origin}/id/organ/${organ}`));
    assert.doesNotMatch(markup, /<meta[^>]*name="robots"[^>]*content="[^"]*noindex/);
  }
});

test("new guides are restricted to intended Indonesian organ pages", async () => {
  for (const locale of ["en", "zh", "pt", "fr", "es", "ar"]) {
    for (const organ of ["brain", "lungs"]) {
      assert.doesNotMatch(await page(locale, organ), /id="(?:brain|lungs)-study-guide"/);
    }
  }
  const heart = await page("id", "heart");
  assert.match(heart, /id="heart-chambers"/);
  assert.doesNotMatch(heart, /id="(?:brain|lungs)-study-guide"/);
});
