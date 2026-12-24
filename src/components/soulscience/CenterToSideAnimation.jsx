
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import hand from "./../../assets/soulscience/hand.png";

gsap.registerPlugin(ScrollTrigger);

const CenterToSideAnimation = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Initial positions
      gsap.set(contentRef.current, {
        opacity: 0,
        y: 40,
        x: 0,
      });

      gsap.set(imageRef.current, {
        opacity: 0,
        x: 180,
      });

      const tl = gsap.timeline({
        defaults: {
          ease: "power2.inOut",
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 0",
          end: "+=1800",
          scrub: 1.5,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        //  markers:true
        },
      });

      // Step 1: Center content fade in
      tl.to(contentRef.current, {
        opacity: 1,
        y: 0,
        duration: 1.5,
        ease: "power2.out",
      });

      // Step 2: Image and content move together
      tl.to(
        imageRef.current,
        {
          opacity: 1,
          x: 0,
          duration: 2,
          ease: "power3.out",
        },
        "+=0.3"
      );

      tl.to(
        contentRef.current,
        {
          x: "-50%",
          duration: 2,
           textAlign: "left",
          ease: "power3.inOut",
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
      <div className="center-side-container">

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
