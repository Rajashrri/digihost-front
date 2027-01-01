
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import soul1 from './../../assets/soulscience/soul1.png';
import science1 from './../../assets/soulscience/science1.png';
import scale1 from './../../assets/soulscience/scale1.png';

import { queueRefresh } from './scrollUtils';

gsap.registerPlugin(ScrollTrigger);

const CARDS = [
    {
        key: 'soul',
        title: 'Soul',
        text: 'Creates perception',
        img: soul1
    },
    {
        key: 'science',
        title: 'Science',
        text: 'Creates Systems',
        img: science1
    },
    {
        key: 'scale',
        title: 'Scale',
        text: 'Creates Momentum',
        img: scale1
    }
];

const TheFlow = () => {

    const sectionRef = useRef(null);

    useLayoutEffect(() => {

        const section = sectionRef.current;

        if (!section) return;

        const mm = gsap.matchMedia();

        mm.add(
            '(prefers-reduced-motion: no-preference)',
            () => {

                const ctx = gsap.context(() => {

                    const cards = gsap.utils.toArray('.flowcard');

                    if (cards.length !== 3) return;

                    const [soul, science, scale] = cards;

                    const soulFigure = soul.querySelector('figure');
                    const scienceFigure = science.querySelector('figure');

                    // Dynamic card positions
                    const getOffset = (value) => {
                        return () => soul.offsetWidth * value;
                    };

                    // Initial position
                    gsap.set(cards, {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        transformOrigin: 'center top',
                        force3D: true
                    });

                    // Soul initial state
                    gsap.set(soul, {
                        y: 30,
                        scale: 0.98,
                        opacity: 0,
                        zIndex: 1
                    });

                    // Science initial state
                    gsap.set(science, {
                        y: () => window.innerHeight,
                        scale: 1,
                        zIndex: 2
                    });

                    // Scale initial state
                    gsap.set(scale, {
                        y: () => window.innerHeight,
                        scale: 1,
                        zIndex: 3
                    });

                    gsap.set([soulFigure, scienceFigure], {
                        autoAlpha: 1
                    });

                    // Main animation
                    const tl = gsap.timeline({

                        scrollTrigger: {

                            trigger: section,

                            start: 'top -10%',

                            end: '+=2200',

                            scrub: 1,

                            pin: true,

                            pinSpacing: true,

                            anticipatePin: 0,

                            invalidateOnRefresh: true

                        }

                    });

                    // STEP 0: Soul card appears after scrolling
                    tl.to(soul, {
                        y: 0,
                        scale: 1,
                        opacity: 1,
                        duration: 0.5,
                        ease: 'power2.out'
                    }, 0.3);

                    // STEP 1: Science comes up
                    tl.to(science, {
                        y: getOffset(0.23),
                        duration: 1,
                        ease: 'none'
                    }, 0.8);

                    // Soul moves backward
                    tl.to(soul, {
                        scale: 0.913,
                        duration: 1,
                        ease: 'none'
                    }, 0.8);

                    // Hide Soul image
                    tl.to(soulFigure, {
                        autoAlpha: 0,
                        duration: 0.5
                    }, 1.3);


                    // STEP 2: Scale comes up
                    tl.to(scale, {
                        y: getOffset(0.55),
                        duration: 1,
                        ease: 'none'
                    }, 2);

                    // Science moves backward
                    tl.to(science, {
                        scale: 0.913,
                        duration: 1,
                        ease: 'none'
                    }, 2);

                    // Soul becomes smaller
                    tl.to(soul, {
                        scale: 0.75,
                        duration: 1,
                        ease: 'none'
                    }, 2);

                    // Hide Science image
                    tl.to(scienceFigure, {
                        autoAlpha: 0,
                        duration: 0.5
                    }, 2.5);

                    // Hold final frame
                    tl.to({}, {
                        duration: 0.6
                    });

                }, section);

                return () => ctx.revert();

            }
        );

        // Reduced motion
        mm.add(
            '(prefers-reduced-motion: reduce)',
            () => {

                const cards = section.querySelectorAll('.flowcard');

                if (cards.length !== 3) return;

                const [soul, science, scale] = cards;

                gsap.set(soul, {
                    scale: 0.75,
                    y: 0,
                    opacity: 1,
                    zIndex: 1
                });

                gsap.set(science, {
                    scale: 0.913,
                    y: () => soul.offsetWidth * 0.26,
                    zIndex: 2
                });

                gsap.set(scale, {
                    scale: 1,
                    y: () => soul.offsetWidth * 0.58,
                    zIndex: 3
                });

                gsap.set([
                    soul.querySelector('figure'),
                    science.querySelector('figure')
                ], {
                    autoAlpha: 0
                });

            }
        );

        queueRefresh();

        return () => {
            mm.revert();
        };

    }, []);

    return (

        <section className="theflow" ref={sectionRef}>

            <h1>The Flow</h1>

            <div className="flow-stack">

                {CARDS.map(({ key, title, text, img }) => (

                    <div
                        className={`flowcard flowcard-${key}`}
                        key={key}
                    >

                        <h2>{title}</h2>

                        <p>{text}</p>

                        <figure>
                            <img
                                src={img}
                                alt={title}
                            />
                        </figure>

                    </div>

                ))}

            </div>

        </section>

    );

};

export default TheFlow;
           
