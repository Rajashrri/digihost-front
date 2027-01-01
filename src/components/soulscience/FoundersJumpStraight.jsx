
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import ads from "./../../assets/soulscience/ads.jpg";
import campaigns from "./../../assets/soulscience/campaigns.jpg";
import social from "./../../assets/soulscience/social.jpg";

import { queueRefresh } from './scrollUtils';

gsap.registerPlugin(ScrollTrigger);

const FoundersJumpStraight = () => {
    const sectionRef = useRef(null);

    useEffect(() => {

        const mm = gsap.matchMedia();

        // DESKTOP ANIMATION
        mm.add("(min-width: 768px)", () => {

            const ctx = gsap.context(() => {

                const words = gsap.utils.toArray('.founder-word');
                const images = gsap.utils.toArray('.imgcontainer-content');
                const para = gsap.utils.toArray('.sechead p');

                gsap.set([...para, ...words, ...images], { opacity: 0, y: 20 });

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top top',
                        end: '+=1800',
                        scrub: 1,
                        pin: true,
                        anticipatePin: 1,
                        invalidateOnRefresh: true
                    }
                });

                // First paragraph
                tl.to(para[0], {
                    opacity: 1,
                    y: 0,
                    duration: 1
                });

                // Words and images sequence
                words.forEach((word, index) => {

                    tl.to(word, {
                        opacity: 1,
                        y: 0,
                        duration: 1
                    });

                    if (images[index]) {
                        tl.to(images[index], {
                            opacity: 1,
                            y: 0,
                            duration: 1
                        });
                    }

                });

                // Last paragraph
                tl.to(para[1], {
                    opacity: 1,
                    y: 0,
                    duration: 1
                });

            }, sectionRef);

            return () => ctx.revert();
        });


        // MOBILE ANIMATION - ONLY FADE IN
        mm.add("(max-width: 767px)", () => {

            const ctx = gsap.context(() => {

                const elements = gsap.utils.toArray(
                    '.sechead p, .founder-word, .imgcontainer-content',
                    sectionRef.current
                );

                gsap.set(elements, {
                    opacity: 0,
                    y: 20
                });

                elements.forEach((element, index) => {

                    gsap.to(element, {
                        opacity: 1,
                        y: 0,
                        duration: 0.7,
                        ease: 'power2.out',
                        delay: index * 0.15,
                        scrollTrigger: {
                            trigger: element,
                            start: 'top 90%',
                            toggleActions: 'play none none none'
                        }
                    });

                });

            }, sectionRef);

            return () => ctx.revert();
        });

        queueRefresh();

        return () => mm.revert();

    }, []);

    return (
        <div className="founders-jump-straight" ref={sectionRef}>

            <div className="sechead">
                <p>Most founders jump straight into</p>

                <h2>
                    <span className="founder-word">Ads. Content.</span>{' '}
                    <span className="founder-word">Campaigns.</span>{' '}
                    <span className="founder-word">Social Media</span>
                </h2>

                <p className="para">
                    Before defining what their brand actually feels like.
                </p>
            </div>

            <div className="imgcontainer">

                <div className="imgcontainer-content">
                    <img src={ads} alt="Ads" />
                </div>

                <div className="imgcontainer-content">
                    <img src={campaigns} alt="Campaigns" />
                </div>

                <div className="imgcontainer-content">
                    <img src={social} alt="Social Media" />
                </div>

            </div>

        </div>
    );
};

export default FoundersJumpStraight;
