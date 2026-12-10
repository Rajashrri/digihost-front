import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function usePortfolioGsapAos(rootRef) {
  useEffect(() => {
    const root = rootRef?.current;
    if (!root) return undefined;

    let cancelled = false;
    let animationFrame = 0;
    let refreshFrame = 0;
    let context;

    const refreshLayout = () => {
      if (cancelled) return;
      cancelAnimationFrame(refreshFrame);
      refreshFrame = requestAnimationFrame(() => {
        if (!cancelled) ScrollTrigger.refresh(true);
      });
    };

    const handleAssetReady = (event) => {
      const tag = event.target?.tagName;
      if (tag === "IMG" || tag === "VIDEO") refreshLayout();
    };

    const initialize = async () => {
      try {
        const fontReady = document.fonts?.ready || Promise.resolve();
        const loadedImages = Array.from(root.querySelectorAll("img"))
          .filter((img) => img.complete && img.naturalWidth > 0 && typeof img.decode === "function")
          .map((img) => img.decode().catch(() => undefined));
        await Promise.all([fontReady, ...loadedImages]);
      } catch {
        // Continue if an image or font fails to load.
      }

      if (cancelled || !root.isConnected) return;

      const elements = root.querySelectorAll("[data-gsap]");
      context = gsap.context(() => {
        elements.forEach((element) => {
          gsap.from(element, {
            opacity: 0,
            y: 100,
            duration: 1,
            immediateRender: false,
            scrollTrigger: {
              trigger: element,
              start: "top bottom",
              toggleActions: "play none none none",
            },
          });
        });
      }, root);

      refreshLayout();
    };

    root.addEventListener("load", handleAssetReady, true);
    root.addEventListener("loadedmetadata", handleAssetReady, true);
    root.addEventListener("loadeddata", handleAssetReady, true);

    animationFrame = requestAnimationFrame(() => {
      animationFrame = requestAnimationFrame(initialize);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(animationFrame);
      cancelAnimationFrame(refreshFrame);
      root.removeEventListener("load", handleAssetReady, true);
      root.removeEventListener("loadedmetadata", handleAssetReady, true);
      root.removeEventListener("loadeddata", handleAssetReady, true);
      context?.revert();
    };
  }, [rootRef]);
}
