import { useEffect } from "react";
import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import logo from "../assets/logos/opgan_logo.png";
import frameworkImage from "../assets/press-release-img/national-palm-oil-framework-860x645.jpg.webp";
import palmTreeImage from "../assets/press-release-img/palm-tree.png";
import growerImage from "../assets/press-release-img/palm-man.png";
import pressReleaseHeroImage from "../assets/press-release-img/presslease-landing.png";
import "./Press-release.css";

const releases = [
  {
    category: "Press release",
    date: "July 22, 2025",
    dateTime: "2025-07-22",
    title:
      "Inauguration of the Interagency Committee on the National Palm Oil Traceability System (NaPOTS)",
    summary:
      "OPGAN joined national partners at the inauguration of the interagency committee advancing a traceability framework for Nigeria’s palm oil sector.",
    image: frameworkImage,
    imageAlt: "Participants at the inauguration of the national palm oil framework",
    href: `${import.meta.env.BASE_URL}2025/07/22/inauguration-of-the-interagency-committee-on-the-national-palm-oil-traceability-system-napots`,
  },
  {
    category: "News",
    date: "February 21, 2022",
    dateTime: "2022-02-21",
    title: "Low Incentives Impede Palm Oil Growth",
    summary:
      "A look at how investment conditions and incentives affect Nigeria’s palm oil potential, and why stronger support matters to the sector.",
    image: growerImage,
    imageAlt: "Oil palm grower carrying a harvested fresh fruit bunch",
    href: `${import.meta.env.BASE_URL}2022/02/21/low-incentives-impede-palm-oil-growth`,
  },
];

function PressReleasePage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Press Releases | Oil Palm Growers’ Association of Nigeria";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <Header logo={logo} />
      <main className="press-release-page">
        <section
          className="press-release-hero"
          style={{ "--press-release-hero-image": `url("${pressReleaseHeroImage}")` }}
          aria-labelledby="press-release-title"
        >
          <div className="press-release-hero-shade" />
          <div className="press-release-shell press-release-hero-content">
            <p className="press-release-eyebrow">Newsroom</p>
            <h1 id="press-release-title">Press releases &amp; updates</h1>
            <p>
              News, announcements, and perspectives from OPGAN and Nigeria’s
              oil palm community.
            </p>
            <nav className="press-release-breadcrumb" aria-label="Breadcrumb">
              <a href={`${import.meta.env.BASE_URL}`}>Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Press Releases</span>
            </nav>
          </div>
        </section>

        <section className="press-release-list" aria-labelledby="latest-updates">
          <div className="press-release-shell">
            <div className="press-release-section-heading">
              <div>
                <p className="press-release-eyebrow">From the newsroom</p>
                <h2 id="latest-updates">Latest updates</h2>
              </div>
              <p>
                Explore OPGAN announcements and stories shaping the palm oil
                industry.
              </p>
            </div>

            <div className="press-release-grid">
              {releases.map((release) => (
                <article className="press-release-card" key={release.title}>
                  <a
                    className="press-release-card-image"
                    href={release.href}
                    {...(release.openInNewTab
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    aria-label={`Read ${release.title} on OPGAN`}
                  >
                    <img src={release.image} alt={release.imageAlt} />
                    <span className="press-release-category">
                      {release.category}
                    </span>
                  </a>
                  <div className="press-release-card-content">
                    <p className="press-release-date">
                      <time dateTime={release.dateTime}>{release.date}</time>
                      <span aria-hidden="true">·</span>
                      <span>OPGAN</span>
                    </p>
                    <h3>
                      <a
                        href={release.href}
                        {...(release.openInNewTab
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                      >
                        {release.title}
                      </a>
                    </h3>
                    <p className="press-release-summary">{release.summary}</p>
                    <a
                      className="press-release-read-more"
                      href={release.href}
                      {...(release.openInNewTab
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                    >
                      Read full update <span aria-hidden="true">→</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="press-release-growers">
          <div className="press-release-shell press-release-growers-content">
            <img
              className="press-release-growers-image"
              src={palmTreeImage}
              alt="Mature oil palm tree in a plantation"
              loading="lazy"
            />
            <div>
              <p className="press-release-eyebrow">A stronger sector together</p>
              <h2>Grower voices. Industry progress.</h2>
              <p>
                OPGAN works with growers and partners to share knowledge,
                strengthen connections, and support the future of Nigeria’s oil
                palm industry.
              </p>
            </div>
            <a
              href={`${import.meta.env.BASE_URL}about-us`}
              className="press-release-growers-link"
            >
              Learn about OPGAN <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default PressReleasePage;