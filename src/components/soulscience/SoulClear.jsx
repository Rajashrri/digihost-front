
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import i1 from './../../assets/soulscience/i1.png';
import i2 from './../../assets/soulscience/i2.png';
import i3 from './../../assets/soulscience/i3.png';

import { pinVars, queueRefresh } from './scrollUtils';

import Words from './Words';

gsap.registerPlugin(ScrollTrigger);

const SoulClear = () => {

    const sectionRef = useRef(null);

    useLayoutEffect(() => {

        const ctx = gsap.context(() => {

            const headings = gsap.utils.toArray(
                '.soulclear-container h2'
            );

            const images = gsap.utils.toArray(
                '.soulclear-container img'
            );

            const allWords = sectionRef.current.querySelectorAll(
                '.soulclear-word'
            );

            // Initial states
            gsap.set(allWords, {
                opacity: 0,
                // y: 40
            });

            gsap.set(images, {
                opacity: 0,
                y: 40,
                // scale: 0.95
            });

            // Scroll Timeline
            const tl = gsap.timeline({
                scrollTrigger: pinVars(sectionRef.current, {
                    start: 'top top',
                    end: '+=2000'
                })
            });

            headings.forEach((heading, index) => {

                const words = heading.querySelectorAll(
                    '.soulclear-word'
                );

                // Heading and corresponding image appear together
                const image = images[index];

                // Word by word reveal
                tl.to(words, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.25,
                    ease: 'power2.out'
                });

                // Corresponding image reveal
                if (image) {
                    tl.to(image, {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    }, '<');
                }

            });

        }, sectionRef);

        queueRefresh();

        return () => {
            ctx.revert();
        };

    }, []);

    return (

        <div className="soulclear" ref={sectionRef}>

            <div className="soulclear-container">

                <h2>
                    <Words
                        className="soulclear-word"
                        text="If the soul isn’t clear,"
                    />
                </h2>

                <h2>
                    <Words
                        className="soulclear-word"
                        text="the science won’t work,"
                    />
                </h2>

                <h2>
                    <Words
                        className="soulclear-word"
                        text="and the scale won’t last."
                    />
                </h2>

                <img
                    src={i1}
                    alt="Soul Clear 1"
                    className="img1"
                />

                <img
                    src={i2}
                    alt="Soul Clear 2"
                    className="img2"
                />

                <img
                    src={i3}
                    alt="Soul Clear 3"
                    className="img3"
                />

            </div>

        </div>

    );

};

export default SoulClear;
