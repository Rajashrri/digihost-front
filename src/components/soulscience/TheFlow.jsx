
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import soul1 from './../../assets/soulscience/soul1.png';
import science1 from './../../assets/soulscience/science1.png';
import scale1 from './../../assets/soulscience/scale1.png';

gsap.registerPlugin(ScrollTrigger);

const TheFlow = () => {

    const sectionRef = useRef(null);

    useEffect(() => {

        const ctx = gsap.context(() => {

            const cards = gsap.utils.toArray('.flowcard');

            // Default size and stacking order
            gsap.set(cards, {
                scale: 1,
                transformOrigin: 'center top'
            });

            cards.forEach((card, index) => {
                gsap.set(card, {
                    zIndex: index + 1
                });
            });

            // Previous card reduces when next card arrives
            cards.forEach((card, index) => {

                if (index < cards.length - 1) {

                    gsap.to(card, {
                        scale: 0.7,
                        y: -30,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: cards[index + 1],
                            start: 'top 70%',
                            end: 'top 20%',
                            scrub: 1
                        }
                    });

                }

            });

        }, sectionRef);

        return () => ctx.revert();

    }, []);

    return (
        <div className='theflow' ref={sectionRef}>

            <div className="container">

                <h1>The Flow</h1>

                <div className="flowcard">
                    <h2>Soul</h2>
                    <p>Creates perception</p>
                    <figure>
                        <img src={soul1} alt="Soul" />
                    </figure>
                </div>

                <div className="flowcard">
                    <h2>Science</h2>
                    <p>Created Systems</p>
                    <figure>
                        <img src={science1} alt="Science" />
                    </figure>
                </div>

                <div className="flowcard">
                    <h2>Scale</h2>
                    <p>Creates Momentum</p>
                    <figure>
                        <img src={scale1} alt="Scale" />
                    </figure>
                </div>

            </div>

        </div>
    );
};

export default TheFlow;
