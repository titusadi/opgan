import { useEffect } from "react";
import Header from "../Components/Header.jsx";
import Footer from "../Components/Footer.jsx";
import logo from "../assets/logos/opgan_logo.png";
import aboutLandingImage from "../assets/home/about-us-landing.png";
import "./AboutPage.css";

const commitments = [
  {
    number: "01",
    title: "Grower coordination",
    description:
      "Bring oil palm growers and industry partners together around shared priorities.",
  },
  {
    number: "02",
    title: "Better farm practices",
    description:
      "Promote practical knowledge and management approaches that strengthen growers.",
  },
  {
    number: "03",
    title: "Stronger market links",
    description:
      "Help connect growers with the people, information, and opportunities across the value chain.",
  },
  {
    number: "04",
    title: "Fair trade",
    description:
      "Encourage transparent relationships and fairer outcomes for oil palm value-chain actors.",
  },
];

const principles = [
  {
    title: "Local understanding",
    description:
      "Our work is shaped by the experience and needs of Nigerian oil palm growers.",
  },
  {
    title: "Shared knowledge",
    description:
      "We build collaboration by sharing insight, practical experience, and learning.",
  },
  {
    title: "Responsible growth",
    description:
      "We support useful innovation, sound financial planning, and long-term sector development.",
  },
];

const leaders = [
  { initials: "JO", name: "Barr. Joe Onyiuke", role: "National President" },
  {
    initials: "JM",
    name: "Dr. John D. Mamman",
    role: "National Vice President",
  },
  {
    initials: "GA",
    name: "Mr. George Ajabor",
    role: "National General Secretary",
  },
  {
    initials: "KA",
    name: "Mr. Kamal Adegoke",
    role: "National Assistant General Secretary",
  },
];

function AboutPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "About OPGAN | Oil Palm Growers’ Association of Nigeria";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <Header logo={logo} />
      <main className="about-page">
        <section className="about-page-hero" aria-labelledby="about-page-title">
          <img
            className="about-page-hero-image"
            src={aboutLandingImage}
            alt="Oil palm growers tending a young plantation"
          />
          <div className="about-page-hero-shade" />
          <div className="about-page-hero-content">
            <p className="about-page-eyebrow">Who we are</p>
            <h1 id="about-page-title">
              Growing a stronger oil palm sector together
            </h1>
            <p>
              OPGAN works with growers and partners to build a more connected,
              competitive future for Nigeria’s oil palm industry.
            </p>
            <nav aria-label="Breadcrumb" className="about-breadcrumb">
              <a href={`${import.meta.env.BASE_URL}`}>Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">About us</span>
            </nav>
          </div>
        </section>

        <section
          className="about-overview"
          aria-labelledby="about-overview-title"
        >
          <div className="about-overview-inner">
            <div className="about-overview-label">
              <span className="about-page-eyebrow">About OPGAN</span>
              <span className="about-accent-line" aria-hidden="true" />
              <p>A national voice for Nigeria’s oil palm growers</p>
            </div>
            <div className="about-overview-copy">
              <h2 id="about-overview-title">
                An association focused on growers and the whole value chain
              </h2>
              <p>
                The Oil Palm Growers’ Association of Nigeria is a
                non-governmental organization registered with the Corporate
                Affairs Commission. OPGAN brings growers and stakeholders
                together to address the challenges facing the sector and improve
                its competitiveness.
              </p>
              <p>
                Through stronger coordination, improved management practices,
                better market connections, and fair trade, the association works
                to support oil palm growers and the wider industry.
              </p>
            </div>
          </div>
        </section>

        <section
          className="about-commitments"
          aria-labelledby="about-commitments-title"
        >
          <div className="about-section-inner">
            <div className="about-section-heading">
              <p className="about-page-eyebrow">What we do</p>
              <h2 id="about-commitments-title">
                Practical support for a more competitive industry
              </h2>
              <p>
                OPGAN focuses on connected efforts that help growers participate
                and succeed across the oil palm value chain.
              </p>
            </div>
            <div className="about-commitment-grid">
              {commitments.map((item) => (
                <article className="about-commitment-card" key={item.number}>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="about-principles"
          aria-labelledby="about-principles-title"
        >
          <div className="about-section-inner about-principles-layout">
            <div className="about-section-heading">
              <p className="about-page-eyebrow">How we work</p>
              <h2 id="about-principles-title">
                Global reach, grounded in local understanding
              </h2>
              <p>
                OPGAN draws on local knowledge while building relationships and
                sharing learning with partners across the industry.
              </p>
              <a
                className="about-page-button"
                href={`${import.meta.env.BASE_URL}our-team`}
              >
                Meet our team <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="about-principles-list">
              {principles.map((item, index) => (
                <article className="about-principle" key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="about-leadership"
          aria-labelledby="about-leadership-title"
        >
          <div className="about-section-inner">
            <div className="about-section-heading about-leadership-heading">
              <div>
                <p className="about-page-eyebrow">Our team</p>
                <h2 id="about-leadership-title">National Executive Council</h2>
              </div>
              <p>
                The council guides the association’s work in support of oil palm
                growers throughout Nigeria.
              </p>
            </div>
            <div className="about-leadership-grid">
              {leaders.map((leader) => (
                <article className="about-leader-card" key={leader.name}>
                  <div className="about-leader-initials" aria-hidden="true">
                    {leader.initials}
                  </div>
                  <h3>{leader.name}</h3>
                  <p>{leader.role}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default AboutPage;
