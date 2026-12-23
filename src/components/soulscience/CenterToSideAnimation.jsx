import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import hand from "./../../assets/soulscience/hand.png";
// import "./CenterToSideAnimation.css";

gsap.registerPlugin(ScrollTrigger);

const CenterToSideAnimation = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current || !contentRef.current || !imageRef.current) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: scroll-controlled, pinned animation
      mm.add("(min-width: 992px)", () => {
        gsap.set(contentRef.current, {
          autoAlpha: 0,
          y: 35,
          xPercent: 0,
          willChange: "transform, opacity",
        });

        // Keep vertical centering in GSAP so its transform does not
        // conflict with the horizontal slide animation.
        gsap.set(imageRef.current, {
          autoAlpha: 0,
          x: 160,
          yPercent: -50,
          willChange: "transform, opacity",
        });

        const timeline = gsap.timeline({
          defaults: { ease: "power3.inOut" },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=1500",
            scrub: 1.2,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        });

        // 1. Content fades in while centered.
        timeline.to(contentRef.current, {
          autoAlpha: 1,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
        });

        // 2. Image enters while the content moves to the left.
        timeline.to(
          imageRef.current,
          {
            autoAlpha: 1,
            x: 0,
            duration: 2,
            ease: "power3.out",
          },
          "+=0.2"
        );

        timeline.to(
          contentRef.current,
          {
            xPercent: -55,
            duration: 2,
            ease: "power3.inOut",
          },
          "<"
        );

        // text-align is a discrete CSS property, not smoothly interpolated.
        // Switch it at the beginning of the shared movement.
        timeline.set(contentRef.current, { textAlign: "left" }, "<");

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      // Tablet/mobile: show the final content without pinning.
      mm.add("(max-width: 991px)", () => {
        gsap.set(contentRef.current, {
          clearProps: "all",
          autoAlpha: 1,
          x: 0,
          y: 0,
        });

        gsap.set(imageRef.current, {
          clearProps: "all",
          autoAlpha: 1,
          x: 0,
          y: 0,
        });
      });

      return () => mm.revert();
    }, sectionRef);

    // Refresh after images/layout have had a chance to size themselves.
    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      ctx.revert();
    };
  }, []);

  return (
    <section className="center-side-section" ref={sectionRef}>
      <div className="center-side-container">
        <div className="center-side-content" ref={contentRef}>
          <h2>Ready to build a brand with Soul. Science. Scale.?</h2>

          <p>
            Let’s understand your brand’s emotional truth, behavioral
            triggers, and scale potential — in one short conversation.
          </p>
        </div>

        <div className="center-side-image" ref={imageRef}>
          <img src={hand} alt="Marketing transformation" />
        </div>
      </div>
    </section>
  );
};

export default CenterToSideAnimation;
