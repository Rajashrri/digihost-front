import React from 'react'
import Breadcrumb from '../components/common/Breadcrumb'
import PageTitle from '../components/PageTitle'
import BuiltByChance from '../components/soulscience/BuiltByChance'
import FoundersJumpStraight from '../components/soulscience/FoundersJumpStraight'
import ImportantQuestion from '../components/soulscience/Important'
import Struggle from '../components/soulscience/Struggle'
import SoulClear from '../components/soulscience/SoulClear'
import SoWeBuilt from '../components/soulscience/SoWeBuilt'
import Soul from '../components/soulscience/Soul'
import img1 from './../assets/soulscience/soul.png'
import img2 from './../assets/soulscience/science.png'
import img3 from './../assets/soulscience/scale.png'
import TheFlow from '../components/soulscience/TheFlow'
import LogoReveal from '../components/soulscience/LogoReveal'
import WhatBeginsToChange from '../components/soulscience/WhatBeginsToChange'
import CenterToSideAnimation from '../components/soulscience/CenterToSideAnimation'

const SoulScience = () => {
    const soulData = {
    title: 'SOUL',
    subtitle: 'The Heartbeat of Your Brand',

    meaning: 'THE EMOTIONAL TRUTH PEOPLE REMEMBER YOU BY',

    services: [
        'Brand Discovery',
        'Identity, Logo, Visual System',
        'Tone, Language, Story',
        'Emotional Footprint Definition',
        'Brand Guidelines'
    ],

    whyMatters: [
        'PEOPLE RARELY REMEMBER EVERY FEATURE, OFFER, OR POST A BUSINESS SHARES.',
        'WHAT THEY DO REMEMBER IS:',
        'HOW THE BRAND MADE THEM FEEL,',
        'HOW FAMILIAR IT LOOKED,',
        'AND WHETHER IT FELT TRUSTWORTHY ENOUGH TO RETURN TO.',
        'SOUL CREATES THAT EMOTIONAL RECOGNITION.'
    ],
    img: img1,
     serviceGroups : {
   main: [
    "Logo Design",
    "Brand Manual",
    "Stationery Design",
    "Merchandising",
    "Brand Collaterals (Flyers, Brochures, Corporate Profiles, Catalogues)",
    "Packaging Design",
    "Coffee Table Book",
    "Brand Space Alignment",
    "Brand Consulting (Session Wise & Retainer Packages)",
    "Brand Soul Discovery Session",
    "Photography",
    "Videography",
    "Visual Direction",
    "IP Protection Consultation",
    "IP Protection Filing"
],

   others: [
    "Custom Coffee Table Book Design",
    "Brand Space Alignment Strategy",
    "Brand Soul Discovery Workshop",
    "Professional Videography Services",
    "Creative Photography Solutions",
    "Expert Visual Direction",
    "Exclusive Coffee Table Book Creation",
    "IP Protection Filing Services",
    "Intellectual Property Filing Assistance",
    "Comprehensive IP Protection Filing",
    "Brand Space Alignment Consultation",
    "IP Protection Consultation Services",
    "Brand Soul Discovery Session",
    "Videography Production Services",
    "Photography Services",
    "Visual Direction Expertise",
    "Custom Coffee Table Book",
    "IP Protection Filing Support",
    "IP Filing Services",
    "IP Protection Filing Solutions",
    "Brand Space Alignment Services",
    "IP Protection Consultation",
    "Brand Soul Discovery Session",
    "Photography Services",
    "Videography Services",
    "Visual Direction Services",
    "IP Protection Consultation",
    "IP Protection Filing",
    "IP Protection Filing"
],
}

};

const scienceData = {
    title: "SCIENCE",
    subtitle: "The Behavioral Engine",

    meaning: {
        label: "What it means",
        description:
            "TURNING EMOTION INTO ACTION USING PSYCHOLOGY, DESIGN, AND DIGITAL SYSTEMS."
    },

    services: [
        "UX Psychology",
        "Website / App / Platform Design",
        "Behavior Mapping",
        "Conversion Architecture",
        "Copywriting with cognitive triggers",
        "Content architecture"
    ],

    whyMatters: [
            "EVEN STRONG BRANDS LOSE CUSTOMERS WHEN THE EXPERIENCE FEELS CONFUSING, SLOW, OR DISCONNECTED.",

            "A WEBSITE, APP, OR PLATFORM SHOULD NOT JUST EXIST ONLINE.",

            "IT SHOULD GUIDE PEOPLE CLEARLY,",

            "BUILD CONFIDENCE DURING DECISIONS,",

            "AND MAKE EVERY INTERACTION FEEL EFFORTLESS."
        ]
    ,

    button: "View all Services",

   img: img2,
    serviceGroups : {
    main: [
        'Standard Websites',
        'Custom Websites',
        'Custom Web Apps (PHP/CI)',
        'Custom Web Apps (MERN)',
        'Mobile Apps',
    ],

    others: [
        'Tech Consulting Services',
        'Systems & Infrastructure Design',
        'Static Cloud Development',
        'Dynamic Cloud Solutions',
        'Static & Dynamic Cloud Setup',
        'Dynamic QR Enabled Card Services',
        'Ecommerce Portal Development',
        'Document Management System (DMS) Implementation',
        'Learning Management System (LMS) Solutions',
        'Exam Portal Creation',
        'Investor Relations Module Setup',
        'Attendance Portal Services',
        'Appointment Scheduling Portal',
        'QR Code Generation Module',
        'Coupon Code Module Integration',
    ],

    addons: [
        'Hosting',
        'AWS/Cloud Hosting',
        'AWS Management',
        'Domain Name',
        'Domain Name Management',
        'DNS Management',
        'Email Hosting',
        'Email Support',
        'SSL Certificate',
        'SSL Certificate Installation',
        'CDN',
        'Cloudflare',
        'Website Security',
        'Website Maintenance',
        'Inspection',
        'Codebase Review',
    ],
}
};

const scaleData = {
    title: "SCALE",
    subtitle: "The Growth System",

    meaning: {
        label: "What it means",
        description:
            "GROWTH THAT COMPOUNDS THROUGH TRUST, CONSISTENCY, AND DATA."
    },

    services: [
        "Social Storytelling",
        "Performance Content",
        "SEO + Ads",
        "Analytics + Reporting",
        "Founder Persona & Authority Building",
        "Image Engineering"
    ],

    whyMatters: [
            "MOST CUSTOMERS DO NOT CHOOSE A BRAND THE FIRST TIME THEY SEE IT.",

            "TRUST IS USUALLY BUILT THROUGH REPEATED EXPOSURE, FAMILIARITY, AND CONSISTENCY OVER TIME.",

            "SCALE ENSURES YOUR BRAND STAYS PRESENT OFTEN ENOUGH,",

            "CLEAR ENOUGH,",

            "AND MEMORABLE ENOUGH TO BECOME THE NATURAL CHOICE."
        ]
    ,

    button: "View all Services",

    img:img3,
    serviceGroups : {
    main: [
        'Social Media Marketing (SMM)',
        'Internet Explorer (IE) Optimization',
        'Onpage SEO Services',
        'Analytics & Search Console Setup',
        'Ad Production ',
        "Visual Direction (Photoshoot & Video Shoot)",
        "Mini Series",
        "Ad Strategy & Consulting",
        "Infrastructure Setup (Meta & Google)",
        "Ad Management"
    ],


    addons: [
        'Animated Video',
        'IVR Solution',
        "MSME Registration",
        "DH Membership"
    ],
}
};

  return (
    <>
     <PageTitle title="Soul-Science-Scale" />
    <Breadcrumb breadcrumb={[
      {breadtitle:"Home", link:"/"},
      {breadtitle:"Soul-Science-Scale", link:"/soul-science" }]}/>
      <BuiltByChance/>
      <FoundersJumpStraight/>
      <ImportantQuestion/>
      <Struggle/>
      <SoulClear/>
      <SoWeBuilt/>
   <Soul soulData={soulData} />
<Soul soulData={scienceData} />
<Soul soulData={scaleData} />
<TheFlow/>
<LogoReveal/>
<WhatBeginsToChange/>
<CenterToSideAnimation/>
    
    </>
  )
}

export default SoulScience