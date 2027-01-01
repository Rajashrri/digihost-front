
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import a1 from './../../assets/soulscience/1.png';
import a2 from './../../assets/soulscience/2.png';
import a3 from './../../assets/soulscience/3.png';

import { pinVars, queueRefresh } from './scrollUtils';

import Words from './Words';

gsap.registerPlugin(ScrollTrigger);

const Struggle = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            const headings = gsap.utils.toArray(
                '.struggle-main-heading h2'
            );

            const cards = gsap.utils.toArray(
                '.struggle-sub > div'
            );

            const box = sectionRef.current.querySelector(
                '.struggle-main'
            );

            const firstWords = headings[0].querySelectorAll(
                '.struggle-word'
            );

            const secondWords = headings[1].querySelectorAll(
                '.struggle-word'
            );

            gsap.set(headings, { opacity: 1 });

            gsap.set([...firstWords, ...secondWords], {
                opacity: 0,
                y: 40
            });

            gsap.set(cards, {
                opacity: 0,
                y: 60
            });

            gsap.set(box, {
                opacity: 0
            });

            const tl = gsap.timeline({
                scrollTrigger: pinVars(sectionRef.current, { start: 'top -10%', end: '+=2500', }),
            });

            tl.to(box, {
                opacity: 1,
                duration: 1
            });

            tl.to(firstWords, {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.25,
                ease: 'power2.out'
            });

            tl.to(firstWords, {
                opacity: 0,
                y: -40,
                duration: 1,
                stagger: 0.15,
                ease: 'power2.in'
            });

            tl.to(secondWords, {
                opacity: 1,
                y: 0,
                duration: 1,
                stagger: 0.25,
                ease: 'power2.out'
            });

            cards.forEach((card) => {
                tl.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power2.out'
                });
            });

        }, sectionRef);

        queueRefresh();

        return () => {
            ctx.revert();
        };

    }, []);

    return (
        <div className="struggle" ref={sectionRef}>
            <div className="struggle-main">

                <div className="struggle-main-heading">

                    <h2>
                        <Words className="struggle-word" text="Most businesses don’t struggle because they lack effort." />
                    </h2>

                    <h2>
                        <Words className="struggle-word" text="They struggle because" />
                    </h2>

                </div>

                <div className="struggle-sub">

                    <div>
                        <h1>Their identity feels disconnected</h1>
                        <figure>
                            <img src={a1} alt="Struggle 1" />
                        </figure>
                    </div>

                    <div>
                        <h1>Their systems feel fragmented,</h1>
                        <figure>
                            <img src={a2} alt="Struggle 2" />
                        </figure>
                    </div>

                    <div>
                        <h1>And their communication keeps changing.</h1>
                        <figure>
                            <img src={a3} alt="Struggle 3" />
                        </figure>
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Struggle;
