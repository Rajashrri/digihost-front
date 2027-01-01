
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import hand from "./../../assets/soulscience/hand.png";
import { queueRefresh } from "./scrollUtils";
import Words from "./Words";

gsap.registerPlugin(ScrollTrigger);

const CenterToSideAnimation = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const contentaaRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    // Desktop only
    mm.add("(min-width: 991px)", () => {

      const ctx = gsap.context(() => {

        const headingWords = sectionRef.current.querySelectorAll(
          ".center-heading-word"
        );

        const paragraphWords = sectionRef.current.querySelectorAll(
          ".center-para-word"
        );

        // Initial states
        gsap.set(contentRef.current, {
          opacity: 0,
          y: 40,
          x: 0,
        });

        gsap.set(contentaaRef.current, {
          opacity: 0,
          y: 40,
          x: 0,
        });

        gsap.set(imageRef.current, {
          opacity: 0,
          x: 180,
        });

        gsap.set(paragraphWords, {
          opacity: 0,
          y: 40,
        });

        gsap.set(headingWords, {
          opacity: 0,
        });

        // Scroll Timeline
        const tl = gsap.timeline({
          defaults: {
            ease: "none",
          },

          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 0",
            end: "+=2600",
            scrub: 1.5,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Content reveal
        tl.to(contentRef.current, {
          opacity: 1,
          y: 0,
          duration: 1.5,
        });

        // Heading - word by word reveal
        tl.to(headingWords, {
          opacity: 1,
          duration: 5,
          stagger: 0.5,
          ease: "none",
        });

        // Paragraph - word by word reveal
        tl.to(paragraphWords, {
          opacity: 1,
          y: 0,
          duration: 5,
          stagger: 0.3,
          ease: "none",
        });

        // Button reveal
        tl.to(
          contentaaRef.current,
          {
            opacity: 1,
            y: 0,
            x: 0,
            duration: 2,
            ease: "power3.out",
          },
          "+=0.3"
        );

        // Image reveal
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

        // Content move to left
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

        // Button alignment
        tl.to(
          contentaaRef.current,
          {
            marginLeft: "0",
            duration: 2,
            ease: "power3.inOut",
          },
          "<"
        );

      }, sectionRef);

      return () => ctx.revert();
    });

    // Mobile animation disabled
    mm.add("(max-width: 767px)", () => {
      gsap.set(
        [
          contentRef.current,
          imageRef.current,
          contentaaRef.current,
        ],
        {
          clearProps: "all",
        }
      );

      const words = sectionRef.current.querySelectorAll(
        ".center-heading-word, .center-para-word"
      );

      gsap.set(words, {
        clearProps: "all",
      });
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
            <Words
              className="center-heading-word"
              text="Ready to build a brand with Soul. Science. Scale.?"
            />
          </h2>

          <p className="center-para-word">et’s understand your brand’s emotional truth, behavioral triggers, and scale potential — in one short conversation.
          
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
