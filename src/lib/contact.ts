/**
 * The shop's WhatsApp number: every order goes through it. The variable has two
 * names because local `.env` files and the Vercel project use different ones.
 * `next.config.mjs` fails production builds when both are missing, so there is
 * deliberately no placeholder fallback here.
 */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_PHONE_NUMBER || process.env.NEXT_PUBLIC_NUMBER || "";
