// Run with node --test tests/contact.mjs on Node 22.18+.
import assert from "node:assert/strict";
import test from "node:test";
import { POST } from "../src/app/api/contact/route.ts";

test("only confirmed acceptance counts as a submitted brief", async (t) => {
  const previous = process.env.RESEND_API_KEY;
  t.after(() => {
    if (previous === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = previous;
  });
  const brief = { name: "Test", email: "test@example.com", message: "Example", svc: ["Event photography in Bahrain"] };
  const send = (body, headers = {}) => POST(new Request("http://localhost/api/contact", {
    method: "POST", headers: { "Content-Type": "application/json", ...headers }, body: JSON.stringify(body),
  }));
  const provider = t.mock.method(globalThis, "fetch", async () => Response.json({ id: "mock-id" }));
  delete process.env.RESEND_API_KEY;
  assert.equal((await send(null)).status, 400);
  assert.equal((await send({})).status, 422);
  assert.equal((await send(brief)).status, 503);
  process.env.RESEND_API_KEY = "test-only";
  assert.equal((await send(brief, { "Sec-Fetch-Site": "cross-site" })).status, 403);
  assert.equal((await send(brief, { "Content-Type": "text/plain" })).status, 415);
  assert.equal((await send({ ...brief, message: "a".repeat(33000) })).status, 413);
  assert.equal((await send({ ...brief, message: "a".repeat(5001) })).status, 422);
  assert.equal((await send({ ...brief, svc: [123] })).status, 422);
  assert.equal((await (await send({ ...brief, website: "spam" })).json()).accepted, false);
  assert.equal(provider.mock.callCount(), 0);
  assert.equal((await (await send(brief)).json()).accepted, true);
  assert.equal(provider.mock.callCount(), 1);
  const payload = JSON.parse(provider.mock.calls[0].arguments[1].body);
  assert.ok(payload.text.includes(brief.svc[0]));
  const leadId = crypto.randomUUID();
  const headers = { "Idempotency-Key": leadId };
  for (let i = 0; i < 2; i++) {
    const result = await (await send(brief, headers)).json();
    assert.deepEqual(result, { ok: true, accepted: true, leadId });
    const options = provider.mock.calls.at(-1).arguments[1];
    assert.equal(options.headers["Idempotency-Key"], "brief/" + leadId);
    assert.ok(JSON.parse(options.body).text.includes(leadId));
  }
  assert.equal((await send(brief, { "Idempotency-Key": "invalid" })).status, 400);
  assert.equal((await send({ ...brief, name: "Line\nbreak" })).status, 422);
  provider.mock.mockImplementation(async () => Response.json({}));
  assert.equal((await send(brief)).status, 502);
  provider.mock.mockImplementation(async () => new Response(null, { status: 429 }));
  assert.equal((await send(brief)).status, 502);
  provider.mock.mockImplementation(async () => { throw new Error("offline"); });
  assert.equal((await send(brief)).status, 502);
  const limited = await send(brief);
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get("Retry-After")) > 0);
  assert.equal(provider.mock.callCount(), 6);
  provider.mock.mockImplementation(async () => Response.json({ id: "mock-id" }));
  assert.equal((await send({ ...brief, email: "another@example.com", message: "مرحبا" })).status, 200);
});
