
import React, { useEffect, useRef } from "react";
import usePortfolioGsapAos from "../hooks/usePortfolioGsapAos";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import cj from "../../assets/soup/cj.webp";
import cj1 from "../../assets/soup/cj1.webp";
import cj2 from "../../assets/soup/cj2.webp";
import cj3 from "../../assets/soup/cj3.webp";
import cj4 from "../../assets/soup/cj4.webp";
import cj5 from "../../assets/soup/cj5.webp";
import cj6 from "../../assets/soup/cj6.webp";
import cj7 from "../../assets/soup/cj7.webp";
import cj8 from "../../assets/soup/cj8.webp";
import cj9 from "../../assets/soup/cj9.mp4";
import cj10 from "../../assets/soup/cj10.webp";
import cj11 from "../../assets/soup/cj11.webp";
import cj12 from "../../assets/soup/cj12.mp4";
import cjvideo from "../../assets/soup/cjvideo.mp4";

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

const CjDetails = () => {
  const rootRef = useRef(null);
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const videoScaleRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Combo Jumbo Text Animation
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

      // Video Scale Animation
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

    // Refresh after images and videos load
    const refreshScrollTrigger = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("load", refreshScrollTrigger);

    const images = rootRef.current?.querySelectorAll("img");

    images?.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", refreshScrollTrigger);
        img.addEventListener("error", refreshScrollTrigger);
      }
    });

    return () => {
      window.removeEventListener("load", refreshScrollTrigger);

      images?.forEach((img) => {
        img.removeEventListener("load", refreshScrollTrigger);
        img.removeEventListener("error", refreshScrollTrigger);
      });

      ctx.revert();
    };
  }, []);

  // Existing GSAP AOS Hook
  usePortfolioGsapAos(rootRef);

  return (
    <div className="detailsbody" ref={rootRef}>
      <div className="container">

        <figure data-gsap className="mainimg">
          <img src={cj} alt="" />
        </figure>

        <h3 data-gsap className="dettext">
          A restaurant identity designed around <br />
          celebration, familiarity, and shared experiences.
        </h3>

        <div className="bigtextcontainer rbh" ref={sectionRef}>
          <h2 ref={textRef}>Combo Jumbo</h2>
        </div>

        <div data-gsap className="subloader h-100">
          <video
            src={cjvideo}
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
              Combo Jumbo was more than a restaurant.
            </p>

            <p data-gsap>
              It was already becoming a gathering space <br />
              for families, friends, and celebrations <br />
              but the brand presence lacked consistency <br />
              across digital platforms.
            </p>

            <p data-gsap>
              The communication felt scattered. <br />
              The identity lacked personality. <br />
              And the experience of the space <br />
              was not translating online.
            </p>
          </div>

          <div className="soupimgsgal">
            <div className="row">

              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={cj1} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={cj2} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={cj3} alt="" />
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
              through the emotion of togetherness.
            </p>

            <p data-gsap>
              Food was only one part of the experience.
              The energy, <br />
              warmth, <br />
              celebrations, <br />
              and familiarity <br />
              had to become part of the communication itself.
            </p>

            <p data-gsap>
              From the visual language <br />
              to social media storytelling, <br />
              campaign design, <br />
              and digital communication — <br />
              every touchpoint was designed <br />
              to feel lively, welcoming, and memorable.
            </p>

          </div>

          <div className="soupimgsgal">
            <div className="row">

              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={cj4} alt="" />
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
              vibrancy with structure.
            </p>

            <p data-gsap>
              Bold visuals. <br />
              Warm communication. <br />
              Energetic layouts. <br />
              Consistent storytelling.
            </p>

            <p data-gsap>
              A system designed to feel <br />
              social, <br />
              approachable, <br />
              and celebration-driven.
            </p>

          </div>

          <div className="soupimgsgal">
            <div className="row">

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={cj5} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={cj6} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={cj7} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={cj8} alt="" />
                </figure>
              </div>

            </div>
          </div>
        </div>

        {/* Outcome */}
        <div className="thechallange">

          <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">

            <p data-gsap>
              Combo Jumbo now communicates <br />
              with greater consistency, <br />
              stronger local recall, <br />
              and a more distinctive personality online.
            </p>

            <p data-gsap>
              The brand evolved <br />
              from being perceived as just another restaurant
              to becoming a recognizable social destination.
            </p>

          </div>

        

        </div>
          {/* Scroll Video Animation */}
          <div className="scrilvideo">

            <div className="videocontainer" ref={videoScaleRef}>

              <video
                src={cj9}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />

            </div>

          </div>

        <div className="soupimgsgal mb-5">
          <div className="row">

            <div className="col-lg-6">
              <figure data-gsap>
                <img src={cj10} alt="" />
              </figure>
            </div>

            <div className="col-lg-6">
              <figure data-gsap>
                <img src={cj11} alt="" />
              </figure>
            </div>

            <div className="col-lg-12">
              <video
                src={cj12}
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              />
            </div>

          </div>
        </div>

        {/* Precis */}
        <div className="thechallange pt-6">

          <h3 data-gsap>Precis</h3>

          <div className="paradiv">

            <p data-gsap>
              Restaurants are rarely remembered <br />
              only for their food.
            </p>

            <p data-gsap>
              They are remembered <br />
              for how people felt inside them.
            </p>

            <p data-gsap>
              Every part of the communication system <br />
              was designed to extend the in-person experience
              into the digital world.
            </p>

            <p data-gsap>
              The result is a brand presence <br />
              that feels energetic, <br />
              familiar, <br />
              and built around human connection.
            </p>

          </div>

        </div>

        {/* Portfolio Slider */}
        <FashionSlider slides={slides} />

      </div>
    </div>
  );
};

export default CjDetails;
