import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { extractTrustedClientIp, validateUpdatePayload } from "../supabase/functions/valuation-update/validation";
import { validateContactSubmission, validateLeadSubmission } from "../src/lib/formValidation";

describe("valuation-update Edge Function validation", () => {
  const validId = "11111111-1111-4111-8111-111111111111";
  const validSession = "22222222-2222-4222-8222-222222222222";

  it("accepts a valid update payload with whitelisted fields", () => {
    const res = validateUpdatePayload({
      id: validId,
      session_id: validSession,
      data: {
        car_make: "maruti",
        car_model: "swift",
        manufacture_year: 2022,
        kilometers_driven: 30000,
        owner_number: 1,
        estimated_value: 568000,
        confidence_score: 90,
      },
    });
    assert.equal(res.ok, true);
    if (res.ok) {
      assert.equal(res.update.car_make, "maruti");
      assert.equal(res.update.estimated_value, 568000);
    }
  });

  it("rejects unknown/mass-assignment fields and prototype pollution keys", () => {
    const res = validateUpdatePayload(JSON.parse(`{
      "id": "${validId}",
      "session_id": "${validSession}",
      "data": { "car_make": "maruti", "role": "admin", "__proto__": { "polluted": true } }
    }`));
    assert.equal(res.ok, false);
  });

  it("rejects out-of-range numbers, negative prices, and wrong types", () => {
    for (const badData of [
      { estimated_value: -5000 },
      { value_range_min: -10 },
      { confidence_score: 150 },
      { kilometers_driven: -100 },
      { kilometers_driven: 10000000 },
      { owner_number: 0 },
      { owner_number: 15 },
      { manufacture_year: 1950 },
      { manufacture_year: 2099 },
      { purchase_price: 0 },
      { additional_notes: "x".repeat(2001) },
      { accident_history: "true" },
      { car_make: { $gt: "" } },
    ]) {
      const res = validateUpdatePayload({ id: validId, session_id: validSession, data: badData });
      assert.equal(res.ok, false, `Should reject ${JSON.stringify(badData)}`);
    }
  });

  it("rejects non-UUID id or session_id", () => {
    assert.equal(validateUpdatePayload({ id: "123", session_id: validSession, data: { car_make: "maruti" } }).ok, false);
    assert.equal(validateUpdatePayload({ id: validId, session_id: "12345678", data: { car_make: "maruti" } }).ok, false);
  });

  it("extracts trusted gateway IP and ignores spoofed leftmost X-Forwarded-For", () => {
    const mkHeaders = (map: Record<string, string>) => ({
      get: (k: string) => map[k.toLowerCase()] ?? null,
    });
    assert.equal(
      extractTrustedClientIp(mkHeaders({ "cf-connecting-ip": "203.0.113.5", "x-forwarded-for": "1.2.3.4" })),
      "203.0.113.5",
    );
    assert.equal(
      extractTrustedClientIp(mkHeaders({ "x-forwarded-for": "198.51.100.1, 10.0.0.2, 203.0.113.9" })),
      "203.0.113.9",
    );
    assert.equal(extractTrustedClientIp(mkHeaders({})), "unknown");
  });
});

describe("Contact & Lead validation helpers", () => {
  it("validates contact messages matching DB constraints", () => {
    assert.equal(validateContactSubmission({ name: "Keshav", email: "k@example.com", phone: "9876543210", message: "Hello" }).ok, true);
    assert.equal(validateContactSubmission({ name: "K", email: "k@example.com", phone: "junk9876543210", message: "Hello" }).ok, false);
    assert.equal(validateContactSubmission({ name: "a".repeat(101), email: "k@example.com", phone: "9876543210", message: "Hello" }).ok, false);
    assert.equal(validateContactSubmission({ name: "K", email: "k@example.com", phone: "9876543210", message: "x".repeat(2001) }).ok, false);
  });

  it("validates lead submissions matching DB constraints", () => {
    assert.equal(validateLeadSubmission({ contactMethod: "phone", phone: "9876543210", email: "", name: "Test" }).ok, true);
    assert.equal(validateLeadSubmission({ contactMethod: "phone", phone: "9876543210", email: "", name: "a".repeat(101) }).ok, false);
    assert.equal(validateLeadSubmission({ contactMethod: "email", phone: "", email: "bad", name: "" }).ok, false);
  });
});
