import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { getApplicationPortalUrl } from "../src/utils/applicationPortal.js";
import { handler } from "../netlify/functions/application-confirmation.js";

test("portal accepts an explicit HTTPS URL without visitor data", () => {
  assert.equal(getApplicationPortalUrl(" https://apply.ruzawi.com/apply "), "https://apply.ruzawi.com/apply");
  for (const url of [undefined, "", "not a url", "/apply", "//apply.ruzawi.com/apply", "http://apply.ruzawi.com/apply", "javascript:alert(1)", "https://user:secret@apply.ruzawi.com/apply", "https://apply.ruzawi.com/apply?email=parent@example.test", "https://apply.ruzawi.com/apply#token=secret"]) {
    assert.equal(getApplicationPortalUrl(url), null);
  }
});

test("retired endpoint never forwards or emails submitted data, including malformed requests", async t => {
  t.mock.method(globalThis, "fetch", () => { throw new Error("Legacy intake must make no network requests"); });
  for (const httpMethod of ["POST", "OPTIONS", "GET"]) {
    const result = await handler({ httpMethod, body: "sensitive application contents", isBase64Encoded: true });
    assert.equal(result.statusCode, 410);
    assert.equal(result.headers["Cache-Control"], "no-store");
    assert.match(JSON.parse(result.body).message, /application portal/);
    assert.ok(!result.body.includes("sensitive application contents"));
  }
  assert.equal((await handler()).statusCode, 410);
});

test("admissions page keeps preparation information and no longer collects pupil data", async () => {
  const page = await readFile(new URL("../src/pages/OnlineApplicationPage.jsx", import.meta.url), "utf8");
  assert.match(page, /VITE_APPLICATION_PORTAL_URL/);
  assert.match(page, /Continue to application portal/);
  assert.match(page, /temporarily unavailable/);
  assert.match(page, /birth certificate/);
  assert.match(page, /Bank Name/);
  assert.match(page, /registrar@ruzawi.com/);
  assert.doesNotMatch(page, /<form|<input|<textarea|<ReCAPTCHA|FormData|application-confirmation|fetch\(/);
  const legacy = await readFile(new URL("../netlify/functions/application-confirmation.js", import.meta.url), "utf8");
  assert.doesNotMatch(legacy, /import |Resend|Busboy|web09823|fetch\(/);
});
