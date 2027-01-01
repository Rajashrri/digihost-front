import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import { queueRefresh } from './scrollUtils';

gsap.registerPlugin(ScrollTrigger);

const WhatBeginsToChange = () => {

    const sectionRef = useRef(null);

    useEffect(() => {

        const ctx = gsap.context(() => {

            const contents = gsap.utils.toArray('.flex1');

            gsap.set(contents, {
                opacity: 0,
                y: 60
            });

            // Content reveal one by one
            contents.forEach((content) => {

                gsap.to(content, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: content,
                        start: 'top 75%',
                        end: 'top 45%',
                        scrub: 1
                    }
                });

            });

            // Both lines grow together with the scroll
            gsap.fromTo(
                '.linegroup .line',
                { height: 500 },
                {
                    height: () => sectionRef.current.querySelector('.linegroup').offsetHeight,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '.maincont1',
                        start: 'top 70%',
                        end: 'bottom bottom',
                        scrub: 1,
                        invalidateOnRefresh: true
                    }
                }
            );

        }, sectionRef);

        queueRefresh();

        return () => ctx.revert();

    }, []);

    return (
        <div className='whatmain' ref={sectionRef}>
            <div className="whatcontainer">

                <div className="maindiv1">

                    <h1>What begins to change</h1>

                    <div className="maincont1">

                        <div className="pose">
                            <div className="linegroup">
                                <div className="line"></div>
                                <div className="line"></div>
                            </div>
                        </div>

                        <div className='poshgda'>

                            <div className="flex1 right">
                                <div className="felcont">
                                    <h2>Your marketing starts feeling connected.</h2>
                                    <p>Instead of random posts, disconnected ads, and inconsistent communication, people begin experiencing one clear brand.</p>
                                </div>
                            </div>

                            <div className="flex1 left">
                                <div className="felcont">
                                    <h2>Your brand starts becoming recognizable.</h2>
                                    <p>Not because you posted more, but because people begin remembering you more clearly.</p>
                                </div>
                            </div>

                            <div className="flex1 right">
                                <div className="felcont">
                                    <h2>Your website starts working like a business tool.</h2>
                                    <p>Not just something people visit once and forget.</p>
                                </div>
                            </div>

                            <div className="flex1 left">
                                <div className="felcont">
                                    <h2>Your content stops chasing trends all the time.</h2>
                                    <p>And starts building familiarity instead.</p>
                                </div>
                            </div>

                            <div className="flex1 right">
                                <div className="felcont">
                                    <h2>Growth starts feeling intentional.</h2>
                                    <p>Not reactive. <br />Not random. <br />Not rushed.</p>
                                </div>
                            </div>

                            <div className="flex1 left">
                                <div className="felcont">
                                    <h2>You stop building for attention alone.</h2>
                                    <p>And start building long-term trust.</p>
                                </div>
                            </div>

                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default WhatBeginsToChange;