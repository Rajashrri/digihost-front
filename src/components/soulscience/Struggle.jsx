
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import a1 from './../../assets/soulscience/1.png';
import a2 from './../../assets/soulscience/2.png';
import a3 from './../../assets/soulscience/3.png';

gsap.registerPlugin(ScrollTrigger);

const Struggle = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            const headingcontainer = gsap.utils.toArray(
                '.struggle-main-heading'
            );
            const headings = gsap.utils.toArray(
                '.struggle-main-heading h2'
            );

            const cards = gsap.utils.toArray(
                '.struggle-sub > div'
            );
            const box = gsap.utils.toArray(
                '.struggle .struggle-main'
            );

            gsap.set(headings, {
                opacity: 0,
                y: 40
            });

            gsap.set(cards, {
                opacity: 0,
                y: 60
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top -30px',
                    end: '+=2500',
                    scrub: 1,
                    pin: true,
                    pinSpacing: true,
                    anticipatePin: 1
                }
            });

            // First scroll - First heading
            tl.to(box, {
                opacity: 1,
                duration: 1
            });
            tl.to(headings[0], {
                opacity: 1,
                y: 0,
                duration: 1
            });

            // Second scroll - First heading out
            tl.to(headings[0], {
                opacity: 0,
                y: -40,
                duration: 1,
               
            });
            tl.to(headingcontainer, {
                marginTop: '100px',
               
            });
            

            // Third scroll - Second heading
            tl.to(headings[1], {
                opacity: 1,
                y: 0,
                duration: 1
            });

            // Fourth scroll - Second heading out
            // tl.to(headings[1], {
            //     opacity: 0,
            //     y: -40,
            //     duration: 1
            // });

            // Cards one by one
            cards.forEach((card) => {
                tl.to(card, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power2.out'
                });
            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="struggle" ref={sectionRef}>
            <div className="struggle-main">

                <div className="struggle-main-heading">

                    <h2>Most businesses don’t struggle because they lack effort.</h2>

                    <h2>They struggle because</h2>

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
