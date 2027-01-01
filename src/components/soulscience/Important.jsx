
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import que from './../../assets/soulscience/que.png';

import { pinVars, queueRefresh } from './scrollUtils';

gsap.registerPlugin(ScrollTrigger);

// /
const Important = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            const heading = sectionRef.current.querySelector('.important-content p');
            const h2e = sectionRef.current.querySelector('.important-head h2');
            const questions = gsap.utils.toArray('.important-que img');

            const chars = heading.querySelectorAll('.typing-char');
            const cursor = heading.querySelector('.typing-cursor');

            gsap.set(chars, { opacity: 0 });

            gsap.set(questions, {
                opacity: 0,
                scale: 0,
                transformOrigin: 'center'
            });
            gsap.set(h2e, {
                opacity: 0,
                // scale: 0,
                // transformOrigin: 'center'
            });

            const tl = gsap.timeline({
                scrollTrigger: pinVars(sectionRef.current, { start: 'top 0%', end: '+=1800' }),
            });

            // Typing animation
            tl.to(chars, {
                opacity: 1,
                duration: 0.01,
                stagger: 0.14,
                ease: 'none'
            });
          

            // Cursor disappear
            tl.to(cursor, {
                opacity: 0,
                duration: 0.2
            });

            // Question marks appear one by one
            questions.forEach((question) => {
                tl.to(question, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.5,
                    ease: 'back.out(2)'
                });
            });
                 tl.to(chars, {
                opacity: 0,
                duration: 0.01,
                // stagger: 0.14,
                ease: 'none'
            });
          
                // questions.forEach((question) => {
                tl.to(questions, {
                    opacity: 0,
                    scale: 1,
                    duration: 0.5,
                    ease: 'back.out(2)'
                });
            // });
              tl.to(h2e, {
                opacity: 1,
                    // scale: 1,
                    duration: 0.5,
                    ease: 'back.out(2)'
            });

        }, sectionRef);

        queueRefresh();

        return () => ctx.revert();
    }, []);

    return (
        <div className="important" ref={sectionRef}>
            <div className="important-content">

                <p>
                    {Array.from('but skip the most important question').map((char, i) => (
                        <span className="typing-char" key={i}>{char}</span>
                    ))}
                    <span className="typing-cursor" />
                </p>

                <div className="important-que">
                    <div>
                        <img src={que} alt="Question mark" />
                    </div>
                    <div>
                        <img src={que} alt="Question mark" />
                    </div>
                    <div>
                        <img src={que} alt="Question mark" />
                    </div>
                </div>

                <div className="important-head">
                    <h2>
                        What’s Stopping my brand <br />
                        From becoming the obvious choice?
                    </h2>
                </div>

            </div>
        </div>
    );
};

export default Important;
    