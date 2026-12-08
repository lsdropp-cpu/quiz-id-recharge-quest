import { test } from "node:test";
import { ok, strictEqual } from "node:assert";
import { localCheckoutUrl, rechargeDestinationUrl } from "./local-checkout-url";

test("sends a recharge pack to the /local checkout with the chosen pack", () => {
  const url = localCheckoutUrl("25", "?utm_source=tiktok&utm_campaign=deg");
  strictEqual(url, "/local?p=25&utm_source=tiktok&utm_campaign=deg");
});

test("includes the chosen local payment method in the /local URL and ignores disabled methods", () => {
  strictEqual(
    localCheckoutUrl("19", "?utm_source=tiktok", "OXXO"),
    "/local?p=19&m=OXXO&utm_source=tiktok",
  );
  strictEqual(localCheckoutUrl("19", "", "NEQUI"), "/local?p=19");
  strictEqual(localCheckoutUrl("19", "", "PIX"), "/local?p=19");
});

test("keeps every pack selectable", () => {
  for (const key of ["9", "15", "19", "25", "29", "35"]) {
    const url = localCheckoutUrl(key, "");
    ok(url, `missing url for pack ${key}`);
    ok(url.startsWith(`/local?p=${key}&`) || url === `/local?p=${key}`, `wrong pack in ${url}`);
  }
});

test("never points at Shopify and rejects unknown packs", () => {
  const url = localCheckoutUrl("9", "");
  ok(url && !url.includes("myshopify.com"));
  strictEqual(localCheckoutUrl("42", ""), null);
});

test("routes all six /recharge packs to their USD Shopify checkout", () => {
  const variants = {
    "9": "49462223175777",
    "15": "49462223208545",
    "19": "49462223241313",
    "25": "49462223274081",
    "29": "49462223306849",
    "35": "49462223339617",
  } as const;

  for (const [key, variant] of Object.entries(variants)) {
    const url = rechargeDestinationUrl(key as keyof typeof variants);
    ok(url?.startsWith(`https://qqs5hg-h4.myshopify.com/cart/${variant}:1?`), `wrong destination for pack ${key}: ${url}`);
  }
});

test("preserves campaign parameters in the /recharge Shopify handoff", () => {
  const url = rechargeDestinationUrl("9", "?utm_source=fb&utm_campaign=mx");
  ok(url && url.includes("utm_source=fb"));
  ok(url && url.includes("utm_campaign=mx"));
  ok(url && !url.includes("/local"));
});
