import React, { useEffect, useRef } from "react"
import usePortfolioGsapAos from "../hooks/usePortfolioGsapAos";
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import kalsaria1 from "../../assets/soup/kalsaria1.webp"
import kalsaria2 from "../../assets/soup/kalsaria2.webp"
import kalsaria3 from "../../assets/soup/kalsaria3.webp"
import kalsaria4 from "../../assets/soup/kalsaria4.webp"
import kalsaria5 from "../../assets/soup/kalsaria5.webp"
import kalsaria6 from "../../assets/soup/kalsaria6.webp"
import kalsaria7 from "../../assets/soup/kalsaria7.webp"
import kalsaria8 from "../../assets/soup/kalsaria8.webp"
import kalsaria9 from "../../assets/soup/kalsaria9.webp"
import kalsaria10 from "../../assets/soup/kalsaria10.webp"
import kalsaria11 from "../../assets/soup/kalsaria11.webp"
import kalsaria12 from "../../assets/soup/kalsaria12.webp"
import kalsaria13 from "../../assets/soup/kalsaria12.webp"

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

const KalsariaDetails = () => {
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
          <img src={kalsaria1} alt="" />
        </figure>

        <h3 data-gsap className="dettext">A construction identity designed around <br /> trust, precision, and long-term vision.</h3>

        <div className="bigtextcontainer" ref={sectionRef}>
          <h2 ref={textRef}>Kalsaria</h2>
        </div>

       <div className="soupimgsgal mb-5">
              <div className="row">
                <div className="col-lg-12">
                  <figure>
                    <img src={kalsaria2} alt="" />
                  </figure>
                </div>
                <div className="col-lg-6">
                  <figure>
                    <img src={kalsaria3} alt="" />
                  </figure>
                </div>
                <div className="col-lg-6">
                  <figure>
                    <img src={kalsaria4} alt="" />
                  </figure>
                </div>
        </div>
        </div>

     

        {/* Challenge */}
        <div className="thechallange">
          <h3 data-gsap>The Challenge</h3>

          <div className="paradiv">
            <p data-gsap>Kalsaria Construction had years of experience, <br /> strong execution capability, <br /> and on-ground credibility — <br /> but the brand presence lacked the confidence <br /> of a modern construction company.</p>
            <p data-gsap>The communication felt inconsistent. <br /> The visual identity lacked structure. <br /> And the scale of the work <br /> was not being reflected digitally.</p>


          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={kalsaria5} alt="" />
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
                  <img src={kalsaria6} alt="" />
                </figure>
              </div>
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={kalsaria7} alt="" />
                </figure>
              </div>
            </div>
          </div>
        </div>

        {/* Approach */}
        <div className="thechallange">
          <h3 data-gsap>The Approach</h3>

          <div className="paradiv">
            <p data-gsap>We approached the brand <br /> through the lens of structural confidence.</p>
            <p data-gsap>Construction is not only about buildings. <br /> It is about reliability, <br /> planning, <br /> and trust built over time.</p>
            <p data-gsap>From the identity system <br /> to digital communication, <br /> project presentation, <br /> and website structure — <br /> every touchpoint was designed <br /> to feel organized, dependable, and contemporary.</p>
   
          


          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={kalsaria8} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={kalsaria9} alt="" />
                </figure>
              </div>
              
              
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Identity</h3>

          <div className="paradiv">
            <p data-gsap>The resulting identity balances <br /> industrial solidity with modern clarity.</p>
            <p data-gsap>Strong typography. <br /> Structured layouts. <br /> Clean visual hierarchy. <br /> Controlled communication.</p>
            <p data-gsap>A system designed to communicate capability <br /> without unnecessary noise.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={kalsaria10} alt="" />
                </figure>
              </div>
              
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">
            <p data-gsap>Kalsaria Construction now communicates <br /> with greater consistency, <br /> stronger authority, <br /> and a more refined digital presence.</p>
            <p data-gsap>The brand evolved <br /> from appearing like a conventional contractor <br /> to feeling like a structured construction partner.</p>


          </div>


        </div>

      

          <div className="soupimgsgal mb-5">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={kalsaria11} alt="" />
                </figure>
              </div>

               
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={kalsaria12} alt="" />
                </figure>
              </div>



            </div>
          </div>

       


        {/* Identity */}
        <div className="thechallange mt-5">
          <h3 data-gsap>Precis</h3>

          <div className="paradiv">
            <p data-gsap>In construction, <br /> perception is shaped long before execution begins.</p>
            <p data-gsap>Every decision across the system <br /> was designed to strengthen credibility, <br /> improve clarity, <br /> and better reflect the discipline <br /> behind the business.</p>
            <p data-gsap>The result is a brand presence <br /> that feels grounded, <br /> professional, <br /> and built for long-term growth.</p>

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

export default KalsariaDetails;