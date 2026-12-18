import { useEffect, useRef, useState } from "react";
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import logo from "../assets/logos/opgan_logo.png";
import plantationImage from "../assets/home/Opgan-Slider-1.jpg";
import foodImage from "../assets/home/opgan-slider-2.jpg";
import ecosystemImage from "../assets/home/opgan-slider-3.jpg";
import maintenanceImage from "../assets/fservice4.jpg";
import nurseryImage from "../assets/fservice-2.jpg";
import processingImage from "../assets/slide2-df.jpg";
import repopulationImage from "../assets/fservice-1.jpg";
import aboutImage from "../assets/address-oil-palm.png";
import benefitsImage from "../assets/home/OPGAN-HOME-2.jpg";
import marketIcon1 from "../assets/icons/1.png";
import marketIcon2 from "../assets/icons/2.png";
import marketIcon3 from "../assets/icons/3.png";
import marketIcon4 from "../assets/icons/4.png";
import marketIcon5 from "../assets/icons/5.png";
import marketIcon6 from "../assets/icons/6.png";
import partner0 from "../assets/logos/0.png";
import partner1 from "../assets/logos/1.png";
import partner2 from "../assets/logos/2.png";
import partner3 from "../assets/logos/3.png";
import partner4 from "../assets/logos/4.png";
import partner5 from "../assets/logos/5.png";
import partner6 from "../assets/logos/6.png";
import partner7 from "../assets/logos/7.png";
import partner8 from "../assets/logos/8.png";
import partner9 from "../assets/logos/9.png";
import partner10 from "../assets/logos/10.png";
import "./Homepage.css";

const slideDuration = 1200;
const slideInterval = 8000;

const slides = [
  {
    image: plantationImage,
    title: "Addressing the Nigeria Oil Palm Challenges",
    description:
      "Strengthening coordination, improving management practices, and creating market linkages across Nigeria’s oil palm sector.",
    primaryLabel: "Explore more",
    primaryHref: "/about-us/",
    secondaryLabel: "Get in touch",
    secondaryHref: "https://opgan.org.ng/contacts/",
  },
  {
    image: foodImage,
    title: "Contributing to Food Security in Nigeria",
    description:
      "Improving management practices, creating market linkages, and promoting fair trade among key value chain actors in the industry.",
    primaryLabel: "Explore more",
    primaryHref: "/about-us/",
    secondaryLabel: "Get in touch",
    secondaryHref: "https://opgan.org.ng/contacts/",
  },
  {
    image: ecosystemImage,
    title: "Revamping the Oil Palm Ecosystem in Nigeria",
    description:
      "Revitalizing oil palm plantations and promoting the agricultural potential of communities throughout Nigeria.",
    primaryLabel: "Explore more",
    primaryHref: "/about-us/",
    secondaryLabel: "Get in touch",
    secondaryHref: "https://opgan.org.ng/contacts/",
  },
];

const opportunities = [
  {
    icon: "finance",
    title: "Finance opportunities",
    description:
      "Creating better acceptance of oil palm through awareness of its many advantages.",
  },
  {
    icon: "trade",
    title: "Trade opportunities",
    description:
      "Identifying and meeting the latest trade opportunities in the market.",
  },
  {
    icon: "products",
    title: "Product diversification",
    description:
      "Supporting new and reformulated products using Nigerian oil palm.",
  },
];

const sectors = [
  {
    number: "01",
    title: "Plantation Maintenance",
    description:
      "Promoting productive plantations and biodiversity through better farming practices.",
    image: maintenanceImage,
  },
  {
    number: "02",
    title: "Nursery Development",
    description:
      "Supporting quality planting materials and the development of oil palm nurseries.",
    image: nurseryImage,
  },
  {
    number: "03",
    title: "Oil Palm Processing",
    description:
      "Encouraging efficient processing that helps Nigerian palm oil meet market needs.",
    image: processingImage,
  },
  {
    number: "04",
    title: "Oil Palm Re-population",
    description:
      "Helping renew aging plantations and expand the country’s oil palm production.",
    image: repopulationImage,
  },
];

const marketInsights = [
  {
    title: "Market highlights",
    description:
      "An overview of oil palm markets, statistics, trading, supply, and demand.",
    icon: marketIcon1,
  },
  {
    title: "Market performance",
    description:
      "Market information to help stakeholders follow performance and opportunities.",
    icon: marketIcon3,
  },
  {
    title: "Trade statistics",
    description:
      "Insight into trade trends and policies affecting the oil palm value chain.",
    icon: marketIcon4,
  },
  {
    title: "Market comparison",
    description:
      "Comparing local market trends with other agricultural commodity markets.",
    icon: marketIcon5,
  },
  {
    title: "Development reports",
    description:
      "Reports to help farmers and businesses evaluate conditions and identify trends.",
    icon: marketIcon6,
  },
  {
    title: "Private equity",
    description:
      "Encouraging investment that strengthens small-scale oil palm producers.",
    icon: marketIcon2,
  },
];

const benefits = [
  {
    title: "Poverty alleviation",
    description:
      "Better production practices can improve household incomes and create employment.",
  },
  {
    title: "Financing opportunities",
    description:
      "Support for members preparing projects for diverse funding opportunities.",
  },
  {
    title: "Farmer training and seminars",
    description:
      "Access to practical learning and training programs for association members.",
  },
  {
    title: "Career advice and support",
    description:
      "Technical guidance on seedlings, planting, and good agricultural practices.",
  },
  {
    title: "Relationship development",
    description:
      "Cooperation and clusters that strengthen connections across the value chain.",
  },
];

const partners = [
  {
    name: "Bank of Agriculture",
    image: partner0,
    href: "https://www.boanig.com/",
  },
  {
    name: "Development Bank of Nigeria",
    image: partner1,
    href: "https://www.devbankng.com/",
  },
  { name: "Bank of Industry", image: partner2, href: "https://www.boi.ng/" },
  {
    name: "Standards Organisation of Nigeria",
    image: partner3,
    href: "https://son.gov.ng/",
  },
  {
    name: "Raw Materials Research and Development Council",
    image: partner4,
    href: "https://rmrdc.gov.ng/",
  },
  {
    name: "Nigerian Institute for Oil Palm Research",
    image: partner5,
    href: "https://nifor.gov.ng/",
  },
  {
    name: "Nigerian Export Promotion Council",
    image: partner6,
    href: "https://nepc.gov.ng/",
  },
  {
    name: "Food and Agriculture Organization",
    image: partner9,
    href: "https://www.fao.org/home/en",
  },
  {
    name: "Federal Ministry of Industry, Trade and Investment",
    image: partner8,
    href: "https://fmiti.gov.ng/",
  },
  { name: "IIF", image: partner7, href: "https://www.iif.com/" },
  {
    name: "United Nations Industrial Development Organization",
    image: partner10,
    href: "https://www.unido.org/",
  },
];

function OpportunityIcon({ name }) {
  const paths = {
    finance: (
      <>
        <path d="M5 8h14v11H5zM8 8V5h8v3M8 12h8M8 15h5" />
        <circle cx="17.5" cy="15.5" r="3.5" />
        <path d="m20 18 2 2" />
      </>
    ),
    trade: (
      <>
        <circle cx="12" cy="12" r="8" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1" />
        <path d="m3 17 4-4M2 21l5-5M17 7l4-4" />
      </>
    ),
    products: (
      <>
        <path d="M12 3 4 7l8 4 8-4-8-4ZM4 7v9l8 5 8-5V7M12 11v10" />
        <path d="m16 5 3-2M5 16l-2 2" />
      </>
    ),
  };

  return (
    <svg
      className="opportunity-icon"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, slideInterval);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  return (
    <section
      className="hero-slider"
      aria-label="OPGAN highlights"
      style={{ "--slide-duration": `${slideDuration}ms` }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsPaused(false);
      }}
    >
      {slides.map((slide, index) => (
        <div
          className={`hero-slide${index === activeSlide ? " is-active" : ""}`}
          key={slide.title}
          aria-hidden={index !== activeSlide}
          inert={index !== activeSlide}
          style={{ backgroundImage: `url("${slide.image}")` }}
        >
          <div className="hero-shade" />
          <div className="hero-copy">
            <p className="hero-kicker">
              Oil Palm Growers’ Association of Nigeria
            </p>
            <h1>{slide.title}</h1>
            <p className="hero-description">{slide.description}</p>
            <div className="hero-buttons">
              <a className="button button-primary" href={slide.primaryHref}>
                {slide.primaryLabel}
              </a>
              <a
                className="button button-outline"
                href={slide.secondaryHref}
                target="_blank"
                rel="noreferrer"
              >
                {slide.secondaryLabel}
              </a>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
}

function SectionHeading({ eyebrow, children }) {
  return (
    <div className="section-heading">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
    </div>
  );
}

function PartnersCarousel() {
  const trackRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [trackStep, setTrackStep] = useState(0);
  const [visibleCount, setVisibleCount] = useState(5);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isResetting, setIsResetting] = useState(false);
  const trackOffset = currentIndex * trackStep;
  const carouselPartners = [...partners, ...partners.slice(0, 5)];
  const pageCount = Math.ceil(partners.length / visibleCount);
  const currentPage = Math.min(
    Math.floor(currentIndex / visibleCount),
    pageCount - 1,
  );

  useEffect(() => {
    const track = trackRef.current;
    const updateCarouselSize = () => {
      const firstSlide = track?.querySelector(".partners-slide");

      if (track && firstSlide) {
        const gap =
          Number.parseFloat(window.getComputedStyle(track).columnGap) || 0;
        setTrackStep(firstSlide.getBoundingClientRect().width + gap);
      }

      setVisibleCount(
        window.innerWidth <= 700 ? 2 : window.innerWidth <= 1000 ? 3 : 5,
      );
    };

    const observer = new ResizeObserver(updateCarouselSize);
    if (track) observer.observe(track);
    window.addEventListener("resize", updateCarouselSize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateCarouselSize);
    };
  }, []);

  useEffect(() => {
    if (isHovered || isFocused) return undefined;

    const timer = window.setInterval(() => {
      setCurrentIndex((index) => index + 1);
    }, 7000);

    return () => window.clearInterval(timer);
  }, [isHovered, isFocused]);

  const handleTrackTransitionEnd = (event) => {
    if (event.target !== trackRef.current || event.propertyName !== "transform")
      return;
    if (currentIndex < partners.length) return;

    setIsResetting(true);
    setCurrentIndex(0);
    window.requestAnimationFrame(() => setIsResetting(false));
  };

  return (
    <div
      aria-label="OPGAN partners"
      aria-roledescription="carousel"
      className="partners-slider"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setIsFocused(false);
      }}
      onFocus={() => setIsFocused(true)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
    >
      <div className="partners-viewport">
        <div
          className="partners-track"
          onTransitionEnd={handleTrackTransitionEnd}
          ref={trackRef}
          style={{
            transform: `translate3d(-${trackOffset}px, 0, 0)`,
            transition: isResetting ? "none" : undefined,
          }}
        >
          {carouselPartners.map((partner, index) => {
            const isClone = index >= partners.length;

            return (
              <a
                aria-hidden={isClone}
                aria-label={partner.name}
                className="partners-slide"
                href={partner.href}
                key={`${partner.name}${isClone ? "-clone" : ""}`}
                rel="noreferrer"
                tabIndex={isClone ? -1 : undefined}
                target="_blank"
              >
                <img src={partner.image} alt={partner.name} loading="lazy" />
              </a>
            );
          })}
        </div>
      </div>
      <div
        aria-label="Partner logo slides"
        className="partners-dots"
        role="group"
      >
        {Array.from({ length: pageCount }, (_, page) => (
          <button
            aria-label={`Show partner slide ${page + 1} of ${pageCount}`}
            aria-pressed={currentPage === page}
            className="partners-dot"
            key={page}
            onClick={() => setCurrentIndex(page * visibleCount)}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}

function Homepage() {
  const [activeBenefit, setActiveBenefit] = useState(-1);
  const [activeSector, setActiveSector] = useState(0);

  return (
    <>
      <Header logo={logo} />
      <main className="homepage-content" id="home">
        <HeroSlider />

        <section
          className="opportunities-section"
          aria-label="OPGAN opportunities"
        >
          <div className="opportunities-grid">
            {opportunities.map((item) => (
              <article className="opportunity-card" key={item.title}>
                <span className="opportunity-icon-wrap">
                  <OpportunityIcon name={item.icon} />
                </span>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section page-section" id="about">
          <div className="about-image-wrap">
            <img
              src={aboutImage}
              alt="Oil palm growing in Nigeria"
              loading="lazy"
            />
          </div>
          <div className="about-copy">
            <SectionHeading eyebrow="About OPGAN">
              Addressing oil palm sector challenges
            </SectionHeading>
            <p>
              OPGAN works to address the challenges facing Nigeria’s oil palm
              sector and improve its competitiveness. We strengthen
              coordination, improve management practices, create market
              linkages, and promote fair trade across the value chain.
            </p>
            <a
              className="button button-primary about-learn-more"
              href={`${import.meta.env.BASE_URL}about-us`}
            >
              Learn more <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="sectors-section page-section" id="programs">
          <div className="sectors-intro">
            <SectionHeading eyebrow="OPGAN targeted sectors">
              Making strides across the industry
            </SectionHeading>
            <p>
              Organising small-scale oil palm farmers and supporting practical
              training throughout the sector.
            </p>
          </div>
          <div className="sectors-grid">
            {sectors.map((sector, index) => (
              <img
                className={`sectors-background${activeSector === index ? " is-active" : ""}`}
                key={`background-${sector.number}`}
                src={sector.image}
                alt=""
                aria-hidden="true"
              />
            ))}
            {sectors.map((sector, index) => (
              <article
                className={`sector-card${activeSector === index ? " is-active" : ""}`}
                key={sector.number}
                onMouseEnter={() => setActiveSector(index)}
              >
                <button
                  aria-label={`Show ${sector.title}`}
                  aria-pressed={activeSector === index}
                  className="sector-card-trigger"
                  onClick={() => setActiveSector(index)}
                  onFocus={() => setActiveSector(index)}
                  type="button"
                />
                <div
                  className="sector-card-mobile-image"
                  style={{ backgroundImage: `url(${sector.image})` }}
                />
                <div className="sector-card-shade" />
                <div className="sector-card-content">
                  <span>{sector.number}</span>
                  <h3>{sector.title}</h3>
                  <p>{sector.description}</p>
                  <a href={`${import.meta.env.BASE_URL}about-us`}>
                    Read more <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="market-section page-section" id="market-insight">
          <div className="market-intro">
            <SectionHeading eyebrow="Our industry">
              Market insight
            </SectionHeading>
            <p>
              Timely information helps oil palm farmers and businesses
              understand market trends and make informed decisions.
            </p>
          </div>
          <div className="market-grid">
            {marketInsights.map((item) => (
              <article className="market-card" key={item.title}>
                <span className="market-icon-wrap">
                  <img src={item.icon} alt="" />
                </span>
                <div className="market-copy">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="benefits-section page-section" id="benefits">
          <div className="benefits-content">
            <div className="benefits-copy">
              <div className="benefits-heading">
                <SectionHeading eyebrow="OPGAN benefits">
                  How OPGAN Benefits Stakeholders
                </SectionHeading>
              </div>
              <div className="benefits-accordion">
                {benefits.map((benefit, index) => {
                  const isExpanded = activeBenefit === index;
                  const descriptionId = `benefit-description-${index}`;

                  return (
                    <article
                      className={`benefit-card${isExpanded ? " is-expanded" : ""}`}
                      key={benefit.title}
                    >
                      <button
                        className="benefit-toggle"
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={descriptionId}
                        onClick={() =>
                          setActiveBenefit((current) =>
                            current === index ? -1 : index,
                          )
                        }
                      >
                        <span>{benefit.title}</span>
                        <span className="benefit-arrow" aria-hidden="true">
                          →
                        </span>
                      </button>
                      {isExpanded && (
                        <p className="benefit-description" id={descriptionId}>
                          {benefit.description}
                        </p>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
            <div className="benefits-image">
              <img
                src={benefitsImage}
                alt="Oil palm trees growing in a Nigerian plantation"
                loading="lazy"
              />
            </div>
          </div>
        </section>

        <section className="partners-section page-section" id="partners">
          <div className="partners-heading">
            <SectionHeading eyebrow="Our partners">
              Local and international partners
            </SectionHeading>
            <p>
              OPGAN works with stakeholders to advance a stronger Nigerian oil
              palm industry.
            </p>
          </div>
          <PartnersCarousel />
        </section>

        <section className="membership-cta" id="register">
          <div>
            <p className="section-eyebrow">Become part of the change</p>
            <h2>Let’s grow Nigeria’s oil palm future together.</h2>
          </div>
          <a
            className="button button-primary"
            href={`${import.meta.env.BASE_URL}membership-registration`}
          >
            New members registration <span aria-hidden="true">→</span>
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Homepage;
