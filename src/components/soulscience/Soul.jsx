
import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Soul = ({ soulData }) => {
    const sectionRef = useRef(null);

   useEffect(() => {
    if (!soulData || !sectionRef.current) return;

    const ctx = gsap.context(() => {

        const elements = gsap.utils.toArray('[data-gsap]');

        gsap.fromTo(
            elements,
            {
                opacity: 0,
                y: 30,
            },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                stagger: 0,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                    toggleActions: "play none none reverse",
                },
            }
        );

    }, sectionRef);

    return () => ctx.revert();

}, [soulData]);

    if (!soulData) return null;

    // Meaning data handling
    const meaningText =
        typeof soulData.meaning === 'string'
            ? soulData.meaning
            : soulData.meaning?.description;

    // Why it matters data handling
    const whyData = soulData.whyMatters || soulData.whyItMatters;

    const whyContent = Array.isArray(whyData)
        ? whyData
        : whyData?.paragraphs || [];

    const meaningLabel =
        soulData.meaning?.label || 'What it means';

    const whyLabel =
        whyData?.label || 'Why it matters:';

    return (
        <section
            className="soul-design"
            id={soulData.title}
            ref={sectionRef}
        >

            <div className="soul-grid">

                <div className="pr">

                    {/* Left Top */}
                    <div className="soul-brand">
                        <h1 data-gsap>{soulData.title}</h1>
                        <p data-gsap>{soulData.subtitle}</p>
                    </div>

                    {/* Left Bottom */}
                    <div className="soul-meaning">

                        <span className="soul-label" data-gsap>
                            {meaningLabel}
                        </span>

                        <h2 data-gsap>{meaningText}</h2>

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

                        <a href="/services" className="soul-button" data-gsap>
                            {soulData.button || 'View all Services'}
                        </a>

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
                                <p key={index} data-gsap>{text}</p>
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
    );
};

export default Soul;
