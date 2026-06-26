"use client";

import { useRef, useCallback } from "react";

/* ════════════════════════════════════════════════════════════════════
   PRICING CONFIGURATION MATRIX
   
   Structure:
     PRICING_MATRIX[tierKey] → { base, features[], cta, popular? }
     CURRENCY_TARIFFS[currencyCode] → { symbol, rate (multiplier vs USD) }
   
   Annual pricing = monthly × 12 × (1 - ANNUAL_DISCOUNT)
   ════════════════════════════════════════════════════════════════════ */

const ANNUAL_DISCOUNT = 0.20; // flat 20% off

interface TierConfig {
  key: string;
  name: string;
  tagline: string;
  /** Base monthly rate in USD */
  baseMonthlyUSD: number;
  features: string[];
  cta: string;
  popular?: boolean;
}

interface CurrencyTariff {
  code: string;
  symbol: string;
  /** Conversion multiplier relative to 1 USD */
  rate: number;
  /** Locale for number formatting */
  locale: string;
}

const TIERS: TierConfig[] = [
  {
    key: "starter",
    name: "Starter",
    tagline: "For small teams getting started",
    baseMonthlyUSD: 29,
    features: [
      "5 data pipelines",
      "10 connectors",
      "100k rows / month",
      "Community support",
      "Basic dashboards",
    ],
    cta: "Start Free",
  },
  {
    key: "pro",
    name: "Pro",
    tagline: "For scaling data teams",
    baseMonthlyUSD: 79,
    features: [
      "Unlimited pipelines",
      "50+ connectors",
      "10M rows / month",
      "Priority support",
      "Advanced analytics",
      "Team collaboration",
      "Custom alerts",
    ],
    cta: "Start Trial",
    popular: true,
  },
  {
    key: "enterprise",
    name: "Enterprise",
    tagline: "For mission-critical workloads",
    baseMonthlyUSD: 199,
    features: [
      "Everything in Pro",
      "200+ connectors",
      "Unlimited rows",
      "Dedicated CSM",
      "SSO & RBAC",
      "SLA guarantee",
      "On-premise option",
      "Custom integrations",
    ],
    cta: "Contact Sales",
  },
];

const CURRENCIES: CurrencyTariff[] = [
  { code: "USD", symbol: "$", rate: 1, locale: "en-US" },
  { code: "INR", symbol: "₹", rate: 83.5, locale: "en-IN" },
  { code: "EUR", symbol: "€", rate: 0.92, locale: "de-DE" },
];

function computePrice(
  baseMonthlyUSD: number,
  currencyRate: number,
  isAnnual: boolean
): number {
  const monthly = baseMonthlyUSD * currencyRate;
  if (isAnnual) {
    return Math.round(monthly * (1 - ANNUAL_DISCOUNT));
  }
  return Math.round(monthly);
}

function formatPrice(amount: number, locale: string): string {
  return new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(amount);
}

/* ════════════════════════════════════════════════════════════════════
   PRICING SECTION COMPONENT
   
   CRITICAL: No useState for pricing values. Toggle/dropdown changes
   use useRef to directly mutate DOM text nodes — zero re-renders of
   the parent or sibling layout blocks.
   ════════════════════════════════════════════════════════════════════ */

export default function PricingSection() {
  // Price display refs: one per tier
  const priceRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);
  // Currency symbol refs: one per tier
  const symbolRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);
  // Billing period label refs: one per tier
  const periodRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);
  // Annual savings badge refs: one per tier
  const savingsRefs = useRef<(HTMLSpanElement | null)[]>([null, null, null]);
  // Toggle indicator ref
  const toggleIndicatorRef = useRef<HTMLSpanElement | null>(null);
  // Toggle label refs
  const monthlyLabelRef = useRef<HTMLSpanElement | null>(null);
  const annualLabelRef = useRef<HTMLSpanElement | null>(null);

  const currentCurrency = useRef<number>(0); // index into CURRENCIES
  const currentBilling = useRef<"monthly" | "annual">("monthly");

  const updatePrices = useCallback(() => {
    const currency = CURRENCIES[currentCurrency.current];
    const isAnnual = currentBilling.current === "annual";

    TIERS.forEach((tier, i) => {
      const price = computePrice(tier.baseMonthlyUSD, currency.rate, isAnnual);

      // Mutate price text
      if (priceRefs.current[i]) {
        priceRefs.current[i]!.textContent = formatPrice(price, currency.locale);
      }
      // Mutate currency symbol
      if (symbolRefs.current[i]) {
        symbolRefs.current[i]!.textContent = currency.symbol;
      }
      // Mutate period label
      if (periodRefs.current[i]) {
        periodRefs.current[i]!.textContent = isAnnual ? "/mo, billed annually" : "/month";
      }
      // Mutate savings badge visibility & text
      if (savingsRefs.current[i]) {
        if (isAnnual) {
          const monthlyPrice = computePrice(tier.baseMonthlyUSD, currency.rate, false);
          const annualTotal = price * 12;
          const monthlyTotal = monthlyPrice * 12;
          const saved = monthlyTotal - annualTotal;
          savingsRefs.current[i]!.textContent = `Save ${currency.symbol}${formatPrice(saved, currency.locale)}/yr`;
          savingsRefs.current[i]!.style.opacity = "1";
          savingsRefs.current[i]!.style.maxHeight = "2rem";
        } else {
          savingsRefs.current[i]!.style.opacity = "0";
          savingsRefs.current[i]!.style.maxHeight = "0";
        }
      }
    });
  }, []);

  const handleBillingToggle = useCallback(
    (billing: "monthly" | "annual") => {
      currentBilling.current = billing;

      // Move toggle indicator
      if (toggleIndicatorRef.current) {
        toggleIndicatorRef.current.style.transform =
          billing === "annual" ? "translateX(100%)" : "translateX(0)";
      }
      // Update label styles
      if (monthlyLabelRef.current && annualLabelRef.current) {
        monthlyLabelRef.current.style.color =
          billing === "monthly" ? "var(--color-oceanic-noir)" : "var(--color-mystic-mint)";
        annualLabelRef.current.style.color =
          billing === "annual" ? "var(--color-oceanic-noir)" : "var(--color-mystic-mint)";
      }

      updatePrices();
    },
    [updatePrices]
  );

  const handleCurrencyChange = useCallback(
    (e: React.ChangeEvent<HTMLSelectElement>) => {
      currentCurrency.current = CURRENCIES.findIndex(
        (c) => c.code === e.target.value
      );
      updatePrices();
    },
    [updatePrices]
  );

  const initialCurrency = CURRENCIES[0];
  const isInitiallyAnnual = false;

  return (
    <section id="pricing" className="layout-container py-16 sm:py-20 md:py-24">
      {}
      <header className="mb-10 text-center sm:mb-14">
        <p className="mb-3 font-heading text-xs font-semibold tracking-[0.15em] text-forsythia uppercase">
          Pricing
        </p>
        <h2 className="font-heading font-bold tracking-tight">
          Simple, transparent{" "}
          <span className="gradient-text">pricing</span>
        </h2>
        <p className="mx-auto mt-4 max-w-lg font-body text-sm leading-relaxed text-mystic-mint/50 sm:text-base">
          Choose the plan that fits your data needs. Scale up anytime —
          no hidden fees, no surprises.
        </p>
      </header>

      {}
      <nav
        className="mx-auto mb-10 flex flex-col items-center gap-4 sm:mb-14 sm:flex-row sm:justify-center sm:gap-6"
        aria-label="Pricing controls"
      >
        {/* Billing toggle */}
        <fieldset
          className="pricing-toggle-track"
          role="radiogroup"
          aria-label="Billing cycle"
        >
          <span
            ref={toggleIndicatorRef}
            className="pricing-toggle-indicator"
            aria-hidden="true"
          />
          <button
            type="button"
            role="radio"
            aria-checked={true}
            id="billing-monthly"
            onClick={() => handleBillingToggle("monthly")}
            className="pricing-toggle-btn"
          >
            <span
              ref={monthlyLabelRef}
              style={{ color: "var(--color-oceanic-noir)" }}
            >
              Monthly
            </span>
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={false}
            id="billing-annual"
            onClick={() => handleBillingToggle("annual")}
            className="pricing-toggle-btn"
          >
            <span
              ref={annualLabelRef}
              style={{ color: "var(--color-mystic-mint)" }}
            >
              Annual
            </span>
            <span className="pricing-discount-chip">−20%</span>
          </button>
        </fieldset>

        {/* Currency dropdown */}
        <label className="pricing-currency-select" htmlFor="currency-select">
          <img
            src="/icons/search.svg"
            alt=""
            aria-hidden="true"
            width={14}
            height={14}
            className="brightness-0 invert opacity-50"
          />
          <select
            id="currency-select"
            onChange={handleCurrencyChange}
            defaultValue="USD"
            aria-label="Select currency"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.symbol} {c.code}
              </option>
            ))}
          </select>
          <img
            src="/icons/chevron-down.svg"
            alt=""
            aria-hidden="true"
            width={14}
            height={14}
            className="brightness-0 invert opacity-50"
          />
        </label>
      </nav>

      {}
      <ul className="mx-auto grid max-w-5xl gap-5 sm:gap-6 lg:grid-cols-3">
        {TIERS.map((tier, index) => {
          const initialPrice = computePrice(
            tier.baseMonthlyUSD,
            initialCurrency.rate,
            isInitiallyAnnual
          );

          return (
            <li
              key={tier.key}
              id={`pricing-tier-${tier.key}`}
              className={`pricing-card ${tier.popular ? "pricing-card--popular" : ""}`}
            >
              {/* Popular badge */}
              {tier.popular && (
                <span className="pricing-popular-badge">Most Popular</span>
              )}

              {/* Tier header */}
              <header className="mb-6">
                <h3 className="font-heading text-lg font-bold sm:text-xl">
                  {tier.name}
                </h3>
                <p className="mt-1 font-body text-sm text-mystic-mint/50">
                  {tier.tagline}
                </p>
              </header>

              {/* Price display */}
              <figure className="mb-6" aria-label={`${tier.name} plan pricing`}>
                <p className="flex items-baseline gap-1">
                  <span
                    ref={(el) => { symbolRefs.current[index] = el; }}
                    className="font-heading text-lg font-semibold text-mystic-mint/60"
                  >
                    {initialCurrency.symbol}
                  </span>
                  <span
                    ref={(el) => { priceRefs.current[index] = el; }}
                    className="font-heading text-4xl font-extrabold tracking-tight sm:text-5xl"
                  >
                    {formatPrice(initialPrice, initialCurrency.locale)}
                  </span>
                </p>
                <span
                  ref={(el) => { periodRefs.current[index] = el; }}
                  className="mt-1 block font-body text-xs text-mystic-mint/40"
                >
                  /month
                </span>
                {/* Annual savings badge */}
                <span
                  ref={(el) => { savingsRefs.current[index] = el; }}
                  className="mt-2 block font-heading text-xs font-semibold text-forsythia overflow-hidden"
                  style={{ opacity: 0, maxHeight: 0, transition: "opacity 250ms ease, max-height 250ms ease" }}
                  aria-live="polite"
                >
                  &nbsp;
                </span>
              </figure>

              {/* Features list */}
              <ul className="mb-8 flex flex-col gap-2.5" role="list" aria-label={`${tier.name} features`}>
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 font-body text-sm text-mystic-mint/65"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="mt-0.5 flex-shrink-0 text-forsythia"
                      aria-hidden="true"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA button */}
              <a
                href="#get-started"
                className={`pricing-cta ${tier.popular ? "pricing-cta--popular" : ""}`}
                id={`pricing-cta-${tier.key}`}
              >
                {tier.cta}
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
