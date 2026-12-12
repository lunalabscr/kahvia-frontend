/**
 * The shop's WhatsApp number: every order goes through it. It is public on the
 * site, so it lives here rather than only in an environment variable that can be
 * missing or out of date in one place. NEXT_PUBLIC_PHONE_NUMBER overrides it.
 *
 * Do not read NEXT_PUBLIC_NUMBER: the Vercel project defines it with a
 * different phone number.
 */
export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_PHONE_NUMBER || "+50662768078";
