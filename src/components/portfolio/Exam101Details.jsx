import React, { useEffect, useRef } from "react"
import usePortfolioGsapAos from "../hooks/usePortfolioGsapAos";
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

import exam from "../../assets/soup/exam.webp"
import exam1 from "../../assets/soup/exam1.webp"
import exam2 from "../../assets/soup/exam2.webp"
import exam3 from "../../assets/soup/exam3.webp"
import exam4 from "../../assets/soup/exam4.webp"
import exam5 from "../../assets/soup/exam5.webp"
import exam6 from "../../assets/soup/exam6.webp"
import exam7 from "../../assets/soup/exam7.webp"
import exam8 from "../../assets/soup/exam8.webp"
import exam9 from "../../assets/soup/exam9.webp"
import exam10 from "../../assets/soup/exam10.mp4"
import exam11 from "../../assets/soup/exam11.webp"
import exam12 from "../../assets/soup/exam12.webp"
import exam13 from "../../assets/soup/exam13.webp"
import akirhs4 from "../../assets/soup/akirhs4.webp"
import akirhs5 from "../../assets/soup/akirhs5.webp"
import akirhs6 from "../../assets/soup/akirhs6.webp"
import akirhs7 from "../../assets/soup/akirhs7.webp"
import akirhs9 from "../../assets/soup/akirhs9.webp"
import akirhs10 from "../../assets/soup/akirhs10.webp"
import akirhs11 from "../../assets/soup/akirhs11.webp"
import akirhs12 from "../../assets/soup/akirhs12.webp"
import examvideo from "../../assets/soup/examvideo.mp4"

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

const Exam101Details = () => {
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
          <img src={exam} alt="" />
        </figure>

        <h3 className="dettext" data-gsap>
        An education brand designed to feel <br /> accessible, motivating, and digitally native.
        </h3>

        <div className="bigtextcontainer" ref={sectionRef}>
          <h2 ref={textRef}>Exam101</h2>
        </div>

        <div className="subloader" data-gsap>
          <video
            src={examvideo}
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
            <p data-gsap>Exam 101 needed more than visibility.</p>
            <p data-gsap>It needed a system that could connect with students and parents in a highly competitive education space.</p>
            <p data-gsap>The communication lacked distinction. The identity felt generic. And the digital experience did not reflect the scale of the platform’s ambition.</p>
     


          </div>

          <div className="soupimgsgal">
            <div className="row">
                  <div className="col-lg-6">
                <div className="maultiimg">
                  <figure data-gsap>
                    <img src={exam1} alt="" />
                  </figure>

                  <figure data-gsap>
                    <img src={exam2} alt="" />
                  </figure>

                  
                </div>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={exam3} alt="" />
                </figure>
              </div>

          

              {/* <div className="col-lg-6">
                <figure data-gsap>
                  <img src={akirhs2} alt="" />
                </figure>
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={akirhs3} alt="" />
                </figure>
              </div> */}
            </div>
          </div>
        </div>

        {/* Approach */}
        <div className="thechallange">
          <h3 data-gsap>The Approach</h3>

          <div className="paradiv">
            <p data-gsap>We approached the brand <br /> through the psychology of learning.</p>
            <p data-gsap>Students seek clarity. <br /> Parents seek trust.</p>
            <p data-gsap>From the identity system <br /> to the application experience, <br /> website structure, <br /> and communication — <br />every touchpoint was designed  <br />to feel simpler, sharper, and easier to navigate.</p>
          


          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={exam4} alt="" />
                </figure>
              </div>
              <div className="col-lg-5">
                <figure data-gsap>
                  <img src={exam5} alt="" />
                </figure>
              </div>
              <div className="col-lg-7">
                <figure data-gsap>
                  <img src={exam6} alt="" />
                </figure>
              </div>
              
            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Identity</h3>

          <div className="paradiv">
            <p data-gsap>The resulting identity balance <br />senergy with structure.</p>
            <p data-gsap>Bold visual hierarchy. <br /> Clear navigation. <br /> Youthful but controlled communication. <br /> Digitally adaptive layouts.</p>
            <p data-gsap>A system designed to feel approachable,<br /> without losing credibility.</p>
          </div>

          <div className="soupimgsgal">
            <div className="row">
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={exam7} alt="" />
                </figure>
              </div>

              <div className="col-lg-6">
               <div className="maultiimg">
                  <figure data-gsap>
                    <img src={exam8} alt="" />
                  </figure>

                  <figure data-gsap>
                    <img src={exam9} alt="" />
                  </figure>

                  
                </div>
              </div>



            </div>
          </div>
        </div>

        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>The Outcome</h3>

          <div className="paradiv">
            <p data-gsap>Exam 101 now communicates <br /> with greater consistency, <br /> stronger recall, <br /> and a more engaging digital presence</p>
            <p data-gsap>The platform evolved <br /> from appearing like another education portal <br /> to feeling like a modern learning ecosystem.</p>
           
          </div>


        </div>

        <div className="scrilvideo">
          <div className="videocontainer" ref={videoScaleRef}>
                 <video
                        src={exam10}
                        autoPlay
                        muted
                        loop
                        playsInline
                      />
            
          </div>
        </div>

          <div className="soupimgsgal mb-5">
            <div className="row">
              <div className="col-lg-12">
                <figure data-gsap>
                  <img src={exam11} alt="" />
                </figure>
              </div>

                 <div className="col-lg-6">
                  <figure data-gsap>
                    <img src={exam12} alt="" />
                  </figure>

                
              </div>
              <div className="col-lg-6">
                <figure data-gsap>
                  <img src={exam13} alt="" />
                </figure>
              </div>



            </div>
          </div>

       


        {/* Identity */}
        <div className="thechallange">
          <h3 data-gsap>Precis</h3>

          <div className="paradiv">
            <p data-gsap>Educational brands often focus only <br /> on information delivery.</p>
            <p data-gsap>But learning is also emotional.</p>
            <p data-gsap>Confidence, <br /> clarity, <br /> and ease of understanding <br /> shape how students engage with a platform.</p>
            <p data-gsap>Every decision across the system <br /> was designed to reduce friction <br /> and create a more intuitive experience.</p>
            <p data-gsap>The result is a brand presence <br /> that feels focused, <br /> accessible, <br /> and built for the next generation of learners.</p>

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

export default Exam101Details;