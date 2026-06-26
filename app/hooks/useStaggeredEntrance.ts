import { useEffect, useRef } from "react";

interface StaggerConfig {
  duration?: number;
  easing?: string;
  staggerDelay?: number;
  translateY?: string;
}

export function useStaggeredEntrance({
  duration = 400,
  easing = "cubic-bezier(0.4, 0, 0.2, 1)",
  staggerDelay = 75,
  translateY = "20px",
}: StaggerConfig = {}) {
  // We use a ref array to store the nodes we want to animate
  const elementsRef = useRef<(HTMLElement | null)[]>([]);
  const hasAnimated = useRef(false);

  useEffect(() => {
    // If user prefers reduced motion, skip the WAAPI animation
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Filter out nulls in case some refs weren't assigned
    const nodes = elementsRef.current.filter((node): node is HTMLElement => node !== null);

    if (nodes.length === 0 || hasAnimated.current || prefersReducedMotion) {
      // If reduced motion or already animated, just ensure they are visible
      if (prefersReducedMotion && !hasAnimated.current) {
        nodes.forEach((node) => {
          node.style.opacity = "1";
          node.style.transform = "none";
        });
        hasAnimated.current = true;
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        // We only care if the first element (or the container) is intersecting
        const isIntersecting = entries.some((entry) => entry.isIntersecting);

        if (isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          
          nodes.forEach((node, index) => {
            // Use native Web Animations API (WAAPI)
            node.animate(
              [
                { opacity: 0, transform: `translateY(${translateY}) scale(0.95)` },
                { opacity: 1, transform: "translateY(0) scale(1)" },
              ],
              {
                duration,
                easing,
                delay: index * staggerDelay,
                fill: "forwards", // Keeps the final state (opacity 1)
              }
            );
          });

          // Cleanup observer once animation is triggered
          observer.disconnect();
        }
      },
      {
        threshold: 0.1, // Trigger when 10% of the element is visible
        rootMargin: "0px 0px -50px 0px", // Slightly before it fully enters viewport
      }
    );

    // Observe the first node as a proxy for the whole grid
    if (nodes[0]) {
      observer.observe(nodes[0]);
    }

    return () => {
      observer.disconnect();
    };
  }, [duration, easing, staggerDelay, translateY]);

  return elementsRef;
}
