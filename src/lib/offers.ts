/**
 * CURRENT OFFERS
 * --------------
 * Leave OFFERS empty when nothing is running — the site handles that by itself:
 * the "Offers" link disappears from the menu, the page drops out of the sitemap,
 * and anyone who lands on /offers sees a tidy "nothing right now" block with a
 * link to enquire, not a broken page.
 *
 * To publish an offer, add an entry below and redeploy. To pull one, delete it
 * (or set validTo to a past date — expired offers hide themselves automatically).
 *
 * Example:
 *
 *   {
 *     slug: "january-basalt-benefits",
 *     title: "Benefits up to ₹65,000 on Basalt X",
 *     models: ["basalt-x"],
 *     headline: "₹65,000",
 *     headlineLabel: "total benefits",
 *     summary: "Cash discount, exchange bonus and corporate benefit combined.",
 *     terms: [
 *       "Applicable on select variants and colours, subject to stock.",
 *       "Exchange bonus requires a car registered in the buyer's name.",
 *     ],
 *     validFrom: "2027-01-01",
 *     validTo:   "2027-01-31",
 *   },
 */

export type Offer = {
  slug: string;
  title: string;
  /** Model slugs this applies to. Empty means it applies across the range. */
  models: string[];
  /** The big number, e.g. "₹65,000" or "6.99%". */
  headline: string;
  /** What the number means, e.g. "total benefits". */
  headlineLabel: string;
  summary: string;
  terms: string[];
  /** ISO dates, YYYY-MM-DD. */
  validFrom: string;
  validTo: string;
};

export const OFFERS: Offer[] = [];

/** Offers still inside their validity window, newest first. */
export function activeOffers(now: Date = new Date()): Offer[] {
  const today = now.toISOString().slice(0, 10);
  return OFFERS.filter((o) => o.validFrom <= today && o.validTo >= today).sort(
    (a, b) => (a.validTo < b.validTo ? -1 : 1)
  );
}

export const HAS_OFFERS = OFFERS.length > 0;
