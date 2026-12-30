
import React, { useEffect, useRef } from "react";
import usePortfolioGsapAos from "../hooks/usePortfolioGsapAos";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import alra1 from "../../assets/soup/alra1.webp";
import alra15 from "../../assets/soup/alra15.webp";
import alra14 from "../../assets/soup/alra14.webp";
import alra13 from "../../assets/soup/alra13.webp";
import alra12 from "../../assets/soup/alra12.webp";
import alra11 from "../../assets/soup/alra11.webp";
import alra10 from "../../assets/soup/alra10.mp4";
import alra9 from "../../assets/soup/alra9.webp";
import alra8 from "../../assets/soup/alra8.webp";
import alra7 from "../../assets/soup/alra7.webp";
import alra6 from "../../assets/soup/alra6.webp";
import alra5 from "../../assets/soup/alra5.webp";
import alra4 from "../../assets/soup/alra4.webp";
import alra3 from "../../assets/soup/alra3.webp";
import alra2 from "../../assets/soup/alra2.mp4";

import FashionSlider from "../soupherb/Slider";

import soupherb from "../../assets/portfolio/soupherb.webp";
import lanova from "../../assets/portfolio/lanova.webp";
import wefanss from "../../assets/portfolio/wefanss.webp";
import rekhabrightstill from "../../assets/portfolio/rekha-bright-still.webp";
import drgaikwad from "../../assets/portfolio/dr-gaikwad.webp";
import akirhs from "../../assets/portfolio/akirhs.webp";
import canair from "../../assets/portfolio/ca-nair.webp";
import lomadental from "../../assets/portfolio/loma-dental.webp";
import worldflair from "../../assets/portfolio/worldflair.webp";
import verteacalblendz from "../../assets/portfolio/verteacal-blendz.webp";

gsap.registerPlugin(ScrollTrigger);

const slides = [
  // { img: verteacalblendz, name: "VB", link: "/verteacal-blendz" },
  { img: soupherb, name: "SoupHerb", link: "/soupherb" },
  { img: lomadental, name: "LOMA Dental", link: "/loma-dental" },
  { img: wefanss, name: "WE FANSS", link: "/wefanss" },
  { img: rekhabrightstill, name: "RBS", link: "/rekha-bright-still" },
  { img: drgaikwad, name: "Dr Gaikwad", link: "/dr-gaikwad" },
  { img: akirhs, name: "AKIRHS", link: "/akirhs" },
  { img: canair, name: "CA NAIR", link: "/ca-nair" },
  { img: lanova, name: "lanova", link: "/lanova" },
  { img: worldflair, name: "WORLD FLAIR", link: "/worldflair" },
];

const AlraHeavenDetails = () => {
  const rootRef = useRef(null);
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const videoScaleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Heading Animation
      gsap.fromTo(
        textRef.current,
        {
          fontSize: window.innerWidth <= 1024 ? "32px" : "64px",
          x: "0%",
          y: "0%",
        },
        {
          fontSize: window.innerWidth <= 1024 ? "64px" : "130px",
          x: "0%",
          y: window.innerWidth <= 1024 ? "0%" : "100%",
          ease: "none",

          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            end: "10% 40%",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      );

      // Video Scale + Pin Animation
      if (videoScaleRef.current) {
        gsap.fromTo(
          videoScaleRef.current,
          {
            scale: 0.35,
            borderRadius: "30px",
          },
          {
            scale: 1,
            borderRadius: "0px",
            ease: "none",

            scrollTrigger: {
              trigger: videoScaleRef.current.closest(".scrilvideo"),
              start: "top top",
              end: "+=1800",
              scrub: 1,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          }
        );
      }

    }, rootRef);

    // Refresh ScrollTrigger after images load
    const refreshScrollTrigger = () => {
      ScrollTrigger.refresh();
    };

    const images = rootRef.current?.querySelectorAll("img");

    images?.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", refreshScrollTrigger);
        img.addEventListener("error", refreshScrollTrigger);
      }
    });

    window.addEventListener("load", refreshScrollTrigger);

    return () => {
      window.removeEventListener("load", refreshScrollTrigger);

      images?.forEach((img) => {
        img.removeEventListener("load", refreshScrollTrigger);
        img.removeEventListener("error", refreshScrollTrigger);
      });

      ctx.revert();
    };
  }, []);

  usePortfolioGsapAos(rootRef);

  return (
    <div className="detailsbody" ref={rootRef}>
      <div className="container">

        {/* Main Image */}
        <figure data-gsap className="mainimg">
          <img src={alra1} alt="" />
        </figure>

        <h3 data-gsap className="dettext">
          A lifestyle identity designed around <br />
          aspiration, elegance, and visual calm.
        </h3>

        {/* Main Heading */}
        <div className="bigtextcontainer rbh" ref={sectionRef}>
          <h2 ref={textRef}>Alra Heaven</h2>
        </div>

        {/* Main Video */}
        <div data-gsap className="subloader h-100">
          <video
            src={alra2}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
          />
        </div>

        {/* Challenge */}
        <div className="thechallange">

          <h3 data-gsap>The Challenge</h3>

          <div className="paradiv">

            <p data-gsap>
              Alra Heaven needed a presence <br />
              that felt elevated without becoming excessive.
            </p>

            <p data-gsap>
              The existing communication lacked distinction. <br />
              The visual identity felt inconsistent. <br />
              And the brand experience <br />
              was not reflecting the lifestyle it represented.
            </p>

            <p data-gsap>
              The challenge was to create a system <br />
              that felt refined, modern, and emotionally aspirational.
            </p>

          </div>

          <div className="soupimgsgal">
            <div className="row">

              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={alra3} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={alra4} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={alra5} alt="" />
                </figure>
              </div>

            </div>
          </div>
        </div>

        {/* Approach */}
        <div className="thechallange">

          <h3 data-gsap>The Approach</h3>

          <div className="paradiv">

            <p data-gsap>
              We approached the brand <br />
              through the language of atmosphere.
            </p>

            <p data-gsap>
              Luxury today is often communicated <br />
              through restraint rather than excess.
            </p>

            <p data-gsap>
              From the identity system to visual communication,
              digital presence, <br />
              and content direction every touchpoint was designed
              to feel clean, composed, and intentional.
            </p>

          </div>

          <div className="soupimgsgal">
            <div className="row">

              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={alra6} alt="" />
                </figure>
              </div>

            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">

          <h3 data-gsap>The Identity</h3>

          <div className="paradiv">

            <p data-gsap>
              The resulting identity balances <br />
              minimalism with warmth.
            </p>

            <p data-gsap>
              Elegant typography. <br />
              Soft visual rhythm. <br />
              Controlled layouts. <br />
              Refined communication.
            </p>

            <p data-gsap>
              A system designed to feel aspirational <br />
              without feeling distant.
            </p>

          </div>

          <div className="soupimgsgal">
            <div className="row">

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={alra7} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <div className="maultiimg">

                  <figure data-gsap>
                    <img src={alra8} alt="" />
                  </figure>

                  <figure data-gsap>
                    <img src={alra9} alt="" />
                  </figure>

                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Outcome */}
        <div className="thechallange">

          <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">

            <p data-gsap>
              Alra Heaven now communicates <br />
              with greater consistency, <br />
              stronger recall, <br />
              and a more premium digital presence.
            </p>

            <p data-gsap>
              The brand evolved <br />
              from appearing visually functional <br />
              to feeling emotionally curated.
            </p>

          </div>

          {/* Scroll Video */}
          <div className="scrilvideo">

            <div className="videocontainer" ref={videoScaleRef}>

              <video
                src={alra10}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />

            </div>

          </div>

          {/* Gallery */}
          <div className="soupimgsgal">
            <div className="row">

              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={alra11} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={alra12} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={alra13} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={alra14} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={alra15} alt="" />
                </figure>
              </div>

            </div>
          </div>

        </div>

        {/* Precis */}
        <div className="thechallange">

          <h3 data-gsap>Precis</h3>

          <div className="paradiv">

            <p data-gsap>
              Lifestyle brands are remembered <br />
              less for what they say, <br />
              and more for what they make people feel.
            </p>

            <p data-gsap>
              Every decision across the system <br />
              was designed to create a calmer, <br />
              more refined perception of the brand.
            </p>

            <p data-gsap>
              The result is a presence <br />
              that feels modern, <br />
              elevated, <br />
              and intentionally understated.
            </p>

          </div>

        </div>

        {/* Portfolio Slider */}
        <FashionSlider slides={slides} />

      </div>
    </div>
  );
};

export default AlraHeavenDetails;
