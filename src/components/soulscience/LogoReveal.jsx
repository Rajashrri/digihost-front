
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import l1 from "./../../assets/logos/airithim.png";
import l2 from "./../../assets/logos/Akirhs.png";
import l3 from "./../../assets/logos/ccp.png";
import l4 from "./../../assets/logos/DrGaikwad.png";
import l5 from "./../../assets/logos/globus.png";
import l6 from "./../../assets/logos/Lanova.png";
import l7 from "./../../assets/logos/Loma.png";
import l8 from "./../../assets/logos/Lotus.png";
import l9 from "./../../assets/logos/NairCA.png";
import l10 from "./../../assets/logos/neostar.png";
import l11 from "./../../assets/logos/poojalad.png";
import l12 from "./../../assets/logos/Rbs.png";
import l13 from "./../../assets/logos/RDVIt.png";

gsap.registerPlugin(ScrollTrigger);

const LogoReveal = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {

      const centerText =
        sectionRef.current.querySelector(".centertext1");

      const logos = gsap.utils.toArray(
        ".brandlogo",
        sectionRef.current
      );

      // Responsive animation
      const mm = gsap.matchMedia();

      // DESKTOP ANIMATION
      mm.add("(min-width: 992px)", () => {

        gsap.set(centerText, {
          opacity: 0,
          scale: 0.8,
          transformOrigin: "center center",
        });

        gsap.set(logos, {
          opacity: 0,
          scale: 0.6,
          transformOrigin: "center center",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=250%",
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            markers: false,
            //  markers:true
          },
        });

        // Center text reveal
        tl.to(centerText, {
          opacity: 1,
          scale: 1,
          duration: 1.2,
          ease: "power2.out",
        });

        // All logos reveal randomly
        tl.to(
          logos,
          {
            opacity: 1,
            scale: 1,
            duration: 0.6,
            stagger: {
              each: 0.15,
              from: "random",
            },
            ease: "back.out(1.5)",
          },
          "-=0.2"
        );

        return () => {
          tl.scrollTrigger?.kill();
          tl.kill();
        };
      });

      // MOBILE / TABLET
      mm.add("(max-width: 991px)", () => {

        gsap.set([centerText, ...logos], {
          clearProps: "all",
          opacity: 1,
          scale: 1,
          y: 0,
        });

      });

      return () => mm.revert();

    }, sectionRef);

    // Refresh after layout is ready
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();

  }, []);

  return (
    <section className="logoreveal soa">
      <div className="logocontainer" ref={sectionRef}>

        <div className="centertext1">
          <h2>
            Together they create brands, <br />
            People remember before they compare.
          </h2>
        </div>

        <img src={l1} className="brandlogo logo1" alt="" />
        <img src={l2} className="brandlogo logo2" alt="" />
        <img src={l3} className="brandlogo logo3" alt="" />
        <img src={l4} className="brandlogo logo4" alt="" />
        <img src={l5} className="brandlogo logo5" alt="" />
        <img src={l6} className="brandlogo logo6" alt="" />
        <img src={l7} className="brandlogo logo7" alt="" />
        <img src={l8} className="brandlogo logo8" alt="" />
        <img src={l9} className="brandlogo logo9" alt="" />
        <img src={l10} className="brandlogo logo10" alt="" />
        <img src={l11} className="brandlogo logo11" alt="" />
        <img src={l12} className="brandlogo logo12" alt="" />
        <img src={l13} className="brandlogo logo13" alt="" />

      </div>
    </section>
  );
};

export default LogoReveal;
