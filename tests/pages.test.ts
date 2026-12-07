import { describe, expect, inject, test } from "vitest";

const baseUrl = inject("baseUrl");

describe("home page", () => {
  test('returns 200 and shows "In Construction"', async () => {
    const response = await fetch(baseUrl);
    const html = await response.text();
    // Look only at the visible content, as the page title has the same text.
    const main = html.match(/<main[\s\S]*?<\/main>/)?.[0];

    expect(response.status).toBe(200);
    expect(main).toContain("In Construction");
  });
});

describe("unknown URL", () => {
  test("returns 404", async () => {
    const response = await fetch(`${baseUrl}/this-page-does-not-exist`);

    expect(response.status).toBe(404);
  });
});
