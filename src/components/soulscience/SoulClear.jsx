
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import i1 from './../../assets/soulscience/i1.png';
import i2 from './../../assets/soulscience/i2.png';
import i3 from './../../assets/soulscience/i3.png';

gsap.registerPlugin(ScrollTrigger);

const SoulClear = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            const headings = gsap.utils.toArray('.soulclear-container h2');
            const images = gsap.utils.toArray('.soulclear-container img');

            gsap.set([ ...images], {
                opacity: 0,
              
            });
            gsap.set([...headings], {
                opacity: 0,
                y: 40
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top top',
                    end: '+=2000',
                    scrub: 1,
                    pin: true,
                    pinSpacing: true,
                    anticipatePin: 1
                }
            });

            headings.forEach((heading, index) => {

                // Heading fade in
                tl.to(heading, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power2.out'
                });

                // Corresponding image fade in
                if (images[index]) {
                    tl.to(images[index], {
                        opacity: 1,
                        // y: 0,
                        duration: 1,
                        ease: 'power2.out'
                    });
                }

            });

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="soulclear" ref={sectionRef}>
            <div className="soulclear-container">

                <h2>If the soul isn’t clear,</h2>
                <h2>the science won’t work,</h2>
                <h2>and the scale won’t last.</h2>

                <img src={i1} alt="Soul Clear 1" className="img1" />
                <img src={i2} alt="Soul Clear 2" className="img2" />
                <img src={i3} alt="Soul Clear 3" className="img3" />

            </div>
        </div>
    );
};

export default SoulClear;
