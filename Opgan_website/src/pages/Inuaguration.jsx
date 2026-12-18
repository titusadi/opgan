import { useEffect } from "react";
import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import businessDayLogo from "../assets/logos/businessday-logo.png";
import dailyPostLogo from "../assets/logos/daily-post.jpg";
import ministryLogo from "../assets/logos/Federal-Ministry-of-Agriculture-and-Food-Security.jpg";
import opganLogo from "../assets/logos/opgan_logo.png";
import thisDayLogo from "../assets/logos/this-day.png";
import keynoteAddress from "../assets/press-release-img/Traceability-Keynote-Address-FMAFS.pdf";
import eventGroupPhoto from "../assets/press-release-img/national-palm-oil-framework-860x645.jpg.webp";
import eventPhotoOne from "../assets/press-release-img/office1.jpeg";
import eventPhotoTwo from "../assets/press-release-img/office-2.jpeg";
import "./Inuaguration.css";

const articleTitle =
  "Inauguration of the Interagency Committee on the National Palm Oil Traceability System (NaPOTS)";
const articleDescription =
  "OPGAN joined the inauguration of Nigeria’s National Palm Oil Traceability Framework in Abuja. Discover what NaPOTS means for growers, markets, and the oil palm value chain.";

const sections = [
  { id: "milestone", label: "A Game-Changer for Oil Palm Growers" },
  { id: "benefits", label: "Key Benefits for OPGAN Members" },
  { id: "opgan-role", label: "OPGAN’s Strategic Position" },
  { id: "sustainable-growth", label: "Supporting Sustainable Growth" },
  {
    id: "international-partnerships",
    label: "International Partnership Impact",
  },
  { id: "commitments", label: "OPGAN’s Commitment Moving Forward" },
  { id: "economic-impact", label: "Economic Impact Expectations" },
  { id: "implementation", label: "About the Framework Implementation" },
  { id: "media-coverage", label: "Media Coverage" },
];

const mediaCoverage = [
  {
    name: "BusinessDay",
    logo: businessDayLogo,
    title: "Oil palm growers to replant 1.5m hectares on rising appetite",
    date: "April 16, 2025",
    href: "https://businessday.ng/news/article/oil-palm-growers-to-replant-1-5m-hectares-on-rising-appetite/",
  },
  {
    name: "THISDAY",
    logo: thisDayLogo,
    title:
      "NACCIMA Appoints Oil Palm Growers Head as Vice Chair of Agribusiness Group",
    date: "July 23, 2024",
    href: "https://www.thisdaylive.com/2024/08/12/naccima-appoints-oil-palm-growers-head-as-vice-chair-of-agribusiness-group/",
  },
  {
    name: "Daily Post",
    logo: dailyPostLogo,
    title:
      "Introduce effective oil palm growing mechanisms to improve yields – OPGAN to Cross River govt",
    date: "September 27, 2023",
    href: "https://dailypost.ng/2023/09/27/introduce-effective-oil-palm-growing-mechanisms-to-improve-yields-opgan-to-cross-river-govt/",
  },
  {
    name: "Federal Ministry of Agriculture and Food Security",
    logo: ministryLogo,
    title: "Brandmuseng’s Agricultural Updates: Empowering Nigeria’s Farmers",
    date: "December 3, 2021",
    href: "https://agriculture.gov.ng/author/brandmuseng/page/2/",
  },
];

function InuagurationPage() {
  useEffect(() => {
    const previousTitle = document.title;
    const descriptionTag = document.querySelector('meta[name="description"]');
    const previousDescription = descriptionTag?.getAttribute("content") ?? null;
    const metaDescription = descriptionTag ?? document.createElement("meta");

    document.title = `${articleTitle} | OPGAN`;
    metaDescription.setAttribute("name", "description");
    metaDescription.setAttribute("content", articleDescription);

    if (!descriptionTag) {
      document.head.append(metaDescription);
    }

    return () => {
      document.title = previousTitle;
      if (previousDescription === null) {
        metaDescription.remove();
      } else {
        metaDescription.setAttribute("content", previousDescription);
      }
    };
  }, []);

  return (
    <>
      <Header logo={opganLogo} />
      <main className="inauguration-page">
        <header className="inauguration-hero">
          <img
            className="inauguration-hero-image"
            src={eventGroupPhoto}
            alt="Delegates at the inauguration of Nigeria’s National Palm Oil Traceability Framework"
          />
          <div className="inauguration-hero-shade" />
          <div className="inauguration-shell inauguration-hero-content">
            <nav className="inauguration-breadcrumb" aria-label="Breadcrumb">
              <a href={`${import.meta.env.BASE_URL}`}>Home</a>
              <span aria-hidden="true">/</span>
              <a href={`${import.meta.env.BASE_URL}press-releases`}>
                Newsroom
              </a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">NaPOTS inauguration</span>
            </nav>
            <p className="inauguration-kicker">
              Press release · Oil palm industry
            </p>
            <h1>{articleTitle}</h1>
            <p className="inauguration-deck">
              A landmark step towards a more transparent, competitive, and
              sustainable future for Nigeria’s palm oil sector.
            </p>
            <div className="inauguration-byline">
              <time dateTime="2025-07-22">July 22, 2025</time>
              <span aria-hidden="true">·</span>
              <span>Abuja, Nigeria</span>
              <span aria-hidden="true">·</span>
              <span>OPGAN newsroom</span>
            </div>
          </div>
        </header>

        <div className="inauguration-shell inauguration-layout">
          <aside className="inauguration-sidebar">
            <nav aria-label="Article sections">
              <p>In this story</p>
              {sections.map((section) => (
                <a href={`#${section.id}`} key={section.id}>
                  {section.label}
                </a>
              ))}
            </nav>
            <a
              className="inauguration-back-link"
              href={`${import.meta.env.BASE_URL}press-releases`}
            >
              <span aria-hidden="true">←</span> All newsroom updates
            </a>
          </aside>

          <article className="inauguration-article">
            <p className="inauguration-article-label">For immediate release</p>
            <div className="inauguration-release-meta">
              <span>
                <strong>Date:</strong> July 22, 2025
              </span>
              <span>
                <strong>Location:</strong> Abuja, Nigeria
              </span>
            </div>
            <p className="inauguration-lead">
              The Oil Palm Growers Association of Nigeria (OPGAN) was proudly
              represented at the landmark inauguration of the National Palm Oil
              Traceability Framework and Interagency Committee, held yesterday
              in Abuja. This historic event, presided over by the Honorable
              Minister of Agriculture and Food Security, who was ably
              represented by the Permanent Secretary, Federal Ministry of
              Agriculture and Food Security, Dr Marcus Olaniyi Ogunbiyi, marks a
              transformative milestone for Nigeria’s oil palm industry.
            </p>

            <section id="milestone">
              <h2>A Game-Changer for Oil Palm Growers</h2>
              <p>
                OPGAN’s participation in this initiative represents a
                significant victory for all Nigerian oil palm farmers and the
                entire oil palm value chain. The Traceability Framework directly
                addresses long-standing challenges faced by oil palm growers and
                processors, promising enhanced market access, better pricing,
                and international recognition for Nigerian palm oil.
              </p>
              <div
                className="inauguration-partners"
                aria-label="Event partners"
              >
                <div>
                  <img
                    src={opganLogo}
                    alt="Oil Palm Growers Association of Nigeria"
                    loading="lazy"
                  />
                  <span>Grower representation</span>
                </div>
                <span
                  className="inauguration-partners-divider"
                  aria-hidden="true"
                />
                <div>
                  <img
                    src={ministryLogo}
                    alt="Federal Ministry of Agriculture and Food Security"
                    loading="lazy"
                  />
                  <span>Federal Ministry of Agriculture and Food Security</span>
                </div>
              </div>
              <div className="inauguration-gallery-grid">
                <figure>
                  <img
                    src={eventPhotoOne}
                    alt="A representative addresses attendees at the inauguration"
                    loading="lazy"
                  />
                  <figcaption>
                    Stakeholders gathered to mark the launch.
                  </figcaption>
                </figure>
                <figure>
                  <img
                    src={eventPhotoTwo}
                    alt="Delegates and officials attend the NaPOTS inauguration"
                    loading="lazy"
                  />
                  <figcaption>
                    Public and private partners at the event in Abuja.
                  </figcaption>
                </figure>
              </div>
            </section>

            <section id="benefits">
              <h2>Key Benefits for OPGAN Members</h2>
              <p>
                The inauguration ceremony highlighted several critical
                advantages that will directly benefit OPGAN members:
              </p>
              <div className="inauguration-benefits">
                <article>
                  <span className="inauguration-benefit-number">01</span>
                  <h3>Premium Market Access</h3>
                  <p>
                    The framework opens doors to high-value export markets in
                    Europe and North America, where buyers demand verifiable
                    evidence of sustainable and ethical production practices.
                  </p>
                </article>
                <article>
                  <span className="inauguration-benefit-number">02</span>
                  <h3>Enhanced Pricing Opportunities</h3>
                  <p>
                    With proper traceability documentation, OPGAN members can
                    access premium pricing and fair trade opportunities
                    previously unavailable to Nigerian producers.
                  </p>
                </article>
                <article>
                  <span className="inauguration-benefit-number">03</span>
                  <h3>Financial Services Access</h3>
                  <p>
                    The system will facilitate better access to credit and
                    financial services for smallholder farmers, who represent
                    over 80% of Nigeria’s palm oil production.
                  </p>
                </article>
                <article>
                  <span className="inauguration-benefit-number">04</span>
                  <h3>Quality Assurance</h3>
                  <p>
                    Traceability helps eliminate adulteration and ensures
                    compliance with national and international quality
                    standards, strengthening the reputation of Nigerian palm
                    oil.
                  </p>
                </article>
              </div>
            </section>

            <section id="opgan-role">
              <h2>OPGAN’s Strategic Position</h2>
              <p>
                As the leading representative body for oil palm growers in
                Nigeria, OPGAN recognizes the transformative potential of this
                framework:
              </p>
              <div className="inauguration-benefits">
                <article>
                  <h3>Industry Leadership</h3>
                  <p>
                    OPGAN will play a crucial role in educating members about
                    traceability requirements and benefits, ensuring smooth
                    implementation across all levels of production.
                  </p>
                </article>
                <article>
                  <h3>Smallholder Empowerment</h3>
                  <p>
                    With our extensive network of smallholder farmers, OPGAN is
                    uniquely positioned to bridge the gap between policy and
                    grassroots implementation.
                  </p>
                </article>
                <article>
                  <h3>Market Integration</h3>
                  <p>
                    The Association will work to integrate members into the
                    formal supply chain, connecting them with processors,
                    exporters, and international buyers seeking traceable palm
                    oil.
                  </p>
                </article>
              </div>
            </section>

            <section id="sustainable-growth">
              <h2>Supporting Sustainable Growth</h2>
              <p>
                The framework aligns perfectly with OPGAN’s commitment to
                sustainable oil palm production. By promoting responsible
                farming practices and environmental stewardship, Nigerian
                growers can compete effectively in increasingly
                environmentally-conscious global markets.
              </p>
            </section>

            <section id="international-partnerships">
              <h2>International Partnership Impact</h2>
              <p>
                OPGAN commends the collaboration between Nigeria and
                international partners, including the Kingdom of the Netherlands
                and the Government of the United Kingdom, facilitated through
                Solidaridad. This partnership demonstrates global confidence in
                Nigeria’s potential to become a leader in sustainable palm oil
                production.
              </p>
            </section>

            <section id="commitments">
              <h2>OPGAN’s Commitment Moving Forward</h2>
              <p>The Association pledges to:</p>
              <ul className="inauguration-action-list">
                <li>
                  <strong>Educate Members:</strong> Conduct comprehensive
                  training programs on traceability requirements and
                  implementation
                </li>
                <li>
                  <strong>Facilitate Compliance:</strong> Assist members in
                  meeting documentation and certification standards
                </li>
                <li>
                  <strong>Market Linkage:</strong> Connect compliant growers
                  with premium buyers and export opportunities
                </li>
                <li>
                  <strong>Continuous Support:</strong> Provide ongoing technical
                  assistance and advocacy for favorable policy implementation
                </li>
              </ul>
              <h3>Statement from OPGAN Leadership</h3>
              <blockquote>
                “Today marks a new era for Nigerian oil palm growers,” said
                OPGAN President Barr. Joe Onyiuke. “The National Palm Oil
                Traceability Framework is not just a policy initiative it’s our
                pathway to global competitiveness and sustainable prosperity.
                OPGAN is committed to ensuring every member benefits from this
                transformative opportunity.”
              </blockquote>
            </section>

            <section id="economic-impact">
              <h2>Economic Impact Expectations</h2>
              <p>The framework is expected to:</p>
              <ul className="inauguration-action-list">
                <li>Increase export revenue from Nigeria’s palm oil sector</li>
                <li>Attract foreign investment to the industry</li>
                <li>Create formal employment opportunities in rural areas</li>
                <li>
                  Reduce post-harvest losses through improved supply chain
                  management
                </li>
                <li>
                  Position Nigeria as a preferred supplier of sustainable palm
                  oil globally
                </li>
              </ul>
            </section>

            <section id="implementation">
              <h2>About the Framework Implementation</h2>
              <p>
                The newly inaugurated Interagency Committee will oversee the
                implementation of Nigeria’s Palm Oil Traceability Roadmap,
                fostering coordination between government agencies, private
                sector actors, farmers’ cooperatives, processors, and market
                associations. OPGAN looks forward to active participation in
                this collaborative effort.
              </p>
            </section>

            <div className="inauguration-download">
              <div>
                <span className="inauguration-download-icon" aria-hidden="true">
                  ↓
                </span>
                <div>
                  <p>Further reading</p>
                  <h2>Read the Minister’s keynote address</h2>
                  <span>
                    Federal Ministry of Agriculture and Food Security · PDF
                  </span>
                </div>
              </div>
              <a href={keynoteAddress} download>
                Download PDF <span aria-hidden="true">↗</span>
              </a>
            </div>

            <section className="inauguration-contact">
              <h2>For more information, please contact:</h2>
              <p>
                <em>Barr. Joe Onyiuke</em>
                <br />
                National President,
                <br />
                Oil Palm Growers Association of Nigeria (OPGAN)
              </p>
              <h3>For media inquiries, contact:</h3>
              <a href="mailto:info@opgan.org.ng">Email: info@opgan.org.ng</a>
              <a href="tel:+2348100001623">Phone: +234 810 000 1623</a>
              <a
                href="https://www.opgan.org.ng"
                target="_blank"
                rel="noreferrer"
              >
                Website: https://opgan.org.ng
              </a>
            </section>

            <section className="inauguration-about">
              <h2>About OPGAN:</h2>
              <p>
                The Oil Palm Growers Association of Nigeria is the apex body
                representing oil palm farmers, processors, and stakeholders
                across Nigeria. Established to promote sustainable oil palm
                production, OPGAN advocates for policies that enhance the
                competitiveness and profitability of Nigeria’s oil palm industry
                while supporting smallholder farmers and environmental
                sustainability.
              </p>
            </section>

            <section
              className="inauguration-coverage"
              id="media-coverage"
              aria-labelledby="inauguration-coverage-title"
            >
              <h2 id="inauguration-coverage-title">Media Coverage</h2>
              <p>See what media outlets are saying about OPGAN</p>
              <div className="inauguration-coverage-grid">
                {mediaCoverage.map((item) => (
                  <article
                    className="inauguration-coverage-card"
                    key={item.name}
                  >
                    <a
                      className="inauguration-coverage-link"
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span className="inauguration-coverage-logo">
                        <img src={item.logo} alt={item.name} loading="lazy" />
                      </span>
                      <span className="inauguration-coverage-date">
                        {item.date}
                      </span>
                      <span className="inauguration-coverage-title">
                        {item.title}
                      </span>
                      <span className="inauguration-coverage-read">
                        Read coverage <span aria-hidden="true">↗</span>
                      </span>
                    </a>
                  </article>
                ))}
              </div>
            </section>

            <p className="inauguration-author">
              Oil Palm Growers Association of Nigeria (OPGAN)
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default InuagurationPage;
