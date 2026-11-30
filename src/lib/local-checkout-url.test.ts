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

test("routes card/Apple Pay/Google Pay on /recharge to Shopify and OXXO/SPEI to /local", () => {
  const cardUrl = rechargeDestinationUrl("9", "CARD_WALLET", "?utm_source=fb&utm_campaign=mx");
  ok(cardUrl && cardUrl.includes("qqs5hg-h4.myshopify.com/cart/49462223175777:1"));
  ok(cardUrl && cardUrl.includes("utm_source=fb"));
  ok(cardUrl && cardUrl.includes("utm_campaign=mx"));

  strictEqual(
    rechargeDestinationUrl("9", "OXXO", "?utm_source=fb&utm_campaign=mx"),
    "/local?p=9&utm_source=fb&utm_campaign=mx",
  );
  strictEqual(
    rechargeDestinationUrl("19", "SPEI", "?utm_source=fb"),
    "/local?p=19&utm_source=fb",
  );
});
