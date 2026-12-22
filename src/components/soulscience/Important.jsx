
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Important = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {

            const heading = sectionRef.current.querySelector('.important-content p');
            const questions = gsap.utils.toArray('.important-que img');

            const originalText = heading.innerText;

            // Prepare heading for typing
            heading.innerHTML = '';

            const textSpan = document.createElement('span');
            textSpan.textContent = originalText;
            heading.appendChild(textSpan);

            const cursor = document.createElement('span');
            cursor.className = 'typing-cursor';
            cursor.textContent = '';
            heading.appendChild(cursor);

            gsap.set(textSpan, {
                clipPath: 'inset(0 100% 0 0)'
            });

            gsap.set(questions, {
                opacity: 0,
                scale: 0,
                transformOrigin: 'center'
            });

            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 30% ',
                    end: '+=1800',
                    scrub: 1,
                    pin: true,
                    pinSpacing: true,
                    anticipatePin: 1
                }
            });

            // Typing animation
            tl.to(textSpan, {
                clipPath: 'inset(0 0% 0 0)',
                duration: 5,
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

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <div className="important" ref={sectionRef}>
            <div className="important-content">

                <p>but skip the most important question</p>

                <div className="important-que">
                    <div>
                        <img src="../../assets/soulscience/que.png" alt="Question mark" />
                    </div>
                    <div>
                        <img src="../../assets/soulscience/que.png" alt="Question mark" />
                    </div>
                    <div>
                        <img src="../../assets/soulscience/que.png" alt="Question mark" />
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
