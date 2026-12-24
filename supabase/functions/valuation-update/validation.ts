const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const FORBIDDEN_KEYS = new Set(["__proto__", "constructor", "prototype"]);

type FieldValidator = (v: unknown) => boolean;

const isNullableString = (max: number): FieldValidator => (v) =>
  v === null || (typeof v === "string" && v.length <= max);

const isNonEmptyString = (min: number, max: number): FieldValidator => (v) =>
  typeof v === "string" && v.trim().length >= min && v.length <= max;

const isFiniteNumberInRange = (min: number, max: number, allowNull = false): FieldValidator => (v) => {
  if (v === null) return allowNull;
  return typeof v === "number" && Number.isFinite(v) && v >= min && v <= max;
};

const isIntInRange = (min: number, max: number): FieldValidator => (v) =>
  typeof v === "number" && Number.isInteger(v) && v >= min && v <= max;

const isBoolean: FieldValidator = (v) => typeof v === "boolean";

const maxYear = new Date().getFullYear() + 1;

export const FIELD_VALIDATORS: Record<string, FieldValidator> = {
  car_make: isNonEmptyString(1, 100),
  car_model: isNonEmptyString(1, 100),
  car_trim: isNullableString(100),
  car_variant: isNullableString(150),
  manufacture_year: isIntInRange(1980, maxYear),
  fuel_type: isNonEmptyString(1, 50),
  transmission: isNonEmptyString(1, 50),
  body_type: isNonEmptyString(1, 50),
  kilometers_driven: isIntInRange(0, 9999999),
  owner_number: isIntInRange(1, 10),
  vehicle_condition: (v) =>
    typeof v === "string" && ["excellent", "good", "fair", "poor"].includes(v),
  usage_type: isNullableString(50),
  purchase_price: isFiniteNumberInRange(1, 1000000000, true),
  accident_history: isBoolean,
  service_records: isBoolean,
  mechanical_issues: isBoolean,
  paint_work: isBoolean,
  dents: isBoolean,
  additional_notes: isNullableString(2000),
  registration_state: isNonEmptyString(1, 100),
  registration_city: isNonEmptyString(1, 100),
  registration_number: isNonEmptyString(4, 20),
  challan_pending: isBoolean,
  insurance_type: isNullableString(50),
  estimated_value: isFiniteNumberInRange(0, 1000000000, true),
  value_range_min: isFiniteNumberInRange(0, 1000000000, true),
  value_range_max: isFiniteNumberInRange(0, 1000000000, true),
  depreciation: isFiniteNumberInRange(0, 1000000000, true),
  depreciation_percentage: isFiniteNumberInRange(0, 100, true),
  confidence_score: isFiniteNumberInRange(0, 100, true),
  market_demand: isNullableString(50),
};

export type PayloadValidationResult =
  | { ok: true; id: string; sessionId: string; update: Record<string, unknown> }
  | { ok: false; error: string; status: number };

/**
 * Validates and sanitizes an incoming valuation-update payload.
 * Rejects non-UUID tokens, mass-assignment keys, prototype pollution keys,
 * and out-of-range or mistyped column values.
 */
export function validateUpdatePayload(payload: unknown): PayloadValidationResult {
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return { ok: false, error: "Invalid JSON body", status: 400 };
  }

  const record = payload as Record<string, unknown>;
  const { id, session_id, data } = record;

  if (typeof id !== "string" || !UUID_RE.test(id)) {
    return { ok: false, error: "Invalid id", status: 400 };
  }
  if (typeof session_id !== "string" || !UUID_RE.test(session_id)) {
    return { ok: false, error: "Invalid session_id", status: 400 };
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return { ok: false, error: "Invalid data", status: 400 };
  }

  const dataRecord = data as Record<string, unknown>;
  // Check raw keys including own non-enumerable or prototype-pollution keys
  for (const key of Object.getOwnPropertyNames(dataRecord)) {
    if (FORBIDDEN_KEYS.has(key)) {
      return { ok: false, error: `Forbidden key: ${key}`, status: 400 };
    }
  }

  const update: Record<string, unknown> = Object.create(null);
  let fieldCount = 0;

  for (const key of Object.keys(dataRecord)) {
    if (key === "session_id" || key === "id") continue;
    const validator = Object.hasOwn(FIELD_VALIDATORS, key) ? FIELD_VALIDATORS[key] : undefined;
    if (!validator) {
      return { ok: false, error: `Field not allowed: ${key}`, status: 400 };
    }
    const value = dataRecord[key];
    if (!validator(value)) {
      return { ok: false, error: `Invalid value for field: ${key}`, status: 400 };
    }
    update[key] = value;
    fieldCount++;
  }

  if (fieldCount === 0) {
    return { ok: false, error: "Nothing to update", status: 400 };
  }

  return { ok: true, id, sessionId: session_id, update: { ...update } };
}

/**
 * Resolves the client IP safely from edge headers.
 * Prefers gateway-set single-IP headers (`cf-connecting-ip`, `x-real-ip`)
 * and falls back to the rightmost proxy-appended entry in `x-forwarded-for`
 * so client-prepended spoofed IPs cannot bypass rate limits.
 */
export function extractTrustedClientIp(headers: { get(name: string): string | null }): string {
  const cfIp = headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;

  const realIp = headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) return parts[parts.length - 1];
  }

  return "unknown";
}
