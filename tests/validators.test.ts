import test from "node:test";
import assert from "node:assert/strict";
import {
  ALLOWED_AVATAR_MIME,
  MAX_AVATAR_BYTES,
  contactSchema,
  guestbookSchema,
} from "../src/lib/validators.ts";

test("contactSchema accepts valid input and trims whitespace", () => {
  const res = contactSchema.safeParse({
    name: "  Zaidan Rahman  ",
    email: "  hello@example.com ",
    message: "Halo, saya tertarik kolaborasi proyek web.",
  });
  assert.equal(res.success, true);
  if (res.success) {
    assert.equal(res.data.name, "Zaidan Rahman");
    assert.equal(res.data.email, "hello@example.com");
    assert.equal(res.data.website, "");
  }
});

test("contactSchema rejects invalid email and too-short fields", () => {
  const res = contactSchema.safeParse({
    name: "A",
    email: "not-an-email",
    message: "Hi",
  });
  assert.equal(res.success, false);
  if (!res.success) {
    const fields = new Set(res.error.issues.map((i) => i.path[0]));
    assert.equal(fields.has("name"), true);
    assert.equal(fields.has("email"), true);
    assert.equal(fields.has("message"), true);
  }
});

test("contactSchema preserves honeypot value for silent server drop", () => {
  const res = contactSchema.safeParse({
    name: "Spam Bot",
    email: "bot@example.com",
    message: "Check out this link right now!",
    website: "https://spam.invalid",
  });
  assert.equal(res.success, true);
  if (res.success) {
    assert.equal(res.data.website, "https://spam.invalid");
  }
});

test("guestbookSchema accepts valid comment and rejects >500 chars", () => {
  const valid = guestbookSchema.safeParse({
    author_name: "Raka",
    message: "Keren banget transisi portal dan folder 3D-nya!",
  });
  assert.equal(valid.success, true);

  const tooLong = guestbookSchema.safeParse({
    author_name: "Raka",
    message: "a".repeat(501),
  });
  assert.equal(tooLong.success, false);
});

test("avatar upload constants enforce JPG/PNG/WebP and 2MB cap", () => {
  assert.equal(ALLOWED_AVATAR_MIME.has("image/jpeg"), true);
  assert.equal(ALLOWED_AVATAR_MIME.has("image/png"), true);
  assert.equal(ALLOWED_AVATAR_MIME.has("image/webp"), true);
  assert.equal(ALLOWED_AVATAR_MIME.has("image/svg+xml"), false);
  assert.equal(ALLOWED_AVATAR_MIME.has("application/pdf"), false);
  assert.equal(MAX_AVATAR_BYTES, 2 * 1024 * 1024);
});
