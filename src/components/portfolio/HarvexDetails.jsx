import React, { useEffect, useRef } from "react"
import usePortfolioGsapAos from "../hooks/usePortfolioGsapAos";
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import harvex1 from "../../assets/soup/harvex1.webp"
import harvex2 from "../../assets/soup/harvex2.mp4"
import harvex3 from "../../assets/soup/harvex3.webp"
import harvex4 from "../../assets/soup/harvex4.webp"
import harvex5 from "../../assets/soup/harvex5.webp"
import harvex6 from "../../assets/soup/harvex6.webp"
import harvex7 from "../../assets/soup/harvex7.webp"
import harvex8 from "../../assets/soup/harvex8.webp"
import harvex9 from "../../assets/soup/harvex9.webp"
import harvex10 from "../../assets/soup/harvex10.webp"
import harvex11 from "../../assets/soup/harvex11.webp"
import harvex12 from "../../assets/soup/harvex12.webp"
import akirhs from "../../assets/soup/akirhs.webp"
import akirhs1 from "../../assets/soup/akirhs1.webp"
import akirhs2 from "../../assets/soup/akirhs2.webp"
import akirhs3 from "../../assets/soup/akirhs3.webp"
import akirhs4 from "../../assets/soup/akirhs4.webp"
import akirhs5 from "../../assets/soup/akirhs5.webp"
import akirhs6 from "../../assets/soup/akirhs6.webp"
import akirhs7 from "../../assets/soup/akirhs7.webp"
import akirhs8 from "../../assets/soup/akirhs8.mp4"
import akirhs9 from "../../assets/soup/akirhs9.webp"
import akirhs10 from "../../assets/soup/akirhs10.webp"
import akirhs11 from "../../assets/soup/akirhs11.webp"
import akirhs12 from "../../assets/soup/akirhs12.webp"
import akirhsvideo from "../../assets/soup/akirhsvideo.mp4"

import FashionSlider from "../soupherb/Slider"
// import FashionSlider from "./Slider"

import soupherb from "../../assets/portfolio/soupherb.webp";
import lanova from "../../assets/portfolio/lanova.webp";
import wefanss from "../../assets/portfolio/wefanss.webp";
import rekhabrightstill from "../../assets/portfolio/rekha-bright-still.webp";
import drgaikwad from "../../assets/portfolio/dr-gaikwad.webp";
// import akirhs from "../../assets/portfolio/akirhs.webp";
import canair from "../../assets/portfolio/ca-nair.webp";
import lomadental from "../../assets/portfolio/loma-dental.webp";
import worldflair from "../../assets/portfolio/worldflair.webp";
import verteacalblendz from "../../assets/portfolio/verteacal-blendz.webp";

    const slides = [
      // { img: akirhs, name: "AKIRHS" , link:"/akirhs"},
      { img: canair, name: "CA NAIR", link:"/ca-nair" },
      { img: lanova, name: "lanova", link:"/lanova" },
      { img: worldflair, name: "WORLD FLAIR", link:"/worldflair" },
      { img: verteacalblendz, name: "VB", link:"/verteacal-blendz" },
      { img: soupherb, name: "SoupHerb", link:"/soupherb" },
      { img: lomadental, name: "LOMA Dental", link:"/loma-dental" },
      { img: wefanss, name: "WE FANSS" , link:"/wefanss"},
      { img: rekhabrightstill, name: "RBS ",link:"/rekha-bright-still" },
      { img: drgaikwad, name: "Dr Gaikwad" , link:"/dr-gaikwad"},
  ];



gsap.registerPlugin(ScrollTrigger)

const AkirhsDetails = () => {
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
        <figure className="mainimg" data-gsap>
          <img src={harvex1} alt="" />
        </figure>

        <h3 className="dettext" data-gsap>
         A modern industrial identity designed around <br /> strength, reliability, and operational confidence.
        </h3>

        <div className="bigtextcontainer" ref={sectionRef}>
          <h2 ref={textRef}>Harvex</h2>
        </div>

        <div className="subloader" data-gsap>
          <video
            src={harvex2}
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
            <p data-gsap>Harvex had the operational capability <br /> and industry experience, <br /> but the brand presence lacked distinction.</p>
            <p data-gsap>The communication felt outdated. <br /> The visual system lacked consistency. <br /> And the business did not appear <br /> as advanced as the operations behind it.</p>
            <p data-gsap>The challenge was to create a presence <br /> that reflected precision, <br /> scale, and long-term dependability.</p>


          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={harvex3} alt="" />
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
                  <img src={harvex4} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={harvex5} alt="" />
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* Approach */}
        <div className="thechallange">
          <h3 data-gsap>The Approach</h3>

          <div className="paradiv">
            <p data-gsap>We approached the brand <br /> through the perspective of industrial clarity.</p>
            <p data-gsap>Not exaggerated positioning. <br /> Not unnecessary complexity.</p>
            <p data-gsap>From the identity system <br /> to the website experience, <br /> service communication, <br /> and digital presentation — <br /> every touchpoint was designed <br /> to feel structured, confident, and future-ready.</p>
          


          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={harvex6} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={harvex7} alt="" />
                </figure>
              </div>
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={harvex8} alt="" />
                </figure>
              </div>
              
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Identity</h3>

          <div className="paradiv">
            <p data-gsap>The resulting identity balances <br /> industrial robustness with modern restraint.</p>
            <p data-gsap>Bold layouts. <br /> Controlled typography. <br /> Clean hierarchy. <br /> Functional visual rhythm.</p>
            <p data-gsap>A system designed to communicate capability <br /> with greater precision and confidence.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={harvex9} alt="" />
                </figure>
              </div>

              <div className="col-lg-7">
                <figure data-gsap>
                  <img src={harvex10} alt="" />
                </figure>
              </div>
              <div className="col-lg-5">
                <figure data-gsap>
                  <img src={harvex11} alt="" />
                </figure>
              </div>



            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">
            <p data-gsap>Harvex now communicates <br /> with stronger authority, <br /> clearer positioning, <br /> and a more contemporary digital presence.</p>
            <p data-gsap>The business evolved <br /> from appearing like a conventional operator <br /> to feeling like a modern industrial partner.</p>
          </div>


        </div>

        <div className="scrilvideo">
          <div className="videocontainer" ref={videoScaleRef}>
                 {/* <video
                        src={akirhs8}
                        autoPlay
                        muted
                        loop
                        playsInline
                      /> */}
                      {/* <figure> */}
                        <img src={harvex12} alt="" />
                      {/* </figure> */}
            
          </div>
        </div>

          {/* <div className="soupimgsgal mb-5">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={akirhs9} alt="" />
                </figure>
              </div>

                 <div className="col-lg-6">
                <div className="maultiimg">
                  <figure data-gsap>
                    <img src={akirhs10} alt="" />
                  </figure>

                  <figure data-gsap>
                    <img src={akirhs11} alt="" />
                  </figure>
                </div>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={akirhs12} alt="" />
                </figure>
              </div>



            </div>
          </div> */}

       


        {/* Identity */}
        <div className="thechallange mt-5">
          <h3 data-gsap>Precis</h3>

          <div className="paradiv">

            <p data-gsap>Industrial brands are built <br /> through consistency over time.</p>
            <p data-gsap>Every decision across the system <br /> was designed to strengthen trust, <br /> improve clarity, <br /> and better reflect the professionalism <br /> already present within the organization.</p>
            <p data-gsap>The result is a brand presence <br /> that feels reliable, <br /> structured, <br /> and built for scale.</p>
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
        <FashionSlider slides={slides}/>

      </div>
    </div>

  )

}

export default AkirhsDetails;