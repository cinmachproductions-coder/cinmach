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
  const send = (body) => POST(new Request("http://localhost/api/contact", {
    method: "POST", body: JSON.stringify(body),
  }));
  const provider = t.mock.method(globalThis, "fetch", async () => Response.json({ id: "mock-id" }));
  delete process.env.RESEND_API_KEY;
  assert.equal((await send(null)).status, 400);
  assert.equal((await send({})).status, 422);
  assert.equal((await send(brief)).status, 503);
  process.env.RESEND_API_KEY = "test-only";
  assert.equal((await (await send({ ...brief, website: "spam" })).json()).accepted, false);
  assert.equal(provider.mock.callCount(), 0);
  assert.equal((await (await send(brief)).json()).accepted, true);
  assert.equal(provider.mock.callCount(), 1);
  const payload = JSON.parse(provider.mock.calls[0].arguments[1].body);
  assert.ok(payload.text.includes(brief.svc[0]));
  provider.mock.mockImplementation(async () => Response.json({}));
  assert.equal((await send(brief)).status, 502);
  provider.mock.mockImplementation(async () => new Response(null, { status: 429 }));
  assert.equal((await send(brief)).status, 502);
  provider.mock.mockImplementation(async () => { throw new Error("offline"); });
  assert.equal((await send(brief)).status, 502);
});
