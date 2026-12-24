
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
        if (!sectionRef.current) return;

        let ctx;

        const initAnimation = () => {
            if (!sectionRef.current) return;

            // Remove previous animations before reinitializing
            if (ctx) ctx.revert();

            ctx = gsap.context(() => {
                const cards = gsap.utils.toArray(
                    '.flowcard',
                    sectionRef.current
                );

                if (!cards.length) return;

                gsap.set(cards, {
                    scale: 1,
                    y: 0,
                    transformOrigin: 'center top',
                    willChange: 'transform'
                });

                cards.forEach((card, index) => {
                    gsap.set(card, {
                        zIndex: index + 1
                    });
                });

                cards.forEach((card, index) => {
                    if (index === cards.length - 1) return;

                    gsap.to(card, {
                        scale: 0.7,
                        y: -30,
                        ease: 'none',

                        scrollTrigger: {
                            trigger: cards[index + 1],
                            start: 'top 80%',
                            end: 'top 25%',
                            scrub: 1.5,
                            invalidateOnRefresh: true
                        }
                    });
                });

            }, sectionRef);

            ScrollTrigger.refresh();
        };

        const images = sectionRef.current.querySelectorAll('img');

        const waitForImages = Promise.all(
            Array.from(images).map((img) => {
                if (img.complete) return Promise.resolve();

                return new Promise((resolve) => {
                    img.addEventListener('load', resolve, { once: true });
                    img.addEventListener('error', resolve, { once: true });
                });
            })
        );

        waitForImages.then(() => {
            requestAnimationFrame(() => {
                requestAnimationFrame(initAnimation);
            });
        });

        // Refresh when browser finishes loading
        const handleLoad = () => {
            ScrollTrigger.refresh();
        };

        window.addEventListener('load', handleLoad);

        return () => {
            window.removeEventListener('load', handleLoad);

            if (ctx) ctx.revert();
        };

    }, []);

    return (
        <section className="theflow" ref={sectionRef}>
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
                    <p>Creates Systems</p>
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
        </section>
    );
};

export default TheFlow;
