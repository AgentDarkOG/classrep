import test from "node:test";
import assert from "node:assert/strict";
import { isValidStoredListing } from "../lib/catalogue-validation.mjs";

const valid = {
  id: "a4b4b28f-8a7e-4d2a-9c6f-9b0f3e7d8a21",
  name: "Commuter motorcycle",
  category: "Motorcycles",
  price: 1250000,
  description: "A used commuter motorcycle in good condition.",
  image: "https://photo.public.blob.vercel-storage.com/catalogue/photo.jpg",
  createdAt: "2026-12-22T12:00:00.000Z"
};

test("accepts a valid stored listing", () => assert.equal(isValidStoredListing(valid), true));
test("rejects malformed records", () => {
  for (const item of [
    null, [], { ...valid, id: "../manage" }, { ...valid, category: "Unknown" },
    { ...valid, price: 1.5 }, { ...valid, description: " " },
    { ...valid, image: "javascript:alert(1)" }, { ...valid, createdAt: "not-a-date" }
  ]) assert.equal(isValidStoredListing(item), false);
});
test("allows an empty image for non-motorcycle listings", () => {
  assert.equal(isValidStoredListing({ ...valid, category: "Parts", image: "" }), true);
});
test("requires a photo for motorcycle listings", () => {
  assert.equal(isValidStoredListing({ ...valid, image: "" }), false);
});
test("rejects deceptive Blob hostnames", () => {
  assert.equal(isValidStoredListing({ ...valid, image: "https://public.blob.vercel-storage.com.evil.test/a.jpg" }), false);
});
