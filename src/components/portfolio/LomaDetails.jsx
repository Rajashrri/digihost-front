import React, { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import loma from "../../assets/soup/loma.webp"
import lomavideo from "../../assets/soup/lomavideo.mp4"
import loma1 from "../../assets/soup/loma1.webp"
import loma2 from "../../assets/soup/loma2.webp"
import loma3 from "../../assets/soup/loma3.webp"
import loma4 from "../../assets/soup/loma4.mp4"
import loma5 from "../../assets/soup/loma5.webp"
import loma6 from "../../assets/soup/loma6.webp"
import loma7 from "../../assets/soup/loma7.webp"
import loma8 from "../../assets/soup/loma8.webp"
import loma9 from "../../assets/soup/loma9.mp4"
import loma10 from "../../assets/soup/loma10.webp"
import loma11 from "../../assets/soup/loma11.webp"
import loma12 from "../../assets/soup/loma12.webp"
import FashionSlider from "../soupherb/Slider"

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

    const slides = [
      { img: wefanss, name: "WE FANSS" , link:"/wefanss"},
      { img: rekhabrightstill, name: "RBS ",link:"/rekha-bright-still" },
      { img: drgaikwad, name: "Dr Gaikwad" , link:"/dr-gaikwad"},
      { img: akirhs, name: "AKIRHS" , link:"/akirhs"},
      { img: canair, name: "CA NAIR", link:"/ca-nair" },
      { img: lanova, name: "lanova", link:"/lanova" },
      { img: worldflair, name: "WORLD FLAIR", link:"/worldflair" },
      { img: verteacalblendz, name: "VB", link:"/verteacal-blendz" },
      { img: soupherb, name: "SoupHerb", link:"/soupherb" },
  ];


gsap.registerPlugin(ScrollTrigger)

const LomaDetails = () => {
  const rootRef = useRef(null)
  const sectionRef = useRef(null)
  const textRef = useRef(null)
  const videoScaleRef = useRef(null)

  useEffect(() => {

     
    const ctx = gsap.context(() => {
    gsap.fromTo(
  textRef.current,
  {
    fontSize: window.innerWidth <= 1024 ? "32px" : "64px",
    x: "0%",
    y: "0%",
  },
  {
    fontSize: window.innerWidth <= 1025
     ? "58px" : "200px",
    x: window.innerWidth <= 1025 ? "0%" : "0%",
    y: window.innerWidth <= 1025 ? "0%" : "100%",
    ease: "none",
    scrollTrigger: {
      trigger: sectionRef.current,
      start: "top 80%",
      end: "10% 40%",
      scrub: 1,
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

  return (
    <div className="detailsbody" ref={rootRef}>
      <div className="container">
        <figure data-gsap className="mainimg">
          <img src={loma} alt="" />
        </figure>

        <h3 data-gsap className="dettext">
          A premium dental identity designed around modern care, emotional comfort, and transformation.
        </h3>

        <div className="bigtextcontainer lomadentalbigtext" ref={sectionRef}>
          <h2 ref={textRef}>Loma Dental</h2>
        </div>

        <div data-gsap className="subloader">
          <video
            src={lomavideo}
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
             LOMA Dental was envisioned
             as more than a conventional clinic.
            </p>

            <p data-gsap>
            The goal was to create a modern dentistry experience that felt technologically advanced, emotionally aware, and globally aspirational.
            </p>
            <p data-gsap>
            The challenge was to build a brand that balanced luxury with reassurance — without losing clinical credibility.
            </p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={loma1} alt="" />
                </figure>
              </div>

             

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={loma2} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={loma3} alt="" />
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
              We approached the brand
              <br />through the experience of modern dentistry.
            </p>

            <p data-gsap>
            Not cold.
            <br />Not intimidating.
            <br />Not overly clinical.
            </p>

            <p data-gsap>
             From the identity system
             <br />to the website experience,
             <br />interior communication,
             <br />technology storytelling,
             <br />and visual direction —
             <br />every touchpoint was designed
             <br />to feel calm, refined, and intentional.
            </p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
               <video
            src={loma4}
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
            <p data-gsap>
             The resulting identity balances <br /> premium aesthetics with human warmth.
            </p>

            <p data-gsap>
              Minimal compositions. <br /> Elegant typography. <br /> Controlled whitespace. <br /> Technology-led storytelling.
            </p>

            <p data-gsap>
             A system designed to communicate sophistication <br /> without feeling distant.
            </p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={loma5} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={loma6} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={loma7} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={loma8} alt="" />
                </figure>
              </div>


            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">
            <p data-gsap>
              
              LOMA Dental now communicates <br /> with stronger distinction, <br /> greater consistency, <br /> and a far more elevated digital presence.</p>

            <p data-gsap>
              
              The brand evolved <br /> from appearing like a dental clinic <br /> to feeling like a modern dental experience. </p>


          </div>

        


        </div>

        <div className="scrilvideo">
          <div className="videocontainer" ref={videoScaleRef}>
                 <video
                        src={loma9}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
           
          </div>
        </div>

        <div className="thechallange">


          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <div className="maultiimg">
                  <figure data-gsap>
                    <img src={loma10} alt="" />
                  </figure>

                  <figure data-gsap>
                    <img src={loma11} alt="" />
                  </figure>
                </div>
              </div>

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={loma12} alt="" />
                </figure>
              </div>


            </div>
          </div>


        </div>


          {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>Precis</h3>

          <div className="paradiv">
           <p data-gsap>Modern healthcare branding <br /> is no longer only about expertise</p>
           <p data-gsap>It is about how confidently <br /> and comfortably <br /> that expertise is experienced.</p>
           <p data-gsap>Every decision across the system <br /> was designed to reduce fear, <br /> strengthen trust, <br /> and elevate perception.</p>
           <p data-gsap>The result is a brand presence <br /> that feels refined, <br /> reassuring, <br /> and unmistakably contemporary.</p>

          </div>

          


        </div>

        <FashionSlider slides={slides}/>

      </div>
    </div> 

    )
    
} 
      
export default LomaDetails;