import PricingSection from "./components/PricingSection";
import FeaturesSection from "./components/FeaturesSection";
import HeroCanvas from "./components/HeroCanvas";

export default function HomePage() {
  return (
    <>
      <section id="hero" className="hero-section">
        {}
        <div aria-hidden="true" className="hero-gradient-mesh" />
        <div aria-hidden="true" className="hero-radial-burst" />

        {}
        <HeroCanvas />

        {}
        <img
          src="/icons/chart-pie.svg"
          alt=""
          aria-label="Analytics chart icon"
          role="img"
          width={48}
          height={48}
          className="hero-float-icon"
          style={{
            top: "12%",
            left: "8%",
            "--float-duration": "7s",
            "--float-y": "-14px",
            "--float-rotate-start": "-8deg",
            "--float-rotate-end": "4deg",
          } as React.CSSProperties}
        />
        <img
          src="/icons/cog-8-tooth.svg"
          alt=""
          aria-label="Configuration gear icon"
          role="img"
          width={40}
          height={40}
          className="hero-float-icon"
          style={{
            top: "18%",
            right: "10%",
            "--float-duration": "8s",
            "--float-y": "-10px",
            "--float-rotate-start": "5deg",
            "--float-rotate-end": "-6deg",
            animationDelay: "1s",
          } as React.CSSProperties}
        />
        <img
          src="/icons/arrow-path.svg"
          alt=""
          aria-label="Data pipeline cycle icon"
          role="img"
          width={36}
          height={36}
          className="hero-float-icon"
          style={{
            bottom: "18%",
            left: "12%",
            "--float-duration": "6s",
            "--float-y": "-16px",
            "--float-rotate-start": "3deg",
            "--float-rotate-end": "-3deg",
            animationDelay: "2s",
          } as React.CSSProperties}
        />
        <img
          src="/icons/arrow-trending-up.svg"
          alt=""
          aria-label="Growth trend indicator"
          role="img"
          width={44}
          height={44}
          className="hero-float-icon"
          style={{
            bottom: "22%",
            right: "8%",
            "--float-duration": "9s",
            "--float-y": "-12px",
            "--float-rotate-start": "-4deg",
            "--float-rotate-end": "6deg",
            animationDelay: "0.5s",
          } as React.CSSProperties}
        />
        <img
          src="/icons/link-solid.svg"
          alt=""
          aria-label="Data connector link icon"
          role="img"
          width={32}
          height={32}
          className="hero-float-icon hidden sm:block"
          style={{
            top: "40%",
            left: "4%",
            "--float-duration": "10s",
            "--float-y": "-8px",
            "--float-rotate-start": "0deg",
            "--float-rotate-end": "8deg",
            animationDelay: "3s",
          } as React.CSSProperties}
        />
        <img
          src="/icons/search.svg"
          alt=""
          aria-label="Data search and discovery icon"
          role="img"
          width={28}
          height={28}
          className="hero-float-icon hidden md:block"
          style={{
            top: "55%",
            right: "5%",
            "--float-duration": "7.5s",
            "--float-y": "-10px",
            "--float-rotate-start": "2deg",
            "--float-rotate-end": "-5deg",
            animationDelay: "1.5s",
          } as React.CSSProperties}
        />

        {}
        <div className="relative z-10 flex flex-col items-center">
          {/* Badge */}
          <p className="hero-badge animate-fade-in">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-forsythia animate-pulse" />
            Now in Public Beta
          </p>

          {/* Headline */}
          <h1 className="animate-fade-in-up delay-100 mt-6 max-w-[20ch] font-heading font-extrabold tracking-tight sm:max-w-[22ch]">
            Automate Your Data.{" "}
            <span className="gradient-text">Accelerate Insight.</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up delay-300 mt-5 max-w-xl font-body text-base leading-relaxed text-mystic-mint/65 sm:mt-6 sm:text-lg md:max-w-2xl md:text-xl">
            SHIVNODE transforms raw data into actionable intelligence —
            unify sources, orchestrate pipelines, and unlock real-time
            analytics with next-generation AI.
          </p>

          {/* CTA row */}
          <nav
            className="animate-fade-in-up delay-500 mt-8 flex flex-col items-center gap-3 sm:mt-10 sm:flex-row sm:gap-4"
            aria-label="Hero call-to-action"
          >
            <a href="#get-started" id="hero-cta-primary" className="hero-cta-primary">
              <img
                src="/icons/arrow-trending-up.svg"
                alt=""
                aria-hidden="true"
                width={16}
                height={16}
                className="brightness-0"
              />
              Start Free Trial
            </a>
            <a href="#features" id="hero-cta-secondary" className="hero-cta-secondary">
              See How It Works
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
                aria-label="Right arrow"
                role="img"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </a>
          </nav>

          {/* Metrics strip */}
          <aside
            className="animate-fade-in-up delay-700 mt-12 hero-metrics sm:mt-16"
            aria-label="Platform key metrics"
          >
            <figure className="hero-metric-item">
              <figcaption className="hero-metric-label">Data Sources</figcaption>
              <p className="hero-metric-value gradient-text">200+</p>
            </figure>
            <figure className="hero-metric-item">
              <figcaption className="hero-metric-label">Uptime SLA</figcaption>
              <p className="hero-metric-value text-arctic-powder">99.9%</p>
            </figure>
            <figure className="hero-metric-item">
              <figcaption className="hero-metric-label">Avg. Latency</figcaption>
              <p className="hero-metric-value text-arctic-powder">&lt;50ms</p>
            </figure>
          </aside>
        </div>

        {}
        <div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in delay-800"
          aria-hidden="true"
        >
          <span className="font-body text-[10px] uppercase tracking-[0.2em] text-mystic-mint/30">
            Scroll
          </span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-mystic-mint/30 animate-float"
            aria-label="Scroll down arrow"
            role="img"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </div>
      </section>

      <div className="section-divider" role="separator" aria-label="Section separator with link icon">
        <span className="section-divider-icon">
          <img
            src="/icons/link-solid.svg"
            alt=""
            aria-label="Connected data link"
            role="img"
            width={16}
            height={16}
          />
        </span>
      </div>

      <section
        id="social-proof"
        className="py-10 sm:py-12"
        aria-label="Companies that trust SHIVNODE"
      >
        <p className="mb-6 text-center font-body text-xs font-medium tracking-[0.15em] text-mystic-mint/35 uppercase">
          Trusted by data teams at
        </p>
        <ul className="layout-container flex flex-wrap items-center justify-center gap-x-8 gap-y-3 font-heading text-base font-semibold text-mystic-mint/15 sm:gap-x-12 sm:text-lg md:gap-x-16">
          <li>Acme Corp</li>
          <li>Globex</li>
          <li>Initech</li>
          <li>Umbrella</li>
          <li>Soylent</li>
        </ul>
      </section>

      <div className="section-divider" role="separator" aria-label="Section separator with analytics icon">
        <span className="section-divider-icon">
          <img
            src="/icons/chart-pie.svg"
            alt=""
            aria-label="Analytics pie chart"
            role="img"
            width={16}
            height={16}
          />
        </span>
      </div>

      <FeaturesSection />

      <div className="section-divider" role="separator" aria-label="Section separator with settings icon">
        <span className="section-divider-icon">
          <img
            src="/icons/cog-8-tooth.svg"
            alt=""
            aria-label="Configuration settings"
            role="img"
            width={16}
            height={16}
          />
        </span>
      </div>

      <PricingSection />

      <div className="section-divider" role="separator" aria-label="Section separator with trend icon">
        <span className="section-divider-icon">
          <img
            src="/icons/arrow-trending-up.svg"
            alt=""
            aria-label="Growth trend indicator"
            role="img"
            width={16}
            height={16}
          />
        </span>
      </div>

      <section
        id="get-started"
        className="relative overflow-hidden py-16 sm:py-20 md:py-24"
      >
        {/* Background gradient overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-forsythia/[0.03] via-transparent to-deep-saffron/[0.04]"
        />

        {/* Decorative SVGs */}
        <img
          src="/icons/arrow-path.svg"
          alt=""
          aria-label="Decorative cycle icon"
          role="img"
          width={64}
          height={64}
          className="pointer-events-none absolute top-8 left-8 opacity-[0.04] brightness-0 invert sm:top-12 sm:left-12"
        />
        <img
          src="/icons/chart-pie.svg"
          alt=""
          aria-label="Decorative analytics icon"
          role="img"
          width={80}
          height={80}
          className="pointer-events-none absolute bottom-8 right-8 opacity-[0.04] brightness-0 invert sm:bottom-12 sm:right-12"
        />

        <article className="layout-container relative text-center">
          <h2 className="font-heading font-bold tracking-tight">
            Ready to{" "}
            <span className="gradient-text">transform your data?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg font-body text-base text-mystic-mint/55 sm:text-lg">
            Join thousands of data teams that ship faster with SHIVNODE.
            Start your free trial today — no credit card required.
          </p>
          <a
            href="#signup"
            id="cta-bottom"
            className="animate-pulse-glow mt-10 inline-flex items-center gap-2 rounded-full bg-forsythia px-8 py-3.5 font-heading text-sm font-bold text-oceanic-noir shadow-lg shadow-forsythia/20 transition-all hover:bg-deep-saffron hover:shadow-deep-saffron/30 hover:scale-[1.02] active:scale-[0.98] sm:px-10 sm:py-4"
          >
            <img
              src="/icons/arrow-trending-up.svg"
              alt=""
              aria-hidden="true"
              width={16}
              height={16}
              className="brightness-0"
            />
            Get Started — It&apos;s Free
          </a>
        </article>
      </section>
    </>
  );
}
