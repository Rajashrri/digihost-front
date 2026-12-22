
import React from 'react';

const Soul = ({ soulData }) => {

    if (!soulData) return null;

    // Meaning data handling
    const meaningText =
        typeof soulData.meaning === 'string'
            ? soulData.meaning
            : soulData.meaning?.description;

    // Why it matters data handling
    const whyContent = Array.isArray(soulData.whyMatters)
        ? soulData.whyMatters
        : soulData.whyMatters?.paragraphs || [];

    const meaningLabel =
        soulData.meaning?.label || 'What it means';

    const whyLabel =
        soulData.whyMatters?.label || 'Why it matters:';

    return (
        <section className="soul-design" id={soulData.title}>

            <div className="soul-grid">

                <div className="pr">

                    {/* Left Top */}
                    <div className="soul-brand">
                        <h1>{soulData.title}</h1>
                        <p>{soulData.subtitle}</p>
                    </div>

                    {/* Left Bottom */}
                    <div className="soul-meaning">

                        <span className="soul-label">
                            {meaningLabel}
                        </span>

                        <h2>{meaningText}</h2>

                        <div className="soul-services">

                            <span className="soul-vertical">
                                What we do here
                            </span>

                            <div className="soul-service-list">

                                {soulData.services?.map((service, index) => (
                                    <span
                                        key={index}
                                        className="soul-pill"
                                    >
                                        {service}
                                    </span>
                                ))}

                            </div>

                        </div>

                        <a href="/services" className="soul-button">
                            {soulData.button || 'View all Services'}
                        </a>

                    </div>

                </div>

                <div className="pr">

                    {/* Right Top */}
                    <div className="soul-why">

                        <span className="soul-label">
                            {whyLabel}
                        </span>

                        <div className="soul-why-content">

                            {whyContent.map((text, index) => (
                                <p key={index}>{text}</p>
                            ))}

                        </div>

                    </div>

                    {/* Right Bottom */}
                    <div className="soul-image">

                        <img
                            src={soulData.img}
                            alt={`${soulData.title} Branding`}
                        />

                    </div>

                </div>

            </div>

        </section>
    );
};

export default Soul;
