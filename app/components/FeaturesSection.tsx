"use client";

import { useState, useEffect } from "react";
import { useStaggeredEntrance } from "../hooks/useStaggeredEntrance";

const FEATURES = [
  {
    icon: "/icons/arrow-path.svg",
    iconAria: "Automated pipeline cycle icon",
    title: "Automated Pipelines",
    description:
      "Build, schedule, and monitor ETL pipelines with zero manual intervention. AI adapts to schema changes on the fly.",
    colSpan: "features-bento-span-2", // Bento span
  },
  {
    icon: "/icons/chart-pie.svg",
    iconAria: "Real-time analytics chart icon",
    title: "Real-Time Analytics",
    description:
      "Stream data into live dashboards. Detect anomalies, surface trends, and trigger alerts — all in milliseconds.",
    colSpan: "features-bento-span-1",
  },
  {
    icon: "/icons/link-solid.svg",
    iconAria: "Universal data connector icon",
    title: "Universal Connectors",
    description:
      "Connect 200+ data sources out of the box. Databases, APIs, SaaS platforms, and flat files — unified in one place.",
    colSpan: "features-bento-span-1",
  },
  {
    icon: "/icons/cog-8-tooth.svg",
    iconAria: "Smart orchestration gear icon",
    title: "Smart Orchestration",
    description:
      "Dependency-aware scheduling with intelligent retry logic. Your pipelines self-heal before you even notice.",
    colSpan: "features-bento-span-1",
  },
  {
    icon: "/icons/arrow-trending-up.svg",
    iconAria: "Predictive insights trend icon",
    title: "Predictive Insights",
    description:
      "Built-in ML models that forecast trends, detect outliers, and recommend optimizations — trained on your data.",
    colSpan: "features-bento-span-1",
  },
  {
    icon: "/icons/cube-16-solid.svg",
    iconAria: "Data governance cube icon",
    title: "Data Governance",
    description:
      "End-to-end lineage tracking, role-based access control, and compliance-ready audit trails.",
    colSpan: "features-bento-span-2", // Bento span
  },
];

export default function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);
  const staggeredRefs = useStaggeredEntrance();

  
  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    
    // Initial check
    setIsDesktop(mediaQuery.matches);
    // If we mount on desktop without hovering, ensure no accordion is left open randomly
    // If we mount on mobile, leave them all closed (null)

    const handler = (e: MediaQueryListEvent) => {
      setIsDesktop(e.matches);
      
      // If moving from Desktop -> Mobile, the current hover state (activeIndex) 
      // remains set, naturally transferring context to the mobile accordion.
      
      // If moving from Mobile -> Desktop, the currently open accordion panel 
      // stays "active" briefly until mouse movement triggers onMouseLeave 
      // or onMouseEnter. This is acceptable gracefully.
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  
  const handleMouseEnter = (index: number) => {
    if (isDesktop) setActiveIndex(index);
  };

  const handleMouseLeave = () => {
    // We only clear hover state on desktop. 
    // On mobile, panels stay open until clicked again.
    if (isDesktop) setActiveIndex(null);
  };

  const handleClick = (index: number) => {
    if (!isDesktop) {
      // Toggle accordion on mobile
      setActiveIndex(activeIndex === index ? null : index);
    }
  };

  return (
    <section id="features" className="layout-container py-16 sm:py-20 md:py-24">
      <header className="mb-10 sm:mb-14 lg:max-w-3xl">
        <p className="mb-3 font-heading text-xs font-semibold tracking-[0.15em] text-forsythia uppercase">
          Capabilities
        </p>
        <h2 className="font-heading font-bold tracking-tight">
          Everything you need to <span className="gradient-text">automate data</span>
        </h2>
        <p className="mt-4 font-body text-sm leading-relaxed text-mystic-mint/55 sm:text-base">
          From ingestion to insight — a single platform that replaces your entire modern data stack.
        </p>
      </header>

      <ul className="features-bento-grid">
        {FEATURES.map((feature, idx) => {
          const isActive = activeIndex === idx;

          return (
            <li
              key={feature.title}
              ref={(el) => {
                staggeredRefs.current[idx] = el;
              }}
              style={{ opacity: 0 }} // Prevent FOUC before WAAPI kicks in
              className={`features-card ${feature.colSpan} ${isActive ? "is-active" : ""}`}
              onMouseEnter={() => handleMouseEnter(idx)}
              onMouseLeave={handleMouseLeave}
              onClick={() => handleClick(idx)}
            >
              <div className="features-card-header">
                <span className="icon-container mb-0 h-11 w-11 sm:mb-5 sm:h-12 sm:w-12">
                  <img
                    src={feature.icon}
                    alt=""
                    aria-label={feature.iconAria}
                    role="img"
                    width={22}
                    height={22}
                  />
                </span>
                
                <h3 className="flex-1 font-heading text-base font-bold sm:flex-none sm:text-lg">
                  {feature.title}
                </h3>

                {/* Mobile Accordion Chevron */}
                <span className="features-chevron md:hidden">
                  <img
                    src="/icons/chevron-down.svg"
                    alt=""
                    aria-hidden="true"
                    width={16}
                    height={16}
                  />
                </span>
              </div>

              {/* Accordion Body (Mobile) / Card Body (Desktop) */}
              <div className="features-card-body" aria-expanded={isActive || isDesktop}>
                <div className="features-card-body-inner">
                  <p className="font-body text-sm leading-relaxed text-mystic-mint/55">
                    {feature.description}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
