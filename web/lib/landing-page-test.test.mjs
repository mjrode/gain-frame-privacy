import assert from "node:assert/strict";
import test from "node:test";

import { ANALYSIS_APP_STORE_PAGE } from "./site.ts";
import {
  LANDING_TEST_ARMS,
  landingAssignment,
  resetLandingAssignmentForTests,
  resolveLandingPage,
} from "./landing-page-test.ts";

function memoryStorage() {
  const map = new Map();
  return { getItem: (k) => map.get(k) ?? null, setItem: (k, v) => map.set(k, v) };
}

test("off: links keep the page they asked for", () => {
  resetLandingAssignmentForTests();
  const result = resolveLandingPage(ANALYSIS_APP_STORE_PAGE.id, landingAssignment({ storage: memoryStorage(), search: "", enabled: false }));
  assert.equal(result.pageId, ANALYSIS_APP_STORE_PAGE.id);
  assert.equal(result.assignment, null);
});

test("on: only the AI Body Fat page is swapped, and the arm is stable per browser", () => {
  resetLandingAssignmentForTests();
  const storage = memoryStorage();
  const first = landingAssignment({ storage, search: "", random: () => 0.99, enabled: true });
  const last = LANDING_TEST_ARMS[LANDING_TEST_ARMS.length - 1];
  assert.equal(first.landing_arm, last.arm);
  assert.equal(resolveLandingPage(ANALYSIS_APP_STORE_PAGE.id, first).pageId, last.pageId);
  assert.equal(resolveLandingPage(undefined, first).pageId, undefined);
  const other = "ba181e7f-4bf8-44f3-8be6-94077b918f89";
  assert.equal(resolveLandingPage(other, first).pageId, other);

  resetLandingAssignmentForTests();
  const again = landingAssignment({ storage, search: "", random: () => 0, enabled: true });
  assert.equal(again.landing_arm, last.arm);
  assert.equal(again.landing_forced, false);
});

test("QA override forces an arm and marks it forced", () => {
  resetLandingAssignmentForTests();
  const forced = landingAssignment({ storage: memoryStorage(), search: "?gf_landing_arm=a", random: () => 0.99, enabled: true });
  assert.equal(forced.landing_arm, "a");
  assert.equal(forced.landing_forced, true);
});

test("Body Visualizer links keep the AI Body Fat page and draw no arm", () => {
  resetLandingAssignmentForTests();
  const storage = memoryStorage();
  const arm = landingAssignment({ storage, search: "", random: () => 0.99, enabled: true });
  for (const context of [{ campaign: "web-body-visualizer" }, { pathname: "/tools/body-visualizer/" }]) {
    const result = resolveLandingPage(ANALYSIS_APP_STORE_PAGE.id, arm, context);
    assert.equal(result.pageId, ANALYSIS_APP_STORE_PAGE.id);
    assert.equal(result.assignment, null);
  }
  assert.equal(resolveLandingPage(ANALYSIS_APP_STORE_PAGE.id, arm, { campaign: "web-home", pathname: "/" }).pageId, arm.landing_page_id);
});
