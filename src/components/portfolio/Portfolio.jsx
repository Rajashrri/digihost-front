import React from "react";
import { Link } from "react-router-dom";
import { useInfinitePortfolio } from "../hooks/useInfinitePortfolio";
import { usePortfolioView } from "./PortfolioContext";

import g1 from "../../assets/portfolio/new/a(1).webp";
import g2 from "../../assets/portfolio/new/a(2).webp";
import g3 from "../../assets/portfolio/new/a(3).webp";
import g4 from "../../assets/portfolio/new/a(4).webp";
import g5 from "../../assets/portfolio/new/a(5).webp";
import g6 from "../../assets/portfolio/new/a(6).webp";
import g7 from "../../assets/portfolio/new/a(7).webp";
import g8 from "../../assets/portfolio/new/a(8).webp";
import g9 from "../../assets/portfolio/new/a(9).webp";
import g10 from "../../assets/portfolio/new/a(10).webp";
import g11 from "../../assets/portfolio/new/a(11).webp";
import g12 from "../../assets/portfolio/new/a(12).webp";
import g13 from "../../assets/portfolio/new/a(13).webp";
import g14 from "../../assets/portfolio/new/a(14).webp";
import g15 from "../../assets/portfolio/new/a(15).webp";
import g16 from "../../assets/portfolio/new/a(16).webp";
import g17 from "../../assets/portfolio/new/a(17).webp";
import g18 from "../../assets/portfolio/new/a(18).webp";
import g19 from "../../assets/portfolio/new/a(19).webp";
import g20 from "../../assets/portfolio/new/a(20).webp";
import g21 from "../../assets/portfolio/new/a(21).webp";
import g22 from "../../assets/portfolio/new/a(22).webp";
import g23 from "../../assets/portfolio/new/a(23).webp";
import g24 from "../../assets/portfolio/new/a(24).webp";
import g25 from "../../assets/portfolio/new/a(25).webp";
import g26 from "../../assets/portfolio/new/a(26).webp";
import g27 from "../../assets/portfolio/new/a(27).webp";
import g28 from "../../assets/portfolio/new/a(28).webp";
import g29 from "../../assets/portfolio/new/a(29).webp";
import g30 from "../../assets/portfolio/new/a(30).webp";
import g31 from "../../assets/portfolio/new/a(31).webp";
import g32 from "../../assets/portfolio/new/a(32).webp";
import g33 from "../../assets/portfolio/new/a(33).webp";
import g34 from "../../assets/portfolio/new/a(34).webp";
import g35 from "../../assets/portfolio/new/a(35).webp";
import g36 from "../../assets/portfolio/new/a(36).webp";
import g37 from "../../assets/portfolio/new/a(37).webp";
import g38 from "../../assets/portfolio/new/a(38).webp";
import g39 from "../../assets/portfolio/new/a(39).webp";
import g40 from "../../assets/portfolio/new/a(40).webp";
import g41 from "../../assets/portfolio/new/a(41).webp";
import g42 from "../../assets/portfolio/new/a(42).webp";
import g43 from "../../assets/portfolio/new/a(43).webp";
import g44 from "../../assets/portfolio/new/a(44).webp";
import g45 from "../../assets/portfolio/new/a(45).webp";
import g46 from "../../assets/portfolio/new/a(46).webp";
import g47 from "../../assets/portfolio/new/a(47).webp";
import g48 from "../../assets/portfolio/new/a(48).webp";
import g49 from "../../assets/portfolio/new/a(49).webp";
import g50 from "../../assets/portfolio/new/a(50).webp";
import g51 from "../../assets/portfolio/new/a(51).webp";
import g52 from "../../assets/portfolio/new/a(52).webp";
import g53 from "../../assets/portfolio/new/a(53).webp";
import g54 from "../../assets/portfolio/new/a(54).webp";
import g55 from "../../assets/portfolio/new/a(55).webp";
import g56 from "../../assets/portfolio/new/a(56).webp";
import g57 from "../../assets/portfolio/new/a(57).webp";
import g58 from "../../assets/portfolio/new/a(58).webp";
import g59 from "../../assets/portfolio/new/a(59).webp";
import g60 from "../../assets/portfolio/new/a(60).webp";
import g61 from "../../assets/portfolio/new/a(61).webp";
import g62 from "../../assets/portfolio/new/a(62).webp";
import g63 from "../../assets/portfolio/new/a(63).webp";
import g64 from "../../assets/portfolio/new/a(64).webp";
import g65 from "../../assets/portfolio/new/a(65).webp";
import g66 from "../../assets/portfolio/new/a(66).webp";
import g67 from "../../assets/portfolio/new/a(67).webp";
import g68 from "../../assets/portfolio/new/a(68).webp";
import g69 from "../../assets/portfolio/new/a(69).webp";
import g70 from "../../assets/portfolio/new/a(70).webp";
import g71 from "../../assets/portfolio/new/a(71).webp";
import g72 from "../../assets/portfolio/new/a(72).webp";
import g73 from "../../assets/portfolio/new/a(73).webp";
import g74 from "../../assets/portfolio/new/a(74).webp";
import g75 from "../../assets/portfolio/new/a(75).webp";
import g76 from "../../assets/portfolio/new/a(76).webp";
import g77 from "../../assets/portfolio/new/a(77).webp";
import g78 from "../../assets/portfolio/new/a(78).webp";
import g79 from "../../assets/portfolio/new/a(79).webp";
import g80 from "../../assets/portfolio/new/a(80).webp";
import g81 from "../../assets/portfolio/new/a(81).webp";
import g82 from "../../assets/portfolio/new/a(82).webp";
import g83 from "../../assets/portfolio/new/a(83).webp";
import g84 from "../../assets/portfolio/new/a(84).webp";
import g85 from "../../assets/portfolio/new/a(85).webp";
import g86 from "../../assets/portfolio/new/a(86).webp";
import g87 from "../../assets/portfolio/new/a(87).webp";
import g88 from "../../assets/portfolio/new/a(88).webp";

import s1 from "../../assets/portfolio/s1.webp";
import s2 from "../../assets/portfolio/s2.webp";
import s3 from "../../assets/portfolio/s3.webp";
import s4 from "../../assets/portfolio/s4.webp";
import s5 from "../../assets/portfolio/s5.webp";
import s6 from "../../assets/portfolio/s6.webp";
import s7 from "../../assets/portfolio/s7.webp";
import s8 from "../../assets/portfolio/s8.webp";
import s9 from "../../assets/portfolio/s9.webp";
import s10 from "../../assets/portfolio/s10.webp";

const galleryData = [
  { img: g63, link: "/ca-nair" }, // slot 1
  { img: g65, link: "/combo-jumbo" }, // slot 2
  { img: g66, link: "/wefanss" }, // slot 3
  { img: g68, link: "/rekha-bright-still" }, // slot 4
  { img: g28, link: "/dr-gaikwad" }, // slot 5
  { img: g71, link: "/soupherb" }, // slot 6
  { img: g8, link: "/ca-nair" }, // slot 7
  { img: g23, link: "/abans" }, // slot 8
  { img: g19, link: "/harvex" }, // slot 9
  { img: g48, link: "/worldflair" }, // slot 10
  { img: g77, link: "/kalsaria" }, // slot 11
  { img: g88, link: "/harvex" }, // slot 12
  { img: g27, link: "/harvex" }, // slot 13
  { img: g16, link: "/wefanss" }, // slot 14
  { img: g44, link: "/ca-nair" }, // slot 15
  { img: g43, link: "/combo-jumbo" }, // slot 16
  { img: g58, link: "/exam101" }, // slot 17
  { img: g55, link: "/soupherb" }, // slot 18
  { img: g29, link: "/combo-jumbo" }, // slot 19
  { img: g56, link: "/alra-heaven" }, // slot 20
  { img: g15, link: "/aarose" }, // slot 21
  { img: g39, link: "/verteacal-blendz" }, // slot 22
  { img: g35, link: "/abans" }, // slot 23
  { img: g84, link: "/verteacal-blendz" }, // slot 24
  { img: g13, link: "/dr-gaikwad" }, // slot 25
  { img: g3, link: "/loma-dental" }, // slot 26
  { img: g82, link: "/bni-suits" }, // slot 27
  { img: g14, link: "/aarose" }, // slot 28
  { img: g57, link: "/akirhs" }, // slot 29
  { img: g37, link: "/worldflair" }, // slot 30
  { img: g49, link: "/worldflair" }, // slot 31
  { img: g24, link: "/kalsaria" }, // slot 32
  { img: g86, link: "/harvex" }, // slot 33
  { img: g60, link: "/combo-jumbo" }, // slot 34
  { img: g21, link: "/abans" }, // slot 35
  { img: g31, link: "/akirhs" }, // slot 36
  { img: g34, link: "/wefanss" }, // slot 37
  { img: g33, link: "/kalsaria" }, // slot 38
  { img: g1, link: "/aarose" }, // slot 39
  { img: g67, link: "/exam101" }, // slot 40
  { img: g69, link: "/verteacal-blendz" }, // slot 41
  { img: g70, link: "/rekha-bright-still" }, // slot 42
  { img: g22, link: "/lanova" }, // slot 43
  { img: g74, link: "/akirhs" }, // slot 44
  { img: g7, link: "/loma-dental" }, // slot 45
  { img: g20, link: "/rekha-bright-still" }, // slot 46
  { img: g85, link: "/alra-heaven" }, // slot 47
  { img: g38, link: "/soupherb" }, // slot 48
  { img: g53, link: "/lanova" }, // slot 49
  { img: g81, link: "/exam101" }, // slot 50
  { img: g54, link: "/dr-gaikwad" }, // slot 51
  { img: g61, link: "/rekha-bright-still" }, // slot 52
  { img: g18, link: "/dr-gaikwad" }, // slot 53
  { img: g75, link: "/abans" }, // slot 54
  { img: g17, link: "/exam101" }, // slot 55
  { img: g26, link: "/kalsaria" }, // slot 56
  { img: g42, link: "/wefanss" }, // slot 57
  { img: g12, link: "/soupherb" }, // slot 58
  { img: g51, link: "/bni-suits" }, // slot 59
  { img: g76, link: "/verteacal-blendz" }, // slot 60
  { img: g52, link: "/lanova" }, // slot 61
  { img: g78, link: "/akirhs" }, // slot 62
  { img: g72, link: "/bni-suits" }, // slot 63
  { img: g73, link: "/lanova" }, // slot 64
  { img: g87, link: "/loma-dental" }, // slot 65
  { img: g5, link: "/aarose" }, // slot 66
  { img: g6, link: "/alra-heaven" }, // slot 67
  { img: g30, link: "/lanova" }, // slot 68
  { img: g41, link: "/abans" }, // slot 69
  { img: g59, link: "/combo-jumbo" }, // slot 70
  { img: g45, link: "/kalsaria" }, // slot 71
  { img: g83, link: "/verteacal-blendz" }, // slot 72
  { img: g32, link: "/soupherb" }, // slot 73
  { img: g4, link: "/loma-dental" }, // slot 74
  { img: g62, link: "/harvex" }, // slot 75
  { img: g25, link: "/kalsaria" }, // slot 76
  { img: g79, link: "/bni-suits" }, // slot 77
  { img: g36, link: "/wefanss" }, // slot 78
  { img: g64, link: "/loma-dental" }, // slot 79
  { img: g80, link: "/alra-heaven" }, // slot 80
  { img: g46, link: "/lanova" }, // slot 81
  { img: g47, link: "/worldflair" }, // slot 82
  { img: g10, link: "/dr-gaikwad" }, // slot 83
  { img: g40, link: "/akirhs" }, // slot 84
  { img: g2, link: "/aarose" }, // slot 85
  { img: g9, link: "/bni-suits" }, // slot 86
  { img: g11, link: "/ca-nair" }, // slot 87
  { img: g50, link: "/exam101" }, // slot 88
];

const TOTAL_CARDS = galleryData.length;

const stack = [
  {
    id: 1,
    title: "SoupHerb",
    para: "Discover our unique approach to achieving success.",
    img: s1,
    link: "/soupherb",
    tags: ["AI", "Machine Learning", "Deep Learning"],
  },
  {
    id: 2,
    title: "LOMA",
    para: "Creative solutions that deliver business growth.",
    img: s2,
    link: "/loma-dental",
    tags: ["Branding", "UI UX", "SEO"],
  },
  {
    id: 3,
    title: "WE FANSS",
    para: "Modern strategies with impactful results.",
    img: s3,
    link: "/wefanss",
    tags: ["React", "Node", "Cloud"],
  },
  {
    id: 4,
    title: "RBS",
    para: "Modern strategies with impactful results.",
    img: s4,
    link: "/rekha-bright-still",
    tags: ["React", "Node", "Cloud"],
  },
  {
    id: 5,
    title: "Dr Gaikwad",
    para: "Modern strategies with impactful results.",
    img: s5,
    link: "/dr-gaikwad",
    tags: ["React", "Node", "Cloud"],
  },
  {
    id: 6,
    title: "AKIRHS",
    para: "Modern strategies with impactful results.",
    img: s6,
    link: "/akirhs",
    tags: ["React", "Node", "Cloud"],
  },
  {
    id: 7,
    title: "CA NAIR",
    para: "Modern strategies with impactful results.",
    img: s7,
    link: "/ca-nair",
    tags: ["React", "Node", "Cloud"],
  },
  {
    id: 8,
    title: "LA NOVA",
    para: "Modern strategies with impactful results.",
    img: s8,
    link: "/lanova",
    tags: ["React", "Node", "Cloud"],
  },
  {
    id: 9,
    title: "WORLD FLAIR",
    para: "Modern strategies with impactful results.",
    img: s9,
    link: "/worldflair",
    tags: ["React", "Node", "Cloud"],
  },
  {
    id: 10,
    title: "VB",
    para: "Modern strategies with impactful results.",
    img: s10,
    link: "/verteacal-blendz",
    tags: ["React", "Node", "Cloud"],
  },
  // {
  //   id: 11,
  //   title: "Dr Gaikwad",
  //   para: "Modern strategies with impactful results.",
  //   img: s5,
  //   link: "/dr-gaikwad",
  //   tags: ["React", "Node", "Cloud"],
  // },
];

const Portfolio = () => {
  const { view, setView } = usePortfolioView();

  const { viewportRef, worldRef } = useInfinitePortfolio(view === "grid");

  const handleViewChange = (newView) => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    setView(newView);
  };

  return (
    <section className="portfolio-section">
      <div className="btncontainer1">
        <button
          type="button"
          className={view === "grid" ? "active" : ""}
          onClick={() => handleViewChange("grid")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M6 16C11 16 13 8 18 8C19.0609 8 20.0783 8.42143 20.8284 9.17157C21.5786 9.92172 22 10.9391 22 12C22 13.0609 21.5786 14.0783 20.8284 14.8284C20.0783 15.5786 19.0609 16 18 16C13 16 11 8 6 8C4.93913 8 3.92172 8.42143 3.17157 9.17157C2.42143 9.92172 2 10.9391 2 12C2 13.0609 2.42143 14.0783 3.17157 14.8284C3.92172 15.5786 4.93913 16 6 16Z"
              stroke="#FEFEFE"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        <button
          type="button"
          className={view === "list" ? "active" : ""}
          onClick={() => handleViewChange("list")}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M3 5H21M3 12H21M3 19H21"
              stroke="#1A766D"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {view === "grid" ? (
        <div className="portfolio-viewport" ref={viewportRef}>
          <div className="portfolio-world" ref={worldRef}>
            {Array.from({ length: 9 }).map((_, tileIndex) => (
              <div className="portfolio-tile" key={tileIndex}>
                <div className="portfolio-grid">
                  {Array.from({ length: TOTAL_CARDS }).map((_, index) => {
                    const item = galleryData[index];

                    return (
                      <div
                        className={`portfolio-card card-${index + 1}`}
                        key={`${tileIndex}-${index}`}
                        draggable="false"
                      >
                        <img
                          src={item.img}
                          alt={`Portfolio project ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          draggable="false"
                        />

                        <div className="read">
                          <Link
                            to={item.link}
                            className="read-more-btn"
                            onPointerDown={(e) => e.stopPropagation()}
                            onClick={(e) => e.stopPropagation()}
                          >
                            Read More
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="portfolio-list">
          {stack.map((item) => (
            <Link to={item.link} data-gsap className="portitem" key={item.id}>
              <figure>
                <img src={item.img} alt={item.title} />
              </figure>

              <div className="portconten">
                <div className="conty">
                  <h1>{item.title}</h1>
                  <p>{item.para}</p>

                  <div className="tags">
                    {item.tags.map((tag, i) => (
                      <span key={i}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="atext">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 48 48"
                    fill="none"
                  >
                    <path
                      d="M42 26V38C42 39.0609 41.5786 40.0783 40.8284 40.8284C40.0783 41.5786 39.0609 42 38 42H10C8.93913 42 7.92172 41.5786 7.17157 40.8284C6.42143 40.0783 6 38.9391 6 38V10C6 8.93913 6.42143 7.92172 7.17157 7.17157C7.92172 6.42143 8.93913 6 10 6H22M42 6L24 24M42 18V6H30"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default Portfolio;