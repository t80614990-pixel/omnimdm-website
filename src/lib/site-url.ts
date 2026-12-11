const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://omnimdm.com";

export const siteUrl = new URL(
  configuredUrl.endsWith("/") ? configuredUrl : `${configuredUrl}/`,
);
