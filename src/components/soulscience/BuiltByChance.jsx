
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import { pinVars, queueRefresh } from './scrollUtils';

import Words from './Words';

gsap.registerPlugin(ScrollTrigger);

const BuiltByChance = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      const heading = sectionRef.current.querySelector(
        ".built-by-chance-content h2"
      );
      const para = sectionRef.current.querySelector(
        ".built-by-chance-content p"
      );
      const btn1 = sectionRef.current.querySelector(
        ".built-by-chance-buttons"
      );

      const wordElements = heading.querySelectorAll(".built-word");

      // Initial state
      gsap.set(wordElements, {
        opacity: 0,
        y: 40,
      });
      gsap.set(para, {
        opacity: 0,
        y: 40,
      });
      gsap.set(btn1, {
        opacity: 0,
        y: 40,
      });

      // Timeline with ScrollTrigger
      const tl = gsap.timeline({
        scrollTrigger: pinVars(sectionRef.current, { start: 'top top', end: '+=1800' }),
            });

      // Reveal words one by one
      tl.to(wordElements, {
        opacity: 1,
        y: 0,
        duration: 5,
        stagger: 0.5,
        ease: "none",
      }),
      tl.to(para, {
        opacity: 1,
        y: 0,
        duration: 2,
        stagger: 0.5,
        ease: "none",
      });
      tl.to(btn1, {
        opacity: 1,
        y: 0,
        duration: 2,
        stagger: 0.5,
        ease: "none",
      });

    }, sectionRef);

        queueRefresh();

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div className="built-by-chance" ref={sectionRef}>
      <div className="built-by-chance-content">

        <h2>
          <Words className="built-word" text="Brands aren’t built by chance. They’re built by clarity." />
        </h2>

        <p>
          At DiigiiHost, we build brands through a three interconnected
          systems that blends emotional truth, behavioral science,
          and performance-driven scale.
        </p>

        <div className="built-by-chance-buttons">
          <a href="#SOUL" className="built-by-chance-button">
            Soul
          </a>

          <a href="#SCIENCE" className="built-by-chance-button">
            Science
          </a>

          <a href="#SCALE" className="built-by-chance-button">
            Scale
          </a>
        </div>

      </div>
    </div>
  );
};

export default BuiltByChance;
