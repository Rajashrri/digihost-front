import React, { useEffect, useRef } from "react"
import usePortfolioGsapAos from "../hooks/usePortfolioGsapAos";
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import aarose1 from "../../assets/soup/aarose1.webp"
import aarose2 from "../../assets/soup/aarose2.mp4"
import aarose3 from "../../assets/soup/aarose3.webp"
import aarose4 from "../../assets/soup/aarose4.webp"
import aarose5 from "../../assets/soup/aarose5.webp"
import aarose6 from "../../assets/soup/aarose6.mp4"
import aarose7 from "../../assets/soup/aarose7.webp"
import aarose8 from "../../assets/soup/aarose8.webp"
import aarose9 from "../../assets/soup/aarose9.webp"
import aarose10 from "../../assets/soup/aarose10.webp"
import aarose11 from "../../assets/soup/aarose11.mp4"
import aarose12 from "../../assets/soup/aarose12.webp"
import aarose13 from "../../assets/soup/aarose13.webp"
import aarose14 from "../../assets/soup/aarose14.webp"
import aarose15 from "../../assets/soup/aarose15.webp"



import lanova from "../../assets/soup/lanova.webp"
import lanovavideo from "../../assets/soup/lanovavideo.mp4"
import lanova1 from "../../assets/soup/lanova1.webp"
import lanova2 from "../../assets/soup/lanova2.webp"
import lanova3 from "../../assets/soup/lanova3.webp"
import lanova4 from "../../assets/soup/lanova4.webp"
import lanova5 from "../../assets/soup/lanova5.webp"
import lanova6 from "../../assets/soup/lanova6.webp"
import lanova7 from "../../assets/soup/lanova7.webp"
import lanova8 from "../../assets/soup/lanova8.webp"
import lanova9 from "../../assets/soup/lanova9.webp"
import lanova10 from "../../assets/soup/lanova10.webp"
import lanova11 from "../../assets/soup/lanova11.webp"
import lanova11v from "../../assets/soup/lanova11v.mp4"
import lanova12 from "../../assets/soup/lanova12.webp"

import FashionSlider from "../soupherb/Slider"
// import FashionSlider from "./Slider"

import soupherb from "../../assets/portfolio/soupherb.webp";
// import lanova from "../../assets/portfolio/lanova.webp";
import wefanss from "../../assets/portfolio/wefanss.webp";
import rekhabrightstill from "../../assets/portfolio/rekha-bright-still.webp";
import drgaikwad from "../../assets/portfolio/dr-gaikwad.webp";
import akirhs from "../../assets/portfolio/akirhs.webp";
import canair from "../../assets/portfolio/ca-nair.webp";
import lomadental from "../../assets/portfolio/loma-dental.webp";
import worldflair from "../../assets/portfolio/worldflair.webp";
import verteacalblendz from "../../assets/portfolio/verteacal-blendz.webp";

    const slides = [
      // { img: lanova, name: "lanova", link:"/lanova" },
      { img: worldflair, name: "WORLD FLAIR", link:"/worldflair" },
      { img: verteacalblendz, name: "VB", link:"/verteacal-blendz" },
      { img: soupherb, name: "SoupHerb", link:"/soupherb" },
      { img: lomadental, name: "LOMA Dental", link:"/loma-dental" },
      { img: wefanss, name: "WE FANSS" , link:"/wefanss"},
      { img: rekhabrightstill, name: "RBS ",link:"/rekha-bright-still" },
      { img: drgaikwad, name: "Dr Gaikwad" , link:"/dr-gaikwad"},
      { img: akirhs, name: "AKIRHS" , link:"/akirhs"},
      { img: canair, name: "CA NAIR", link:"/ca-nair" },
  ];


gsap.registerPlugin(ScrollTrigger)

const AaroseDetails = () => {
  const rootRef = useRef(null)
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const videoScaleRef = useRef(null)

  useEffect(() => {

     
    const ctx = gsap.context(() => {
    gsap.fromTo(
  textRef.current,
  {
    fontSize: window.innerWidth <= 1024 ? "40px" : "64px",
    x: "0%",
    y: "0%",
  },
  {
    fontSize: window.innerWidth <= 1024 ? "64px" : "200px",
    x: window.innerWidth <= 1024 ? "0%" : "0%",
    y: window.innerWidth <= 1024 ? "0%" : "100%",
    ease: "none",
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 80%",
      end: "10% 40%",
      scrub: 1,
      // markers:true
    },
  }
);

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
            trigger: videoScaleRef.current?.closest(".scrilvideo"),
            start: "top top",
            end: "+=1800",
            scrub: 1,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            markers: false,
          },
        }
      )
    }, rootRef)

    return () => ctx.revert()
  }, [])

  usePortfolioGsapAos(rootRef);

  return (
    <div className="detailsbody" ref={rootRef}>
      <div className="container">
        <figure data-gsap className="mainimg">
          <img src={aarose1} alt="" />
        </figure>

        <h3 data-gsap className="dettext">
        An educational identity designed around <br /> growth, trust, and future readiness.
        </h3>

        <div className="bigtextcontainer lanovabigtext" ref={sectionRef}>
          <h2 ref={textRef}>Aarose</h2>
        </div>

        <div data-gsap className="subloader">
          <video
            src={aarose2}
            autoPlay
            muted
            loop
            playsInline
          />
        </div>

        {/* Challenge */}
        <div className="thechallange">
           <h3 data-gsap>The Challenge</h3>

          <div className="paradiv">
            <p data-gsap>
            Aarose Group of Schools needed a presence <br /> that reflected more than academics alone.
            </p>

            <p data-gsap>The existing communication lacked consistency. <br /> The visual identity felt conventional. <br /> And the institution’s larger vision <br /> was not being communicated effectively.</p>
            <p data-gsap>The challenge was to build a brand <br /> that felt progressive, <br /> trustworthy, <br /> and emotionally connected to both students and parents.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={aarose3} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={aarose4} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={aarose5} alt="" />
                </figure>
              </div>

            

         
            </div>
          </div>
        </div>

        {/* Approach */}
        <div className="thechallange">
           <h3 data-gsap>The Approach</h3>

          <div className="paradiv">
            <p data-gsap>We approached the brand <br /> through the perspective of modern education.</p>
            <p data-gsap>Parents seek trust. <br /> Students seek inspiration.</p>
            <p data-gsap>From the identity system <br /> to the digital presence, <br /> communication structure, <br /> and visual storytelling — <br /> every touchpoint was designed <br /> to feel approachable, structured, and future-focused.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                 <video
            src={aarose6}
            autoPlay
            muted
            loop
            playsInline
          />
              </div>
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
           <h3 data-gsap>The Identity</h3>

          <div className="paradiv">
            <p data-gsap>The resulting identity balances <br /> warmth with institutional clarity.</p>
            <p data-gsap>Clean layouts. <br /> Confident typography. <br /> Structured communication. <br /> Youthful visual rhythm.</p>
            <p data-gsap>A system designed to feel educational, <br /> without feeling outdated.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                  <figure data-gsap>
                    <img src={aarose7} alt="" />
                  </figure>

              
              </div>
              <div className="col-lg-6">
                  <figure data-gsap>
                    <img src={aarose8} alt="" />
                  </figure>

              
              </div>
              <div className="col-lg-6">
                  <figure data-gsap>
                    <img src={aarose9} alt="" />
                  </figure>

              
              </div>
              <div className="col-lg-6">
                  <figure data-gsap>
                    <img src={aarose10} alt="" />
                  </figure>

              
              </div>
             
              

            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
           <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">
            <p data-gsap>Aarose Group of Schools now communicates <br /> with greater consistency, <br /> clearer positioning, <br /> and a more contemporary presence. </p>
            <p data-gsap>The institution evolved <br /> from appearing like a traditional school <br /> to feeling like a future-ready learning environment.</p>

          </div>

          {/* <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={s9} alt="" />
                </figure>
              </div>

              <div className="col-lg-4">
                <figure data-gsap>
                  <img src={s10} alt="" />
                </figure>
              </div>
              <div className="col-lg-8">
                <figure data-gsap>
                  <img src={s11} alt="" />
                </figure>
              </div>


            </div>
          </div> */}


        </div>

        <div className="scrilvideo">
          <div className="videocontainer" ref={videoScaleRef}>
            {/* <img src={lanova11} alt="" /> */}
              <video
            src={aarose11}
            autoPlay
            muted
            loop
            playsInline
          />
            
            {/* <div className="play">
              <a href="#!"> <svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96" fill="none">
                <path d="M20 20.0004C19.9996 18.5928 20.3706 17.21 21.0755 15.10246C21.7805 14.7732 22.7944 13.7624 24.015 13.0612C25.2356 12.36 26.6195 11.9933 28.0272 11.9981C29.4348 12.0029 30.8162 12.379 32.032 13.0884L80.02 41.0804C81.2311 41.7831 82.2365 42.7914 82.9358 44.0044C83.6351 45.2175 84.0037 46.5928 84.0049 47.993C84.0062 49.3931 83.6399 50.7691 82.9427 51.9833C82.2455 53.1976 81.2418 54.2076 80.032 54.9124L32.032 82.9124C30.8162 83.6219 29.4348 83.998 28.0272 84.0027C26.6195 84.0075 25.2356 83.6408 24.015 82.9396C22.7944 82.2385 21.7805 81.2276 21.0755 80.0093C20.3706 78.7909 19.9996 77.4081 20 76.0004V20.0004Z" fill="#B1EBE0" stroke="#B1EBE0" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              </a>
            </div> */}
          </div>
        </div>

        <div className="thechallange">


          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={aarose12} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={aarose13} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={aarose14} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={aarose15} alt="" />
                </figure>
              </div>



            </div>
          </div>


        </div>


          {/* Identity */}
        <div className="thechallange">
           <h3 data-gsap>Precis</h3>

          <div className="paradiv">
           <p data-gsap>Educational institutions <br /> shape perception long before admissions begin.</p>
           <p data-gsap>Every decision across the system <br /> was designed to strengthen trust, <br /> improve clarity, <br /> and create a more engaging identity <br /> for students and parents alike.</p>
           <p data-gsap>The result is a brand presence <br /> that feels modern, <br /> grounded, <br /> and built around growth.</p>

          </div>

           


        </div>

        {/* <FashionSlider/> */}
        <FashionSlider slides={slides}/>

      </div>
    </div> 

    )
    
} 
      
export default AaroseDetails;