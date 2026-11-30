import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("the landing page is configured for Kannamangala only", () => {
  const constants = read("app/data/constants.ts");
  const pricing = read("app/components/Pricing/Pricing.tsx");
  const leadForm = read("app/components/LeadForm/LeadForm.tsx");
  const locations = read("app/components/Locations/Locations.tsx");
  const locationStyles = read("app/components/Locations/styles.module.css");

  assert.match(constants, /export const KANNAMANGALA_BRANCH: Branch = LEGACY_BRANCHES\.find/);
  assert.match(constants, /export const BRANCHES: Branch\[\] = \[KANNAMANGALA_BRANCH\]/);
  assert.doesNotMatch(pricing, /branchSelector|selectedBranch/);
  assert.match(pricing, /Personal Training/);
  assert.match(pricing, /category === 'pt'/);
  assert.doesNotMatch(leadForm, /SELECT BRANCH/);
  assert.doesNotMatch(leadForm, /className=\{styles\.inputRow\}/);
  assert.match(leadForm, /branch: KANNAMANGALA_BRANCH\.name/);
  assert.match(locations, /offers\.phoenix-fitness\.co/);
  assert.match(locations, /Explore More/);
  assert.match(locationStyles, /grid-template-columns: minmax\(0, 34rem\);/);
});
