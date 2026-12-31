import React, { useEffect, useRef } from "react"
import usePortfolioGsapAos from "../hooks/usePortfolioGsapAos";
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import bni1 from "../../assets/soup/bni1.webp"
import bni2 from "../../assets/soup/bni2.webp"
import bni3 from "../../assets/soup/bni3.webp"
import bni4 from "../../assets/soup/bni4.webp"
import bni5 from "../../assets/soup/bni5.webp"
import bni6 from "../../assets/soup/bni6.webp"
import bni7 from "../../assets/soup/bni7.webp"
import bni8 from "../../assets/soup/bni8.webp"
import bni9 from "../../assets/soup/bni9.webp"
import bni10 from "../../assets/soup/bni10.webp"
import bni11 from "../../assets/soup/bni11.webp"
import bni12 from "../../assets/soup/bni12.webp"
import bni13 from "../../assets/soup/bni13.webp"

import FashionSlider from "../soupherb/Slider"
// import FashionSlider from "./Slider"

import soupherb from "../../assets/portfolio/soupherb.webp";
import lanova from "../../assets/portfolio/lanova.webp";
import wefanss from "../../assets/portfolio/wefanss.webp";
import rekhabrightstill from "../../assets/portfolio/rekha-bright-still.webp";
import drgaikwad from "../../assets/portfolio/dr-gaikwad.webp";
import akirhs from "../../assets/portfolio/akirhs.webp";
// import canair from "../../assets/portfolio/ca-nair.webp";
import lomadental from "../../assets/portfolio/loma-dental.webp";
import worldflair from "../../assets/portfolio/worldflair.webp";
import verteacalblendz from "../../assets/portfolio/verteacal-blendz.webp";

    const slides = [
      // { img: canair, name: "CA NAIR", link:"/ca-nair" },
      { img: lanova, name: "lanova", link:"/lanova" },
      { img: worldflair, name: "WORLD FLAIR", link:"/worldflair" },
      { img: verteacalblendz, name: "VB", link:"/verteacal-blendz" },
      { img: soupherb, name: "SoupHerb", link:"/soupherb" },
      { img: lomadental, name: "LOMA Dental", link:"/loma-dental" },
      { img: wefanss, name: "WE FANSS" , link:"/wefanss"},
      { img: rekhabrightstill, name: "RBS ",link:"/rekha-bright-still" },
      { img: drgaikwad, name: "Dr Gaikwad" , link:"/dr-gaikwad"},
      { img: akirhs, name: "AKIRHS" , link:"/akirhs"},
  ];


gsap.registerPlugin(ScrollTrigger)

const BniDetails = () => {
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
                    fontSize: window.innerWidth <= 1024 ? "64px" : "200px",
                    x: window.innerWidth <= 1024 ? "0%" : "0%",
                    y: window.innerWidth <= 1024 ? "100%" : "100%",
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
          <img src={bni1} alt="" />
        </figure>

        <h3 data-gsap className="dettext">
    A professional community identity designed around <br /> trust, ambition, and meaningful business <br /> relationships.

        </h3>

        <div className="bigtextcontainer" ref={sectionRef}>
          <h2 ref={textRef}>BNI Suits</h2>
        </div>

       <div className="soupimgsgal mb-5">
              <div className="row">
                <div className="col-lg-12">
         <figure>
          <img src={bni2} alt="" />
         </figure>
        </div>
        </div>
        </div>

     

        {/* Challenge */}
        <div className="thechallange">
          <h3 data-gsap>The Challenge</h3>

          <div className="paradiv">
            <p data-gsap>BNI Suits was more than a networking chapter.</p>
            <p data-gsap>It was a community of professionals, <br /> entrepreneurs, <br /> and business leaders — <br /> but the digital communication <br /> did not reflect the energy and professionalism <br /> of the chapter itself.</p>
            <p data-gsap>The challenge was to create a presence <br /> that felt credible, <br /> structured, <br /> and community-driven.</p>


          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={bni3} alt="" />
                </figure>
              </div>

              {/* <div className="col-lg-4">
                <div className="maultiimg">
                  <figure data-gsap>
                    <img src={s3} alt="" />
                  </figure>

                  <figure data-gsap>
                    <img src={s4} alt="" />
                  </figure>

                  <figure data-gsap>
                    <img src={s5} alt="" />
                  </figure>
                </div>
              </div> */}

              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={bni4} alt="" />
                </figure>
              </div>
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={bni5} alt="" />
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* Approach */}
        <div className="thechallange">
          <h3 data-gsap>The Approach</h3>

          <div className="paradiv">
            <p data-gsap>We approached the brand <br /> through the psychology of professional trust.</p>
            <p data-gsap>Networking is rarely about transactions alone. <br /> It is about familiarity, <br /> consistency, <br /> and long-term relationships.</p>
            <p data-gsap>From the digital presence <br /> to communication systems, <br /> event creatives, <br /> and visual consistency  <br /> every touchpoint was designed <br /> to feel sharp, professional, and connected.</p>
   
          


          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={bni6} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={bni7} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={bni8} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={bni9} alt="" />
                </figure>
              </div>
              
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Identity</h3>

          <div className="paradiv">
            <p data-gsap>The resulting identity balances <br /> corporate structure with human warmth.</p>
            <p data-gsap>Clean layouts. <br /> Confident typography. <br /> Structured communication. <br /> Community-led storytelling.</p>
            <p data-gsap>A system designed to feel professional <br /> without feeling impersonal.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={bni10} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={bni11} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={bni12} alt="" />
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">
            <p data-gsap>BNI Suits now communicates <br /> with greater consistency, <br /> stronger chapter recognition, <br /> and a more engaging digital presence.</p>
            <p data-gsap>The chapter evolved <br /> from appearing like a regular business group <br /> to feeling like a structured professional ecosystem.</p>


          </div>


        </div>

        <div className="scrilvideo">
          <div className="videocontainer" ref={videoScaleRef}>
                 {/* <video
                        src={canair9}
                        autoPlay
                        muted
                        loop
                        playsInline
                      /> */}
                      {/* <figure> */}
                        <img src={bni13} alt="" />
                      {/* </figure> */}
            
          </div>
        </div>

          {/* <div className="soupimgsgal mb-5">
            <div className="row">
              <div className="col-lg-5">
                <figure data-gsap>
                  <img src={canair10} alt="" />
                </figure>
              </div>

               
              <div className="col-lg-7">
                <figure data-gsap>
                  <img src={canair11} alt="" />
                </figure>
              </div>



            </div>
          </div> */}

       


        {/* Identity */}
        <div className="thechallange mt-5">
          <h3 data-gsap>Precis</h3>

          <div className="paradiv">
            <p data-gsap>Communities grow stronger <br /> when people feel connected to something larger <br /> than individual transactions.</p>
            <p data-gsap>Every decision across the system <br /> was designed to strengthen visibility, <br /> improve engagement, <br /> and reflect the professionalism <br /> already present within the chapter.</p>
            <p data-gsap>The result is a brand presence <br /> that feels credible, <br /> active, <br /> and relationship-driven.</p>

          </div>

          {/* <div className="soupimgsgal">
              <div className="row">
                <div className="col-lg-12">
                  <figure data-gsap>
                    <img src={s12} alt="" />
                  </figure>
                </div>


              </div>
            </div> */}


        </div>

        {/* <FashionSlider/> */}
        <FashionSlider slides={slides} />

      </div>
    </div>

  )

}

export default BniDetails;