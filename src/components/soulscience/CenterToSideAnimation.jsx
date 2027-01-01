
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import hand from "./../../assets/soulscience/hand.png";

import { queueRefresh } from './scrollUtils';

gsap.registerPlugin(ScrollTrigger);

const CenterToSideAnimation = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const contentaaRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop only
    mm.add("(min-width: 991px)", () => {

      const ctx = gsap.context(() => {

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
          },
        });

        tl.to(contentRef.current, {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power2.out",
        });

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

        tl.to(
          contentaaRef.current,
          {
            duration: 2,
            marginLeft: "0",
            ease: "power3.inOut",
          },
          "<"
        );

      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile: animation completely disabled
    mm.add("(max-width: 767px)", () => {
      gsap.set(
        [contentRef.current, imageRef.current, contentaaRef.current],
        {
          clearProps: "all",
        }
      );
    });

    queueRefresh();

        return () => mm.revert();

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

          <a href="/contact" ref={contentaaRef}>
            Book Your Soul Check
          </a>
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
