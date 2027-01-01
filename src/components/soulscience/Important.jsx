
import React, { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import que from './../../assets/soulscience/que.png';

import { pinVars, queueRefresh } from './scrollUtils';

gsap.registerPlugin(ScrollTrigger);

const Important = () => {
    const sectionRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {

            const heading = sectionRef.current.querySelector(
                '.important-content p'
            );

            const h2e = sectionRef.current.querySelector(
                '.important-head h2'
            );

            const questions = sectionRef.current.querySelectorAll(
                '.important-que img'
            );

            const chars = heading.querySelectorAll('.typing-char');
            const cursor = heading.querySelector('.typing-cursor');

            const headingWords = h2e.querySelectorAll('.typing-word');

            // Initial states
            gsap.set(chars, {
                opacity: 0
            });

            gsap.set(questions, {
                opacity: 0,
                scale: 0,
                transformOrigin: 'center'
            });

            gsap.set(h2e, {
                opacity: 1
            });

            gsap.set(headingWords, {
                opacity: 0,
                y: 30
            });

            const tl = gsap.timeline({
                scrollTrigger: pinVars(sectionRef.current, {
                    start: 'top 0%',
                    end: '+=3500'
                })
            });

            // Typing animation
            tl.to(chars, {
                opacity: 1,
                duration: 0.01,
                stagger: 0.6,
                ease: 'none'
            });

            // Cursor disappear
            tl.to(cursor, {
                opacity: 0,
                duration: 0.8
            });

            // Question marks appear one by one
            questions.forEach((question) => {
                tl.to(question, {
                    opacity: 1,
                    scale: 1,
                    duration: 0.8,
                    ease: 'back.out(2)'
                });
            });

            // Typing text disappear
            tl.to(chars, {
                opacity: 0,
                duration: 0.6,
                ease: 'none'
            });

            // Question marks disappear
            tl.to(questions, {
                opacity: 0,
                scale: 0,
                duration: 2,
                ease: 'none'
            });

            // H2 - word by word reveal on scroll
            tl.to(headingWords, {
                opacity: 1,
                y: 0,
                duration: 5,
                stagger: 0.5,
                ease: 'none'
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
                        <span className="typing-char" key={i}>
                            {char}
                        </span>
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
                        <span className="typing-word">What’s</span>{' '}
                        <span className="typing-word">Stopping</span>{' '}
                        <span className="typing-word">my</span>{' '}
                        <span className="typing-word">brand</span>
                        <br />
                        <span className="typing-word">From</span>{' '}
                        <span className="typing-word">becoming</span>{' '}
                        <span className="typing-word">the</span>{' '}
                        <span className="typing-word">obvious</span>{' '}
                        <span className="typing-word">choice?</span>
                    </h2>
                </div>

            </div>
        </div>
    );
};

export default Important;
