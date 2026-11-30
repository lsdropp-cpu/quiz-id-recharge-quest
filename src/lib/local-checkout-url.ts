// Builds the in-app /local checkout URL for a recharge pack, keeping the
// campaign parameters that attribute the sale.
import { rechargePackages, type RechargeKey } from "./recharge-packages";
import { usdShopifyCheckoutUrl } from "./shopify-checkout";
import { resolveTracking, TRACKING_KEYS } from "./tracking";
import { LOCAL_METHODS, type LocalMethodId } from "./xpag";

export type RechargePaymentChoice = LocalMethodId | "CARD_WALLET";

export function localCheckoutUrl(key: string, search = "", method?: LocalMethodId): string | null {
  const pack: RechargeKey | undefined = rechargePackages.find((p) => p.key === key)?.key;
  if (!pack) return null;

  const params = new URLSearchParams();
  params.set("p", pack);
  if (method && LOCAL_METHODS.some((m) => m.id === method && !m.disabled)) {
    params.set("m", method);
  }

  const tracking = resolveTracking(search);
  for (const key of TRACKING_KEYS) {
    const value = tracking[key];
    if (value) params.set(key, value);
  }

  return `/local?${params.toString()}`;
}

export function rechargeDestinationUrl(
  key: RechargeKey,
  choice: RechargePaymentChoice,
  search = "",
): string | null {
  if (choice === "CARD_WALLET") {
    return usdShopifyCheckoutUrl(key, search);
  }
  return localCheckoutUrl(key, search);
}
