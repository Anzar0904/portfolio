const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portfolio-campus8.vercel.app");

export const siteUrl = new URL(configuredSiteUrl).origin;
export const profileDescription =
  "AI/ML Engineer & Full-Stack Developer from Lucknow, India building end-to-end systems including VeriPay, Pulso, and AIOS, from machine learning to backend services and React interfaces.";
