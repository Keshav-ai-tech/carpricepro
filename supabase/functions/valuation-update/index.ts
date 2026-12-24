import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
import { extractTrustedClientIp, validateUpdatePayload } from "./validation.ts";

const MAX_BODY_BYTES = 32_768;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 60;

const ALLOWED_ORIGINS = new Set(
  (Deno.env.get("ALLOWED_ORIGINS") ||
    "https://carpricepro.in,https://www.carpricepro.in,http://localhost:8080,http://127.0.0.1:8080,http://localhost:4173,http://127.0.0.1:4173,http://localhost:5173,http://127.0.0.1:5173")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean),
);

function buildCorsHeaders(origin: string | null): Record<string, string> {
  const headers: Record<string, string> = {
    "Access-Control-Allow-Headers":
      "authorization, x-client-info, apikey, content-type, x-session-id, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

// Per-instance sliding-window rate limit bucket (keyed by client IP / session)
const rateBuckets = new Map<string, number[]>();

function isRateLimited(key: string, now = Date.now()): boolean {
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const timestamps = (rateBuckets.get(key) ?? []).filter((t) => t > windowStart);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateBuckets.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(key, timestamps);
  // Prevent unbounded map growth
  if (rateBuckets.size > 5000) {
    for (const [k, list] of rateBuckets.entries()) {
      if (list.length === 0 || list[list.length - 1] <= windowStart) {
        rateBuckets.delete(k);
      }
    }
  }
  return false;
}

function json(body: unknown, status: number, corsHeaders: Record<string, string>, extraHeaders?: Record<string, string>) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...corsHeaders,
      "Content-Type": "application/json",
      "X-Content-Type-Options": "nosniff",
      ...(extraHeaders ?? {}),
    },
  });
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  const corsHeaders = buildCorsHeaders(origin);

  if (origin && !ALLOWED_ORIGINS.has(origin)) {
    return json({ error: "Origin not allowed" }, 403, corsHeaders);
  }

  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json({ error: "Method not allowed" }, 405, corsHeaders);
  }

  const clientIp = extractTrustedClientIp(req.headers);
  if (isRateLimited(`ip:${clientIp}`)) {
    return json({ error: "Too many requests" }, 429, corsHeaders, { "Retry-After": "60" });
  }

  const contentLength = Number(req.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return json({ error: "Payload too large" }, 413, corsHeaders);
  }

  let rawBody: string;
  try {
    rawBody = await req.text();
  } catch {
    return json({ error: "Failed to read request body" }, 400, corsHeaders);
  }
  if (new TextEncoder().encode(rawBody).length > MAX_BODY_BYTES) {
    return json({ error: "Payload too large" }, 413, corsHeaders);
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return json({ error: "Invalid JSON body" }, 400, corsHeaders);
  }

  const validated = validateUpdatePayload(payload);
  if (validated.ok === false) {
    return json({ error: validated.error }, validated.status, corsHeaders);
  }

  // If the client also sent x-session-id header, ensure it matches the body session_id
  const headerSessionId = req.headers.get("x-session-id");
  if (headerSessionId && headerSessionId !== validated.sessionId) {
    return json({ error: "Session mismatch" }, 403, corsHeaders);
  }

  if (isRateLimited(`session:${validated.sessionId}`)) {
    return json({ error: "Too many requests" }, 429, corsHeaders, { "Retry-After": "60" });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  );

  const { data: rows, error } = await supabase
    .from("car_valuations")
    .update(validated.update)
    .eq("id", validated.id)
    .eq("session_id", validated.sessionId)
    .select("id");

  if (error) {
    console.error("valuation-update error:", error.message);
    return json({ error: "Update failed" }, 500, corsHeaders);
  }

  return json({ updated: rows?.length ?? 0 }, 200, corsHeaders);
});
