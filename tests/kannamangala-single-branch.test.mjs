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
  assert.match(pricing, /Gym Membership at/);
  assert.match(pricing, /Phoenix Fitness –/);
  assert.match(pricing, /KANNAMANGALA/);
  assert.match(pricing, /Cross/);
  assert.doesNotMatch(leadForm, /SELECT BRANCH/);
  assert.doesNotMatch(leadForm, /className=\{styles\.inputRow\}/);
  assert.match(leadForm, /branch: KANNAMANGALA_BRANCH\.name/);
  assert.match(locations, /OTHER_BRANCHES\.map/);
  assert.doesNotMatch(locations, /\[KANNAMANGALA_BRANCH\]\.map/);
  assert.match(locations, /Explore Our/);
  assert.match(locations, /Other Branches/);
  assert.match(locations, /Phoenix Fitness locations across Bengaluru/);
  assert.match(locationStyles, /grid-template-columns: repeat\(3, 1fr\);/);
});
