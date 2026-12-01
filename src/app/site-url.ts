const origin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
export const siteUrl = origin ? new URL(origin).origin : undefined;
