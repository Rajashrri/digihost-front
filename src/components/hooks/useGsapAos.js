import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import AOS from "aos";

gsap.registerPlugin(ScrollTrigger);

// Re-run route animations only after React has committed the new page and
// its layout-critical assets have had a chance to load/decode.
export default function useGsapAos(routeKey) {
  useEffect(() => {
    let cancelled = false;
    let frameOne = 0;
    let frameTwo = 0;
    let refreshFrame = 0;
    let ctx;

    const refreshLayout = () => {
      if (cancelled) return;
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        if (cancelled) return;
        AOS.refreshHard();
        ScrollTrigger.refresh(true);
      });
    };

    const onAssetLoad = (event) => {
      if (event.target?.tagName === "IMG" || event.target?.tagName === "VIDEO") {
        refreshLayout();
      }
    };

    const initialize = async () => {
      // Wait for web fonts and images that are already in the DOM. Lazy images
      // are handled by the capturing load listener below.
      const fontReady = document.fonts?.ready || Promise.resolve();
      const imageReady = Array.from(document.images)
        .filter((img) => img.complete && img.naturalWidth > 0 && img.decode)
        .map((img) => img.decode().catch(() => undefined));

      await Promise.all([fontReady, ...imageReady]);
      if (cancelled) return;

      const elements = gsap.utils.toArray("[data-gsap]");
      ctx = gsap.context(() => {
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
              start: "top bottom",
              toggleActions: "play none none none",
              once: true,
            },
          });
        });
      });

      refreshLayout();
    };

    document.addEventListener("load", onAssetLoad, true);
    document.addEventListener("loadedmetadata", onAssetLoad, true);

    // Two frames ensure the new route's DOM/styles have painted before measuring.
    frameOne = requestAnimationFrame(() => {
      frameTwo = requestAnimationFrame(initialize);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frameOne);
      cancelAnimationFrame(frameTwo);
      cancelAnimationFrame(refreshFrame);
      document.removeEventListener("load", onAssetLoad, true);
      document.removeEventListener("loadedmetadata", onAssetLoad, true);
      ctx?.revert();
      // Remove triggers whose elements belonged to the page just unmounted.
      ScrollTrigger.getAll().forEach((trigger) => {
        if (trigger.trigger && !trigger.trigger.isConnected) trigger.kill();
      });
    };
  }, [routeKey]);
}
