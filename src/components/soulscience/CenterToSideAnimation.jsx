
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import hand from "./../../assets/soulscience/hand.png";

gsap.registerPlugin(ScrollTrigger);

const CenterToSideAnimation = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const centersidecontainer = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=1800",
          scrub: 1,
          pin: true,
          anticipatePin: 1,
        },
      });

      // Initial content fade-in at center
      tl.fromTo(
        contentRef.current,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power2.out",
        }
      );

      // Image slides in + content moves left
      tl.to(
        imageRef.current,
        {
          x: 0,
          opacity: 1,
          duration: 2,
          ease: "power3.inOut",
        },
        "+=0.3"
      );

      tl.to(
        contentRef.current,
        {
          x: '-50%',
          duration: 2,
          ease: "power3.inOut",
        },
        "<"
      );

      // Content alignment change
      tl.to(
        contentRef.current,
        {
          textAlign: "left",
          duration: 0.1,
        },
        "<"
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="center-side-section"
      ref={sectionRef}
    >
      <div
        className="center-side-container"
        ref={centersidecontainer}
      >
        <div
          className="center-side-content"
          ref={contentRef}
        >
          <h2>
            Ready to build a brand with Soul. Science. Scale.?
          </h2>

          <p>
            Let’s understand your brand’s emotional truth,
            behavioral triggers, and scale potential — in
            one short conversation.
          </p>
        </div>

        <div
          className="center-side-image"
          ref={imageRef}
        >
          <img
            src={hand}
            alt="Marketing transformation"
          />
        </div>
      </div>
    </section>
  );
};

export default CenterToSideAnimation;
