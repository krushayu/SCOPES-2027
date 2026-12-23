import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "../styles/Home.css";
import {
  FaCalendarAlt,
  FaPaperPlane,
  FaAward,
  FaMapMarkerAlt,
  FaFireAlt,
  FaExclamationTriangle,
  FaRocket,
  FaBell,
  FaUserCheck,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";
import { MdAppRegistration } from "react-icons/md";

const useScrollAnim = (threshold = 0.15) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("anim-visible");
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);
  return ref;
};

const isVIPSpeaker = (s) => Boolean(
  s && (
    s.vip ||
    s.featured ||
    s.isVIP ||
    s.distinguished ||
    (s.name && s.name.toLowerCase().includes("binay kumar das"))
  )
);

const REGISTRATION_OPEN_DATE = new Date("2026-12-16T00:00:00");

const Home = () => {
  const isRegOpen = new Date() >= REGISTRATION_OPEN_DATE;
  const [marqueeTopOffset, setMarqueeTopOffset] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  const [speakers, setSpeakers] = useState([]);
  const [selectedSpeaker, setSelectedSpeaker] = useState(null);
  const [aboutImgIndex, setAboutImgIndex] = useState(0);
  const [deptImgIndex, setDeptImgIndex] = useState(0);
  const [scopesImgIndex, setScopesImgIndex] = useState(0);

  const aboutImages = [
    { src: "/assets/slide1.png", title: "CUTM Campus" },
    { src: "/assets/slide2.png", title: "University Area" },
    { src: "/assets/promod_udyan.jpg", title: "Pramod Udhyan" },
  ];
  const deptImages = [
    { src: "/assets/ece1.png", title: "ECE" },
    { src: "/assets/cutm_pkd.png", title: "CUTM PKD" },
  ];
  const scopesImages = [
    { src: "/assets/soet1.jpg", title: "SoET Drone Performance" },
    { src: "/assets/soet2.jpg", title: "SoET Building" },
    { src: "/assets/soet3.jpg", title: "SoET Building" },
  ];

  useEffect(() => {
    fetch("/speaker_data/speakers.json")
      .then((res) => res.json())
      .then((data) => setSpeakers(data))
      .catch((err) => console.error("Error loading speakers:", err));
  }, []);

  useEffect(() => {
    const aboutInterval = setInterval(() => {
      setAboutImgIndex((prev) => (prev + 1) % aboutImages.length);
    }, 3000);
    const deptInterval = setInterval(() => {
      setDeptImgIndex((prev) => (prev + 1) % deptImages.length);
    }, 3000);
    const scopesInterval = setInterval(() => {
      setScopesImgIndex((prev) => (prev + 1) % scopesImages.length);
    }, 3000);
    return () => {
      clearInterval(aboutInterval);
      clearInterval(deptInterval);
      clearInterval(scopesInterval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const targetDate = new Date("2027-02-04T00:00:00").getTime();
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance > 0) {
        setCountdown({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor(
            (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
          ),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000),
        });
      }
    };
    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateMarqueeOffset = () => {
      const navEl = document.querySelector(".navbar");
      if (!navEl) {
        setMarqueeTopOffset(null);
        return;
      }
      const pos = window.getComputedStyle(navEl).position;
      if (pos === "fixed") {
        setMarqueeTopOffset(Math.ceil(navEl.getBoundingClientRect().height));
      } else {
        setMarqueeTopOffset(null);
      }
    };

    updateMarqueeOffset();
    window.addEventListener("resize", updateMarqueeOffset);

    let observer;
    const navEl = document.querySelector(".navbar");
    if (navEl && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(updateMarqueeOffset);
      observer.observe(navEl);
    }

    return () => {
      window.removeEventListener("resize", updateMarqueeOffset);
      if (observer) observer.disconnect();
    };
  }, []);

  const slides = [
    {
      image: "/assets/slide4.JPG",
      overlay: "rgba(0,0,0,0.3)",
      title: (
        <>
          3<sup>rd</sup> International Conference
        </>
      ),
      on: "on",
      subtitle: "Signal Processing, Communication, Power & Embedded Systems",
    },
    {
      image: "/assets/slide1.png",
      overlay: "rgba(0,0,0,0.2)",
      title:
        "Centurion University of Technology and Management, Paralakhemundi, Odisha",
      subtitle: (
        <>
          4<sup>th</sup>-6<sup>th</sup> February 2027
        </>
      ),
      tag: "Hybrid Mode",
    },
    {
      image: "/assets/slide5.JPG",
      overlay: "rgba(0,0,0,0.3)",
      subtitle: "",
      tag: "IEEE Conference",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  const conferenceInfo = [
    {
      icon: <FaCalendarAlt />,
      label: "Dates",
      value: (
        <>
          4<sup>th</sup>-6<sup>th</sup> Feb 2027
        </>
      ),
      color: "#FF6B6B",
      link: "/imp-dates",
    },
    {
      icon: <FaMapMarkerAlt />,
      label: "Venue",
      value:
        "Centurion University of Technology and Management, Paralakhemundi",
      color: "#4ECDC4",
      link: "https://maps.app.goo.gl/hVvbqeLRXWvEa9gT9",
    },
    {
      icon: <FaPaperPlane />,
      label: "Submit Paper",
      value: "Open Now",
      color: "#45B7D1",
      link: "/paper-submission",
    },
    {
      icon: <FaAward />,
      label: "Publication",
      value: "IEEE Xplore",
      color: "#96CEB4",
      link: "/publication",
    },
    {
      icon: <MdAppRegistration />,
      label: "Mode",
      value: "Hybrid",
      color: "#DDA0DD",
      link: "/program-schedule",
    },
  ];

  const infoRef = useScrollAnim();
  const confAboutRef = useScrollAnim();
  const speakersRef = useScrollAnim();
  const aboutRef = useScrollAnim();
  const deptRef = useScrollAnim();
  const scopesRef = useScrollAnim();
  const copyrightRef = useScrollAnim();
  const datesRef = useScrollAnim();

  const importantDates = [
    {
      phase: "Phase 01",
      title: "Paper Submission open",
      date: "01 May 2026",
      month: "MAY",
      day: "01",
      year: "2026",
      icon: <FaRocket />,
      accent: "#0284c7",
      start: new Date("2026-05-01"),
      end: new Date("2026-10-31"),
    },
    {
      phase: "Phase 02",
      title: "Paper Submission close",
      subTitle: "Hard Deadline",
      isHardDeadline: true,
      oldDate: "October 15th, 2026",
      date: "October 31st, 2026",
      month: "OCT",
      day: "31",
      year: "2026",
      note: "Hard Deadline — No further extension.",
      icon: <FaFireAlt />,
      accent: "#ef4444",
      start: new Date("2026-10-31"),
      end: new Date("2026-10-31"),
    },
    {
      phase: "Phase 03",
      title: "Notification of Acceptance",
      date: "05 - 15 December 2026",
      month: "DEC",
      day: "05",
      year: "2026",
      icon: <FaBell />,
      accent: "#6366f1",
      start: new Date("2026-12-05"),
      end: new Date("2026-12-15"),
    },
    {
      phase: "Phase 04",
      title: "Early Bird Registration & Camera Ready submission",
      date: "16 - 31 December, 2026",
      month: "DEC",
      day: "16–31",
      year: "2026",
      icon: <FaUserCheck />,
      accent: "#0d9488",
      start: new Date("2026-12-16T00:00:00"),
      end: new Date("2026-12-31T23:59:59"),
    },
    {
      phase: "Phase 05",
      title: "Late Registration",
      date: "01 - 05 January, 2027",
      month: "JAN",
      day: "01–05",
      year: "2027",
      icon: <FaBell />,
      accent: "#7c3aed",
      start: new Date("2027-01-01T00:00:00"),
      end: new Date("2027-01-05T23:59:59"),
    },
    {
      phase: "Phase 06",
      title: "Conference Dates",
      date: "04-06 February 2027",
      month: "FEB",
      day: "04–06",
      year: "2027",
      icon: <FaStar />,
      accent: "#f59e0b",
      start: new Date("2027-02-04"),
      end: new Date("2027-02-07"),
    },
  ].map((d) => {
    const now = new Date();
    if (now > d.end) return { ...d, status: "over" };
    if (now >= d.start) return { ...d, status: "active" };
    return { ...d, status: "upcoming" };
  });

  return (
    <div className="home-container">
      {/* Marquee Section */}
      <div
        className="marquee-section"
        style={
          marqueeTopOffset !== null
            ? { marginTop: `${marqueeTopOffset}px` }
            : undefined
        }
      >
        <div className="marquee-text">
          <Link to="/registration" className="marquee-reg-link">
            <span className="marquee-reg-badge">NEW</span>
            <span className="marquee-reg-text">
              {isRegOpen
                ? "Author Registration & Camera-Ready Submission Open (Extended till 31-12-2026) • Late Registration: 01 - 05 Jan, 2027 — Register Now →"
                : "Author Registration will open on 16-12-2026 (Begins 16th Dec 2026) — Click for Details →"}
            </span>
          </Link>
          <span className="marquee-sep">&nbsp;&nbsp;||&nbsp;&nbsp;</span>
          <span className="marquee-info-span">
            Conference Record Number: 71015X &nbsp;&nbsp;||&nbsp;&nbsp; Accepted
            papers will be submitted for inclusion into IEEE Xplore subject to
            meeting IEEE Xplore's scope and quality requirements
          </span>
        </div>
      </div>

      {/* Hero Slider Section */}
      <section className="hero-section">
        <div className="slider-container">
          <div className="countdown-overlay">
            <h3 className="countdown-title">Conference Starts In</h3>
            <div className="countdown-boxes">
              <div className="countdown-box">
                <div className="countdown-number">{countdown.days}</div>
                <div className="countdown-label">Days</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-number">{countdown.hours}</div>
                <div className="countdown-label">Hours</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-number">{countdown.minutes}</div>
                <div className="countdown-label">Minutes</div>
              </div>
              <div className="countdown-box">
                <div className="countdown-number">{countdown.seconds}</div>
                <div className="countdown-label">Seconds</div>
              </div>
            </div>
          </div>

          {slides.map((slide, index) => (
            <div
              key={index}
              className={`slider-slide ${index === currentSlide ? "active" : ""}`}
              style={{
                backgroundImage: `linear-gradient(${slide.overlay}, ${slide.overlay}), url(${slide.image})`,
              }}
            >
              <div className="slide-content">
                {slide.tag && <div className="slide-badge">{slide.tag}</div>}
                <h1 className="slide-title">{slide.title}</h1>
                {slide.on && <h2 className="slide-on">{slide.on}</h2>}
                <h2 className="slide-subtitle">{slide.subtitle}</h2>
                {/* <div className="slide-actions">
                  <button
                    className="secondary-btn"
                    onClick={() => window.open("/paper-submission", "_blank")}
                  >
                    <FaPaperPlane className="btn-icon" />
                    Submit Paper
                  </button>
                </div> */}
              </div>
            </div>
          ))}

          <button className="slider-btn prev" onClick={prevSlide}>
            ‹
          </button>
          <button className="slider-btn next" onClick={nextSlide}>
            ›
          </button>
        </div>

        {/* Conference Quick Info */}
        <div className="conference-quick-info anim-fade-up" ref={infoRef}>
          <div className="info-grid">
            {conferenceInfo.map((item, index) => {
              const isExternal = item.link.startsWith("http");
              const isHash = item.link.startsWith("#");

              if (isExternal) {
                return (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="info-card"
                    key={index}
                    style={{ textDecoration: "none" }}
                  >
                    <div
                      className="info-icon"
                      style={{ backgroundColor: item.color }}
                    >
                      {item.icon}
                    </div>
                    <div className="info-content">
                      <div className="info-label">{item.label}</div>
                      <div className="info-value">{item.value}</div>
                    </div>
                  </a>
                );
              }

              const CardWrapper = isHash ? "a" : Link;
              const linkProps = isHash
                ? { href: item.link }
                : { to: item.link };

              return (
                <CardWrapper
                  {...linkProps}
                  className="info-card"
                  key={index}
                  style={{ textDecoration: "none" }}
                >
                  <div
                    className="info-icon"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.icon}
                  </div>
                  <div className="info-content">
                    <div className="info-label">{item.label}</div>
                    <div className="info-value">{item.value}</div>
                  </div>
                </CardWrapper>
              );
            })}
          </div>
        </div>
      </section>

      {/* Keynote Speakers Scrolling Strip */}
      <section className="speakers-section anim-fade-up" ref={speakersRef}>
        <div className="section-header">
          <h2 className="section-title">Keynote Speakers</h2>
          <p className="section-subtitle">
            Learn from World-renowned Experts and Industry Leaders
          </p>
        </div>
        <div className="speakers-strip-wrapper">
          <div className="speakers-strip-track">
            {[...speakers, ...speakers].map((speaker, i) => {
              const isFeatured = isVIPSpeaker(speaker);
              return (
                <div
                  className={`speaker-card${isFeatured ? ' speaker-card-featured' : ''}`}
                  key={i}
                >
                  <div className="speaker-image-wrapper">
                    <img src={speaker.image} alt={speaker.name} className="speaker-image" />
                  </div>
                  <div className="speaker-card-divider"></div>
                  <h3 className="speaker-name">{speaker.name}</h3>
                  {isFeatured && (
                    <span className="speaker-featured-tag">Distinguished Speaker</span>
                  )}
                  <div className="speaker-card-divider2"></div>
                  <p className="speaker-profession">{speaker.profession}</p>
                  <button className="speaker-see-more" onClick={() => setSelectedSpeaker(speaker)}>
                    See More →
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About the Conference Section */}
      <section className="conf-about-section anim-fade-up" ref={confAboutRef}>
        <div className="section-header">
          <h2 className="section-title">SCOPES-2027</h2>
          <p className="section-subtitle">
            Bringing Together Researchers, Engineers, and Industry Experts
          </p>
        </div>
        <div className="conf-about-body">
          <div className="conf-vm-grid">
            <div className="conf-vm-card conf-vision">
              <h3>Vision</h3>
              <p>
                To become a leading international platform that fosters
                innovation, interdisciplinary research, and collaboration in
                emerging technologies, driving the development of intelligent,
                sustainable, and future-ready engineering solutions aligned with
                global and industrial needs.
              </p>
            </div>
            <div className="conf-vm-card conf-mission">
              <h3>Mission</h3>
              <ul>
                <li>
                  To provide a global forum for researchers, academicians, and
                  industry professionals to present and exchange cutting-edge
                  research.
                </li>
                <li>
                  To promote integration of signal processing, communication,
                  power, quantum technologies, and embedded systems.
                </li>
                <li>
                  To address real-world industrial challenges through innovative
                  and scalable solutions.
                </li>
                <li>
                  To encourage collaboration between academia and industry for
                  technology transfer and innovation.
                </li>
                <li>
                  To support the development of sustainable, intelligent, and
                  human-centric technologies aligned with IEEE's mission of
                  advancing technology for humanity.
                </li>
              </ul>
            </div>
          </div>
          <br />
          <ul className="conf-about-intro">
            <li>
              The IEEE International Conference on Signal Processing,
              Communication, Power and Embedded Systems (SCOPES) is a premier
              forum dedicated to advancing research and innovation in key
              engineering domains. The conference brings together researchers,
              academicians, industry experts, and students from across the globe
              to exchange ideas, present cutting-edge research, and foster
              collaborative partnerships.
            </li>
            <li>
              SCOPES focuses on both fundamental and applied aspects of signal
              processing, communication systems, power engineering, quantum
              technology, and embedded systems. It highlights emerging trends
              such as artificial intelligence, next-generation communication
              (5G/6G), smart energy systems, advanced chip design, and
              intelligent embedded solutions.
            </li>
            <li>
              The conference aims to bridge the gap between academia and
              industry by addressing real-world challenges in areas such as
              smart manufacturing, healthcare technologies, sustainable energy,
              and intelligent infrastructure. Through keynote talks, technical
              sessions, and tutorials, participants gain insights into the
              latest technological advancements and future directions.
            </li>
            <li>
              SCOPES aligns with IEEE's mission of advancing technology for
              humanity by promoting innovation, interdisciplinary research, and
              knowledge sharing at a global level.
            </li>
          </ul>
        </div>
      </section>

      {/* Speaker Modal */}
      {selectedSpeaker && (
        <div
          className="speaker-modal-overlay"
          onClick={() => setSelectedSpeaker(null)}
        >
          <div className="speaker-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedSpeaker(null)}
            >
              ×
            </button>
            <div className="modal-content">
              <div className="modal-left">
                <img
                  src={selectedSpeaker.image}
                  alt={selectedSpeaker.name}
                  className="modal-speaker-image"
                />
              </div>
              <div className="modal-right">
                <h2 className="modal-speaker-name">{selectedSpeaker.name}</h2>
                <p className="modal-speaker-profession">
                  {selectedSpeaker.profession}
                </p>
                <div className="modal-section">
                  <h3>About</h3>
                  <p>
                    {selectedSpeaker.about.length > 300 ? (
                      <>
                        {selectedSpeaker.about.substring(0, 300)}...
                        <button
                          className="read-more-btn"
                          onClick={(e) => {
                            e.target.previousSibling.textContent =
                              selectedSpeaker.about;
                            e.target.style.display = "none";
                          }}
                        >
                          Read More
                        </button>
                      </>
                    ) : (
                      selectedSpeaker.about
                    )}
                  </p>
                </div>
                <div className="modal-section">
                  <h3>Talk Title</h3>
                  <p className="talk-title">{selectedSpeaker.talkTitle}</p>
                </div>
                <div className="modal-section">
                  <h3>Abstract</h3>
                  <p>{selectedSpeaker.abstract}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* About University Section */}
      <section className="about-university-section anim-fade-up" ref={aboutRef}>
        <div className="section-header">
          <h2 className="section-title">
            Centurion University of Technology and Management, Odisha
          </h2>
          <p className="section-subtitle">Accredited with 'A+' Grade by NAAC</p>
        </div>
        <div className="about-content">
          <div className="about-image-slider anim-slide-left">
            <img
              key={aboutImgIndex}
              src={aboutImages[aboutImgIndex].src}
              alt="CUTM Campus"
              className="about-img"
            />
            <div className="scopes-img-title">
              {aboutImages[aboutImgIndex].title}
            </div>
          </div>
          <div className="about-text anim-slide-right">
            <p>
              ▪ Centurion University of Technology & Management (CUTM) is a
              State-notified Skill University, accredited A+ by NAAC, the only
              Skill University in India to hold this distinction. Recognised as
              a “Centre of Excellence” by the Ministry of Skill Development &
              Entrepreneurship (MoSDE), Government of India, Centurion is also
              approved by DGCA as a Drone Pilot Training Institute and has been
              accorded Section-1 University status by the Department of
              Education and Training, Government of Australia. The Outlook, in
              its rankings for 2024 and 2025, ranked Centurion University as the
              No.1 Skill University in India and among the Top-10 Private State
              Universities nationally, two years consecutively.
              <a
                href="https://cutm.ac.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="cutm-inline-link"
              >
                Visit cutm.ac.in →
              </a>
            </p>
            <p>
              ▪ The University has received national and international
              recognition for its pioneering model of integrating skill
              development into higher education, which earned the University
              citations by name in the United Nations General Assembly debate in
              education, UNESCO, the World Bank, NITI Aayog, and the British
              Council, among others, affirming its role as a model institution
              for inclusive, impactful, and transformative education.
            </p>
            <p>
              ▪ Centurion University has also been awarded the “Green Gown Award
              International 2025 – Highly Commendable Nature Positive” by the
              Environmental Association for Universities and Colleges (EAUC) in
              partnership with the International Association of Universities and
              the UN Environmental Program, thus confirming the commitment
              towards ecological sustainability.
            </p>
            <p>
              ▪ Centurion University’s mission is to integrate skill, education,
              and enterprise to create meaningful livelihoods and social
              transformation. Through Gram Tarang Training & Employability
              Services (GTETS) - our social enterprise and the first NSDC
              partner - we have skilled over 850,000 youth from
              below-poverty-line and indigenous communities, including
              differently-abled individuals, helping them secure dignified
              employment and sustainable livelihoods.
            </p>
          </div>
        </div>
      </section>

      {/* About School of Engineering and Technology (SoET) */}
      <section
        className="scopes-conference-section anim-fade-up"
        ref={scopesRef}
      >
        <div className="section-header">
          <h2 className="section-title">
            School of Engineering and Technology, Paralakhemundi
          </h2>
          {/* <p className="section-subtitle">SoET - Centurion University of Technology and Management</p> */}
        </div>
        <div className="scopes-content">
          <div className="scopes-text anim-slide-left">
            <p>
              {" "}
              Established in 1997 at Paralakhemundi and expanded to Bhubaneswar
              in 2008, the School of Engineering and Technology at Centurion
              University of Technology and Management (CUTM), Odisha, has been
              committed to excellence in engineering education, research,
              innovation, and skill development. Since its inception, the School
              has nurtured competent, socially responsible, and globally
              competitive engineers equipped to address contemporary
              technological challenges and contribute effectively to industry,
              academia, and society.
            </p>
            <p>
              {" "}
              SoET is equipped with state-of-the-art laboratories, innovation
              centers, and research facilities that foster hands-on learning and
              industry-ready skill development. The school maintains strong
              collaborations with leading industries and research organizations
              to ensure curriculum relevance and placement excellence.
            </p>
            {/* <p>▪ With a focus on interdisciplinary research, entrepreneurship, and societal impact, SoET actively contributes to national and international conferences, publications, and funded research projects, making it a vibrant center for academic and technological advancement.</p> */}
          </div>
          <div className="scopes-image-slider anim-slide-right">
            <img
              key={scopesImgIndex}
              src={scopesImages[scopesImgIndex].src}
              alt="SoET"
              className="scopes-img"
            />
            <div className="scopes-img-title">
              {scopesImages[scopesImgIndex].title}
            </div>
          </div>
        </div>
      </section>

      {/* Department Section */}
      <section className="department-section anim-fade-up" ref={deptRef}>
        <div className="section-header">
          <h2 className="section-title">
            Department of Electronics and Communication Engineering,
            Paralakhemundi
          </h2>
        </div>
        <div className="department-content">
          <div className="department-image anim-slide-left">
            <img
              key={deptImgIndex}
              src={deptImages[deptImgIndex].src}
              alt="ECE Department"
              className="dept-img"
            />
            <div className="scopes-img-title">
              {deptImages[deptImgIndex].title}
            </div>
          </div>
          <div className="department-text anim-slide-right">
            <p>
              Department of Electronics and Communication Engineering aims to
              produce qualified and dynamic engineers in the fast-changing area
              of Smart Devices, Mobile Emerging Technologies, Automation,
              Industrial IoT, and VLSI. The Department has sophisticated and
              modern laboratory equipment and software/tool (HFSS, CADENCE,
              MATLAB, MULTISIM, KEIL uVision, LABVIEW) for research and
              development work in the areas of Antenna and Microwave
              Engineering, Signal Processing and Communication, VLSI and
              Embedded System. The department undertakes real-time application
              projects in Smart Irrigation, Industrial IoT, Soil Moisture
              Prototype Development, Insulin Pump Prototype Development and Chip
              Design
            </p>
          </div>
        </div>
      </section>

      {/* SCOPES Conference Section */}
      {/* <section className="scopes-conference-section anim-fade-up" ref={scopesRef}>
        <div className="section-header">
          <h2 className="section-title">SCOPES 2027</h2>
          <p className="section-subtitle">Signal Processing, Communication, Power & Embedded Systems</p>
        </div>
        <div className="scopes-content">
          <div className="scopes-image-slider anim-slide-left">
            <img key={scopesImgIndex} src={scopesImages[scopesImgIndex].src} alt="SCOPES Conference" className="scopes-img" />
            <div className="scopes-img-title">{scopesImages[scopesImgIndex].title}</div>
          </div>
          <div className="scopes-text anim-slide-right">
            <p>SCOPES-2027 is being organized by CUTM with technical co-sponsorship by IEEE Bhubaneswar Section and IEEE Computer society chapter (CH-11163). The aim of this conference is to bring together academicians and industry experts in the fields of Signal Processing, Communication System, Power System and Embedded Systems.</p>
            <p>The conference aims to provide a premier international forum for sharing knowledge and the latest research advancement. All submitted papers will be reviewed by experts and accepted papers will be submitted for inclusion into IEEE Xplore subject to meeting IEEE Xplore's scope and quality requirements.</p>
          </div>
        </div>
      </section> */}

      {/* SCOPES 2024 Gallery Strip */}
      <section className="gallery-strip-section">
        <div className="section-header">
          <h2 className="section-title">SCOPES-2024 Gallery</h2>
          <p className="section-subtitle">
            Glimpses from the previous conference
          </p>
        </div>
        <div className="gallery-strip-wrapper">
          <div className="gallery-strip-track">
            {[...Array(2)].flatMap((_, si) =>
              [
                // { n: 1, ext: "png" },
                // { n: 2, ext: "png" },
                { n: 3, ext: "webp" },
                { n: 4, ext: "webp" },
                { n: 5, ext: "webp" },
                { n: 6, ext: "webp" },
                { n: 7, ext: "webp" },
                { n: 8, ext: "webp" },
                { n: 9, ext: "webp" },
                { n: 10, ext: "webp" },
                // { n: 10, ext: "jpeg" },
                // { n: 11, ext: "jpeg" },
                // { n: 12, ext: "jpeg" },
                // { n : 13, ext: "jpeg" },
                // { n : 14, ext: "jpeg" },
                // { n : 15, ext: "jpeg" },
                // { n : 16, ext: "jpeg" },
                // { n : 18, exy: "jpg" },
                // { n : 19, ext: "jpeg" },
              ].map((img, i) => (
                <img
                  key={`${si}-${i}`}
                  src={`/scopes-prev/scopes2024/scope${img.n}.${img.ext}`}
                  alt={`SCOPES 2024 - ${img.n}`}
                  className="gallery-strip-img"
                />
              )),
            )}
          </div>
        </div>
      </section>

      {/* SCOPES 2016 Gallery Strip */}
      <section className="gallery-strip-section">
        <div className="section-header">
          <h2 className="section-title">SCOPES-2016 Gallery</h2>
          <p className="section-subtitle">
            Glimpses from the previous conference
          </p>
        </div>
        <div className="gallery-strip-wrapper">
          <div className="gallery-strip-track">
            {[...Array(2)].flatMap((_, si) =>
              [
                { n: 1, ext: "webp" },
                { n: 2, ext: "webp" },
                { n: 3, ext: "webp" },
                { n: 21, ext: "webp" },
                { n: 22, ext: "webp" },
                { n: 23, ext: "webp" },
                { n: 24, ext: "webp" },
                { n: 25, ext: "webp" },
                { n: 26, ext: "webp" },
                { n: 27, ext: "webp" },
                { n: 28, ext: "webp" },
                { n: 29, ext: "webp" },
                { n: 30, ext: "webp" },
                { n: 31, ext: "webp" },
                { n: 32, ext: "webp" },
                { n: 33, ext: "webp" },
                { n: 34, ext: "webp" },
                { n: 35, ext: "webp" },
                { n: 36, ext: "webp" },
                { n: 37, ext: "webp" },
                { n: 38, ext: "webp" },
                { n: 39, ext: "webp" },
                { n: 40, ext: "webp" },
                { n: 41, ext: "webp" },
                { n: 42, ext: "webp" },
                { n: 43, ext: "webp" },
                { n: 44, ext: "webp" },
                { n: 45, ext: "webp" },
                { n: 46, ext: "webp" },
                { n: 47, ext: "webp" },
                { n: 48, ext: "webp" },
                { n: 49, ext: "webp" },
                { n: 50, ext: "webp" },
                { n: 51, ext: "webp" },
                { n: 52, ext: "webp" },
                { n: 53, ext: "webp" },
                { n: 54, ext: "webp" },
                { n: 55, ext: "webp" },
                { n: 56, ext: "webp" },
                { n: 57, ext: "webp" },
                { n: 58, ext: "webp" },
                { n: 59, ext: "webp" },
                { n: 60, ext: "webp" },
                { n: 61, ext: "webp" },
                { n: 62, ext: "webp" },
                { n: 63, ext: "webp" },
                { n: 64, ext: "webp" },
                { n: 65, ext: "webp" },
                { n: 66, ext: "webp" },
                { n: 67, ext: "webp" },
                { n: 68, ext: "webp" },
              ].map((img, i) => (
                <img
                  key={`${si}-${i}`}
                  src={`/scopes-prev/scopes2016/scopes${img.n}.${img.ext}`}
                  alt={`SCOPES 2016 - ${img.n}`}
                  className="gallery-strip-img"
                />
              )),
            )}
          </div>
        </div>
      </section>

      {/* IEEE Copyright Section */}
      <section
        className="ieee-copyright-section anim-zoom-in"
        ref={copyrightRef}
      >
        <h3 className="copyright-heading">IEEE Copyright Details</h3>
        <div className="copyright-list">
          <p>U.S. Government work not protected by U.S. copyright</p>
          <p>79-8-3315-0645-2/24/$31.00 ©2024 Crown</p>
          <p>979-8-3315-0645-2/24/$31.00 ©2024 European Union</p>
          <p>979-8-3315-0645-2/24/$31.00 ©2024 IEEE</p>
        </div>
      </section>

      {/* Important Dates (Landscape) & Registration Fees (3 Categories) */}
      <section className="dates-fees-section anim-fade-up" ref={datesRef}>
        <div className="section-header">
          <h2 className="section-title">Important Information</h2>
          <p className="section-subtitle">
            Key conference dates &amp; registration fee structure
          </p>
        </div>

        <div className="home-info-container">
          {/* 1. Important Dates in Landscape Mode */}
          <div className="home-dates-landscape">
            <div className="home-block-header">
              <div className="home-block-title-group">
                {/* <span className="home-block-pill">Timeline</span> */}
                <h3 className="home-block-title">
                  <FaCalendarAlt className="home-block-icon" /> Important Dates
                </h3>
              </div>
              <Link to="/imp-dates" className="home-block-link">
                View All Details <FaArrowRight />
              </Link>
            </div>

            <div className="home-dates-landscape-grid">
              {importantDates.map((item, index) => {
                const isHard = item.isHardDeadline;
                return (
                  <div
                    key={index}
                    className={`home-date-card status-${item.status} ${isHard ? "is-hard-deadline" : ""}`}
                    style={{ "--card-accent": item.accent }}
                  >
                    <div className="home-date-card-top">
                      <span className="home-date-phase">{item.phase}</span>
                      {isHard ? (
                        <span className="home-date-status-badge hard">
                          <FaFireAlt className="pulse" /> Hard Deadline
                        </span>
                      ) : item.status === "active" ? (
                        <span className="home-date-status-badge active">
                          <span className="dot" /> Active Now
                        </span>
                      ) : item.status === "over" ? (
                        <span className="home-date-status-badge over">Closed</span>
                      ) : (
                        <span className="home-date-status-badge upcoming">Upcoming</span>
                      )}
                    </div>

                    <div className="home-date-card-body">
                      <div className="home-date-cal-block">
                        <span className="home-date-month">{item.month}</span>
                        <span className="home-date-day">{item.day}</span>
                        <span className="home-date-year">{item.year}</span>
                      </div>
                      <div className="home-date-meta">
                        <h4 className="home-date-name">{item.title}</h4>
                      </div>
                    </div>

                    {isHard ? (
                      <div className="home-date-hard-box">
                        <div className="home-date-hard-row">
                          <span className="home-date-crossed">{item.oldDate}</span>
                          <span className="home-date-arrow">➔</span>
                          <span className="home-date-new">{item.date}</span>
                        </div>
                        <div className="home-date-hard-note">
                          <FaExclamationTriangle style={{ flexShrink: 0, fontSize: 10 }} />
                          <span>{item.note}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="home-date-footer">
                        <span className="home-date-footer-val">{item.date}</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Registration Fees */}
          <div className="home-fees-landscape">
            <div className="home-block-header">
              <div className="home-block-title-group">
                {/* <span className="home-block-pill fees-pill">Fees</span> */}
                <h3 className="home-block-title">Registration Fees</h3>
                <span className={`home-reg-status-pill ${isRegOpen ? "open" : "upcoming"}`}>
                  {isRegOpen ? "Registration Open Now" : "Author Registration Opens: 16-12-2026"}
                </span>
              </div>
              <Link to="/registration" className="home-block-link">
                Full Details <FaArrowRight />
              </Link>
            </div>

            <div className="fees-table-wrapper">
              <table className="fees-table fees-table-normal">
                <thead>
                  <tr>
                    <th>Category</th>
                    <th>Delegate Type</th>
                    <th>Early Bird<br/><span className="fee-th-date">(16 Dec - 31 Dec, 2026)</span></th>
                    <th>Late <br/><span className="fee-th-date">(01 Jan - 05 Jan, 2027)</span></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td rowSpan="3" className="fee-parent-cat">R&amp;D and Industry Participants</td>
                    <td className="fee-sub-cat fee-ieee">IEEE Member</td>
                    <td className="fee-price fee-early">₹ 9,000</td>
                    <td className="fee-price fee-regular">₹ 10,000</td>
                  </tr>
                  <tr>
                    <td className="fee-sub-cat">Non-IEEE Member</td>
                    <td className="fee-price fee-early">₹ 10,000</td>
                    <td className="fee-price fee-regular">₹ 11,000</td>
                  </tr>
                  <tr>
                    <td className="fee-sub-cat">Foreign Delegate</td>
                    <td className="fee-price fee-early">$ 250</td>
                    <td className="fee-price fee-regular">$ 275</td>
                  </tr>

                  <tr className="fee-group-start">
                    <td rowSpan="3" className="fee-parent-cat">Faculty Participants from Academia</td>
                    <td className="fee-sub-cat fee-ieee">IEEE Member</td>
                    <td className="fee-price fee-early">₹ 8,000</td>
                    <td className="fee-price fee-regular">₹ 9,000</td>
                  </tr>
                  <tr>
                    <td className="fee-sub-cat">Non-IEEE Member</td>
                    <td className="fee-price fee-early">₹ 9,000</td>
                    <td className="fee-price fee-regular">₹ 10,000</td>
                  </tr>
                  <tr>
                    <td className="fee-sub-cat">Foreign Delegate</td>
                    <td className="fee-price fee-early">$ 225</td>
                    <td className="fee-price fee-regular">$ 250</td>
                  </tr>

                  <tr className="fee-group-start">
                    <td rowSpan="3" className="fee-parent-cat">UG/PG Students &amp; Research Scholars</td>
                    <td className="fee-sub-cat fee-ieee">IEEE Member</td>
                    <td className="fee-price fee-early">₹ 7,000</td>
                    <td className="fee-price fee-regular">₹ 8,000</td>
                  </tr>
                  <tr>
                    <td className="fee-sub-cat">Non-IEEE Member</td>
                    <td className="fee-price fee-early">₹ 8,000</td>
                    <td className="fee-price fee-regular">₹ 9,000</td>
                  </tr>
                  <tr>
                    <td className="fee-sub-cat">Foreign Delegate</td>
                    <td className="fee-price fee-early">$ 200</td>
                    <td className="fee-price fee-regular">$ 225</td>
                  </tr>

                  <tr className="fee-group-start">
                    <td rowSpan="2" className="fee-parent-cat">Listener / Accompany Person</td>
                    <td className="fee-sub-cat">Indian Attendee</td>
                    <td className="fee-price fee-early">₹ 2,000</td>
                    <td className="fee-price fee-regular">₹ 3,000</td>
                  </tr>
                  <tr>
                    <td className="fee-sub-cat">Foreign Delegate</td>
                    <td className="fee-price fee-early">$ 100</td>
                    <td className="fee-price fee-regular">$ 125</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="fees-note">
              * Fee includes Conference Kit, Banquet, Lunch, Tea, and GST as applicable.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
