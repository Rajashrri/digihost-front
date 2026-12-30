import React, { useEffect, useRef } from "react"
import usePortfolioGsapAos from "../hooks/usePortfolioGsapAos";
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import abans1 from "../../assets/soup/abans1.webp"
import abans2 from "../../assets/soup/abans2.webp"
import abans3 from "../../assets/soup/abans3.webp"
import abans4 from "../../assets/soup/abans4.webp"
import abans5 from "../../assets/soup/abans5.webp"
import abans6 from "../../assets/soup/abans6.webp"
import abans7 from "../../assets/soup/abans7.webp"
import abans8 from "../../assets/soup/abans8.webp"
import abans9 from "../../assets/soup/abans9.webp"
import abans10 from "../../assets/soup/abans10.webp"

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

const AbansDetails = () => {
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
          <img src={abans1} alt="" />
        </figure>

        <h3 data-gsap className="dettext">
        A financial brand presence designed around <br /> credibility, scale, and modern market confidence.
        </h3>

        <div className="bigtextcontainer lanovabigtext" ref={sectionRef}>
          <h2 ref={textRef}>Abans</h2>
        </div>

        {/* <div data-gsap className="subloader">
          <video
            src={abans}
            autoPlay
            muted
            loop
            playsInline
          />
        </div> */}
         <div className="soupimgsgal mb-5">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={abans2} alt="" />
                </figure>
              </div>
            </div>
          </div>

        {/* Challenge */}
        <div className="thechallange">
           <h3 data-gsap>The Challenge</h3>

          <div className="paradiv">
            <p data-gsap>
           Abans operated within a fast-moving, <br />
high-trust financial ecosystem <br />
but the communication lacked cohesion <br />
across digital touchpoints.
            </p>

            <p data-gsap>The identity needed to feel sharper. <br />
More structured.</p>
            <p data-gsap>More aligned with the scale of the organization. <br />
The challenge was not to reinvent the brand <br />
but to modernize how it was perceived.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                  <div className="maultiimg">
                <figure data-gsap>
                  <img src={abans3} alt="" />
                </figure>
                <figure data-gsap>
                  <img src={abans4} alt="" />
                </figure>
                </div>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={abans5} alt="" />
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
           We approached the brand <br /> through the lens of financial clarity.
            </p>

            <p data-gsap>
              In industries built on trust, <br /> every detail influences perception.
            </p>

            <p data-gsap>
              From the digital experience <br /> to communication systems, <br /> visual consistency, <br /> and content structure — <br /> every touchpoint was designed <br /> to feel refined, dependable, and future-ready. </p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={abans6} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={abans7} alt="" />
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
           <h3 data-gsap>The Identity</h3>

          <div className="paradiv">
            <p data-gsap>The resulting identity balances <br /> professional structure with modern simplicity.</p>
            <p data-gsap>Controlled layouts. <br /> Clear visual hierarchy. <br /> Confident typography. <br /> Minimal but purposeful communication.</p>
            <p data-gsap>A system designed to communicate stability <br /> without feeling outdated.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                  <figure data-gsap>
                    <img src={abans8} alt="" />
                  </figure>
              </div>
             


            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
           <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">
            <p data-gsap>Abans now communicates <br /> with greater consistency, <br /> stronger authority, <br /> and a more contemporary digital presence.</p>
            <p data-gsap>The brand evolved <br /> from appearing operational <br /> to feeling institutionally established.</p>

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

        

        <div className="thechallange">


          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-5">
                <figure data-gsap>
                  <img src={abans9} alt="" />
                </figure>
              </div>
              <div className="col-lg-7">
                <figure data-gsap>
                  <img src={abans10} alt="" />
                </figure>
              </div>



            </div>
          </div>


        </div>


          {/* Identity */}
        <div className="thechallange">
           <h3 data-gsap>Precis</h3>

          <div className="paradiv">
           <p data-gsap>Financial brands are rarely remembered <br /> for being loud.</p>
           <p data-gsap>They are remembered <br /> for how confidently they communicate trust.</p>
           <p data-gsap>Every decision across the system <br /> was designed to strengthen credibility, <br /> reduce friction, <br /> and create a clearer perception of scale.</p>
           <p data-gsap>The result is a brand presence <br /> that feels composed, <br /> credible, <br /> and built for long-term relevance.</p>

          </div>

           


        </div>

        {/* <FashionSlider/> */}
        <FashionSlider slides={slides}/>

      </div>
    </div> 

    )
    
} 
      
export default AbansDetails;