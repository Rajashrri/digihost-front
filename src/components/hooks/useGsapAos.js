import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function useGsapAos(routeKey) {
  useLayoutEffect(() => {
    const elements = gsap.utils.toArray("[data-gsap]");
    if (!elements.length) return undefined;

    const ctx = gsap.context(() => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(elements, { clearProps: "all" });
        return;
      }

      elements.forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 60,
          duration: 0.8,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            toggleActions: "play none none none",
            once: true,
          },
        });
      });
    });

    // Recalculate after this route's DOM has committed.
    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger && !trigger.trigger.isConnected) trigger.kill();
      });
    };
  }, [routeKey]);
}
