export const ATTR_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id",
  "gclid", "gbraid", "wbraid", "msclkid", "fbclid",
  "campaignid", "adgroupid", "keyword", "matchtype", "device", "network", "creative",
  "loc_physical_ms", "loc_interest_ms",
  "vt_keyword", "vt_campaign", "vt_adgroup", "vt_loc_interest", "vt_physical", "vt_matchtype", "vt_network", "vt_placement",
] as const;
export type AttrKey = (typeof ATTR_KEYS)[number];
