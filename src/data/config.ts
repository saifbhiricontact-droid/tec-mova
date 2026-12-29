/**
 * Everything the business must confirm lives here.
 * Leave a value empty and the site shows a labelled placeholder instead of guessing.
 */
export const config = {
  /** While true: prices are marked as demo, checkout does not place orders, pages are noindex. */
  demo: true,
  /** fr or en */
  defaultLang: 'fr' as const,
  /** WhatsApp number in international format, digits only, e.g. 216XXXXXXXX */
  whatsapp: '',
  email: '',
  address: '',
  openingHours: '',
  /** Delivery fee in TND; null = not confirmed */
  deliveryFee: null as number | null,
  /** e.g. { en: '…', fr: '…', ar: '…' }; null = not confirmed */
  deliveryTime: null as Record<'en' | 'fr' | 'ar', string> | null,
  returnsPolicy: null as Record<'en' | 'fr' | 'ar', string> | null,
  /**
   * The sale. Every product with a `was` price takes part.
   * When endsAt passes, the countdown disappears and those products return to their `was` price.
   * Set endsAt to '' for no sale countdown. SAMPLE DATE: confirm before launch.
   */
  sale: { endsAt: '2027-01-10T23:59:59+01:00' },
  /** Payment options offered at checkout; confirmed: false shows a "to confirm" tag */
  payments: [
    { id: 'cod', confirmed: false },
    { id: 'card', confirmed: false },
    { id: 'wallet', confirmed: false },
  ] as const,
};
