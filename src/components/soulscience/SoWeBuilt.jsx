
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import built1 from './../../assets/soulscience/built1.png';
import built2 from './../../assets/soulscience/built2.png';
import built3 from './../../assets/soulscience/built3.png';

import { pinVars, queueRefresh } from './scrollUtils';

import Words from './Words';

gsap.registerPlugin(ScrollTrigger);

const SoWeBuilt = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            const headings = gsap.utils.toArray(
                '.so-we-built-container .sec-heading h2'
            );

            const images = gsap.utils.toArray(
                '.so-we-built-container .sec-img img'
            );

            const allWords = sectionRef.current.querySelectorAll(
                '.sowebuilt-word'
            );

            gsap.set(allWords, {
                opacity: 0
            });

            gsap.set(images, {
                opacity: 0
            });

            const tl = gsap.timeline({
                scrollTrigger: pinVars(sectionRef.current, {
                    start: 'top top',
                    end: '+=2500',
                }),
            });

            headings.forEach((heading, index) => {

                const words = heading.querySelectorAll(
                    '.sowebuilt-word'
                );

                tl.to(words, {
                    opacity: 1,
                    duration: 1,
                    stagger: 0.25,
                    ease: 'power2.out'
                });

                if (images[index - 1]) {
                    tl.to(images[index - 1], {
                        opacity: 1,
                        duration: 1,
                        ease: 'power2.out'
                    });
                }

            });

        }, sectionRef);

        queueRefresh();

        return () => {
            ctx.revert();
        };

    }, []);

    return (
        <div className='so-we-built' ref={sectionRef}>
            <div className='so-we-built-container'>

                <div className='sec-heading'>

                    <h2>
                        <Words
                            className="sowebuilt-word"
                            text="So we built a system that does what most agencies avoid:"
                        />
                    </h2>

                    <h2>
                        <Words
                            className="sowebuilt-word"
                            text="We begin with truth,"
                        />
                    </h2>

                    <h2>
                        <Words
                            className="sowebuilt-word"
                            text="build with intelligence,"
                        />
                    </h2>

                    <h2>
                        <Words
                            className="sowebuilt-word"
                            text="and grow with intent."
                        />
                    </h2>

                </div>

                <div className='sec-img'>
                    <div className="row">

                        <div className="col-lg-4 col-md-12 col-sm-12">
                            <figure>
                                <img src={built1} alt="So We Built 1" />
                            </figure>
                        </div>

                        <div className="col-lg-4 col-md-12 col-sm-12">
                            <figure>
                                <img src={built2} alt="So We Built 2" />
                            </figure>
                        </div>

                        <div className="col-lg-4 col-md-12 col-sm-12">
                            <figure>
                                <img src={built3} alt="So We Built 3" />
                            </figure>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default SoWeBuilt;
