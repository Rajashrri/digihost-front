
import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

import { queueRefresh } from './scrollUtils';

gsap.registerPlugin(ScrollTrigger);

const Soul = ({ soulData }) => {

    const sectionRef = useRef(null);
    const popupRef = useRef(null);

    const [isPopupOpen, setIsPopupOpen] = useState(false);

    // Text Animation + Image + Section Fade Animation
    useEffect(() => {

        if (!soulData || !sectionRef.current) return;

        const originalTexts = new Map();

        const ctx = gsap.context(() => {

            const elements = gsap.utils.toArray('[data-gsap]');

            // Meaning and Why sections
            const meaningSection = sectionRef.current.querySelector(
                '.soul-meaning'
            );

            const whySection = sectionRef.current.querySelector(
                '.soul-why'
            );

            // Section initial state
            gsap.set([meaningSection, whySection], {
                opacity: 0,
                y: 40
            });

            // Section fade-in animation
            gsap.to(meaningSection, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: meaningSection,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });

            gsap.to(whySection, {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: whySection,
                    start: 'top 85%',
                    toggleActions: 'play none none reverse'
                }
            });

            elements.forEach((element) => {

                // Keep images and buttons on normal fade animation
                if (
                    element.tagName === 'IMG' ||
                    element.tagName === 'BUTTON'
                ) {

                    gsap.fromTo(
                        element,
                        {
                            opacity: 0,
                            y: 30
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 1.2,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: element,
                                start: 'top 85%',
                                toggleActions: 'play none none reverse'
                            }
                        }
                    );

                    return;
                }

                // Save original text
                const originalText = element.textContent.trim();

                if (!originalText) return;

                originalTexts.set(element, originalText);

                // Split text into individual words
                element.innerHTML = '';

                const words = originalText.split(/\s+/);
                const wordElements = [];

                words.forEach((word, index) => {

                    const wrapper = document.createElement('span');
                    wrapper.className = 'soul-word-wrapper';

                    const wordSpan = document.createElement('span');
                    wordSpan.className = 'soul-word';
                    wordSpan.textContent = word;

                    wrapper.appendChild(wordSpan);
                    element.appendChild(wrapper);

                    wordElements.push(wordSpan);

                    if (index !== words.length - 1) {
                        element.appendChild(
                            document.createTextNode(' ')
                        );
                    }

                });

                // Word by word reveal
                gsap.fromTo(
                    wordElements,
                    {
                        opacity: 0,
                        y: 25
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.08,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: element,
                            start: 'top 85%',
                            toggleActions: 'play none none reverse'
                        }
                    }
                );

            });

        }, sectionRef);

        queueRefresh();

        return () => {

            ctx.revert();

            // Restore original text
            originalTexts.forEach((text, element) => {
                element.textContent = text;
            });

        };

    }, [soulData]);

    // Popup Animation + ESC + Body Scroll
    useEffect(() => {

        if (!isPopupOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';

        const handleEscape = (e) => {
            if (e.key === 'Escape') {
                setIsPopupOpen(false);
            }
        };

        window.addEventListener('keydown', handleEscape);

        const ctx = gsap.context(() => {

            gsap.fromTo(
                popupRef.current,
                {
                    opacity: 0,
                    scale: 0.92,
                    y: 30
                },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.5,
                    ease: 'power3.out'
                }
            );

        });

        return () => {

            document.body.style.overflow = previousOverflow;

            window.removeEventListener('keydown', handleEscape);

            ctx.revert();

        };

    }, [isPopupOpen]);

    if (!soulData) return null;

    // Meaning Data
    const meaningText =
        typeof soulData.meaning === 'string'
            ? soulData.meaning
            : soulData.meaning?.description;

    // Why Matters Data
    const whyData = soulData.whyMatters || soulData.whyItMatters;

    const whyContent = Array.isArray(whyData)
        ? whyData
        : whyData?.paragraphs || [];

    const meaningLabel =
        soulData.meaning?.label || 'What it means';

    const whyLabel =
        whyData?.label || 'Why it matters:';

    // Dynamic Service Groups
    const serviceGroups = soulData.serviceGroups || {
        main: [],
        others: [],
        addons: [],
    };

    return (
        <>
            <section
                className="soul-design"
                id={soulData.title}
                ref={sectionRef}
            >

                <div className="soul-grid">

                    <div className="pr">

                        {/* Left Top */}
                        <div className="soul-brand">

                            <h1 data-gsap>
                                {soulData.title}
                            </h1>

                            <p data-gsap>
                                {soulData.subtitle}
                            </p>

                        </div>

                        {/* Left Bottom */}
                        <div className="soul-meaning">

                            <span className="soul-label" data-gsap>
                                {meaningLabel}
                            </span>

                            <h2 data-gsap>
                                {meaningText}
                            </h2>

                            <div className="soul-services">

                                <span className="soul-vertical" data-gsap>
                                    What we do here
                                </span>

                                <div className="soul-service-list">

                                    {soulData.services?.map((service, index) => (
                                        <span
                                            key={index}
                                            className="soul-pill"
                                            data-gsap
                                        >
                                            {service}
                                        </span>
                                    ))}

                                </div>

                            </div>

                            <button
                                type="button"
                                className="soul-button"
                                data-gsap
                                onClick={() => setIsPopupOpen(true)}
                            >
                                {soulData.button || 'View all Services'}
                            </button>

                        </div>

                    </div>

                    <div className="pr">

                        {/* Right Top */}
                        <div className="soul-why">

                            <span className="soul-label" data-gsap>
                                {whyLabel}
                            </span>

                            <div className="soul-why-content">

                                {whyContent.map((text, index) => (
                                    <p key={index} data-gsap>
                                        {text}
                                    </p>
                                ))}

                            </div>

                        </div>

                        {/* Right Bottom */}
                        <div className="soul-image">

                            <img
                                src={soulData.img}
                                alt={`${soulData.title} Branding`}
                                data-gsap
                            />

                        </div>

                    </div>

                </div>

            </section>

            {/* ALL SERVICES POPUP */}
            {isPopupOpen && (

                <div
                    className="soul-service-overlay"
                    onClick={() => setIsPopupOpen(false)}
                >

                    <div
                        className="soul-service-popup"
                        ref={popupRef}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-label={`${soulData.title} all services`}
                    >

                        {/* Close Button */}
                        <button
                            type="button"
                            className="soul-popup-close"
                            onClick={() => setIsPopupOpen(false)}
                            aria-label="Close popup"
                        >

                            <svg
                                width="28"
                                height="28"
                                viewBox="0 0 28 28"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >

                                <rect
                                    x="18"
                                    y="5.5"
                                    width="6"
                                    height="18"
                                    rx="3"
                                    transform="rotate(45 18 5.5)"
                                    fill="#B1EBE0"
                                />

                                <rect
                                    x="5.5"
                                    y="9.75732"
                                    width="6"
                                    height="18"
                                    rx="3"
                                    transform="rotate(-45 5.5 9.75732)"
                                    fill="#B1EBE0"
                                />

                            </svg>

                        </button>

                        {/* Dynamic Title */}
                        <h2>{soulData.title}</h2>

                        {/* Main Services */}
                        <div className="soul-popup-main-services">

                            <div className="soul-popup-pills">

                                {serviceGroups.main?.map((service, index) => (
                                    <span key={index}>
                                        {service}
                                    </span>
                                ))}

                            </div>

                        </div>

                        {/* Others */}
                        {serviceGroups.others && (

                            <div className="soul-popup-group">

                                <h3>Others</h3>

                                <div className="soul-popup-pills">

                                    {serviceGroups.others?.map((service, index) => (
                                        <span key={index}>
                                            {service}
                                        </span>
                                    ))}

                                </div>

                            </div>

                        )}

                        {/* Addons */}
                        {serviceGroups.addons && (

                            <div className="soul-popup-group soul-popup-addons">

                                <h3>Addons:</h3>

                                <div className="soul-popup-pills">

                                    {serviceGroups.addons?.map((service, index) => (
                                        <span key={index}>
                                            {service}
                                        </span>
                                    ))}

                                </div>

                            </div>

                        )}

                    </div>

                </div>

            )}

        </>
    );

};

export default Soul;
