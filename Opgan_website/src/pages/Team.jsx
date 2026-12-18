import { useEffect } from "react";
import Header from "../Components/Header.jsx";
import Footer, { SocialIcon } from "../Components/Footer.jsx";
import logo from "../assets/logos/opgan_logo.png";
import presidentImage from "../assets/Team/National-President-Joe-Onyiuke-2.png";
import vicePresidentImage from "../assets/Team/Vice-President-Dr-John-DW-Mamman.png";
import secretaryGeneralImage from "../assets/Team/Secretary-General-Mr-George-Ajabor.jpg";
import assistantSecretaryImage from "../assets/Team/Mr-Kamal-Adegoke.png";
import treasurerImage from "../assets/Team/Treasurer-Engr-Femi-Odedina.png";
import financialSecretaryImage from "../assets/Team/Prof-John-U-Udezeh.png";
import publicitySecretaryImage from "../assets/Team/Publicity-Secretary-Hon.-Jobson-Elijah-William.png";
import presidentSignature from "../assets/Team/sign.webp";
import "./Team.css";

const teamMembers = [
  {
    name: "Barr. Joe Onyiuke",
    role: "National President",
    image: presidentImage,
  },
  {
    name: "Dr. John D. Mamman",
    role: "National Vice President",
    image: vicePresidentImage,
  },
  {
    name: "Mr. George Ajabor",
    role: "National General Secretary",
    image: secretaryGeneralImage,
  },
  {
    name: "Mr. Kamal Adegoke",
    role: "National Assistant General Secretary",
    image: assistantSecretaryImage,
  },
  {
    name: "Mr. Olufemi Odedina",
    role: "National Treasurer",
    image: treasurerImage,
  },
  {
    name: "Prof. John U. Udezeh",
    role: "National Financial Secretary",
    image: financialSecretaryImage,
  },
  {
    name: "Hon. Jobson Elijah",
    role: "National Public Relations Officer",
    image: publicitySecretaryImage,
  },
];

function TeamPage() {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Our Team | Oil Palm Growers’ Association of Nigeria";

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <>
      <Header logo={logo} />
      <main className="team-page">
        <section className="team-title-band" aria-labelledby="team-page-title">
          <div className="team-page-shell">
            <p className="team-eyebrow">People working for growers</p>
            <h1 id="team-page-title">Our Team</h1>
            <p className="team-title-description">
              Meet the National Executive Council behind OPGAN.
            </p>
            <nav aria-label="Breadcrumb" className="team-breadcrumb">
              <a href={`${import.meta.env.BASE_URL}`}>Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Our Team</span>
            </nav>
          </div>
        </section>

        <section className="team-council" aria-labelledby="team-council-title">
          <div className="team-page-shell">
            <div className="team-section-heading">
              <p className="team-eyebrow">Our team</p>
              <h2 id="team-council-title">National Executive Council</h2>
              <p>
                A leadership team committed to organizing growers and
                strengthening Nigeria’s oil palm industry.
              </p>
            </div>

            <div className="team-member-grid">
              {teamMembers.map((member, index) => (
                <article className="team-member-card" key={member.name}>
                  <div className="team-member-photo">
                    <img
                      alt={`${member.name}, ${member.role}`}
                      loading={index > 3 ? "lazy" : "eager"}
                      src={member.image}
                    />
                  </div>
                  <div className="team-member-details">
                    <h3>{member.name}</h3>
                    <p>{member.role}</p>
                    <div
                      className="team-member-socials"
                      aria-label={`${member.name} social media`}
                    >
                      {["twitter", "facebook", "linkedin"].map((name) => (
                        <a
                          aria-label={`${member.name} on ${name}`}
                          className="team-member-social-icon"
                          href="#"
                          key={name}
                        >
                          <SocialIcon name={name} />
                        </a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="team-president-message"
          aria-labelledby="team-message-title"
        >
          <div className="team-page-shell team-message-layout">
            <div className="team-message-label">
              <p className="team-eyebrow">Leadership perspective</p>
              <h2 id="team-message-title">National President’s Speech</h2>
            </div>
            <div className="team-message-copy">
              <p>
                It is my desire to organize every smallholder farmer in Nigeria,
                promote proper training and education and graduate them from the
                traditional way of oil palm production of our forefathers to
                modern cultural production and processing methods. Unlike rice,
                maize, and other commodities that you harvest within a year,
                investment in oil palm is an investment for the future not for
                immediate benefit, but for that of the generations yet unborn.
                The oil palm that we are enjoying today is the one that our
                fathers/forefathers planted for us. If you travel around this
                country, you will discover that we are not even taking very good
                care of the plantations because it is capital and
                labor-intensive to run and maintain. There is no better time
                than now for our younger generation to take over, improve and
                move the oil palm ecosystem to the next level.
              </p>
              <p>
                I want to encourage all the Nigerian youths to see agriculture
                as the only way out of the woods for this great nation. Under my
                leadership, OPGAN will continue to provide knowledge to our
                teaming members through research, training, local capacity
                building, fair market share, leadership and impetus for the
                development of highly improved, value-added, globally
                competitive and sustainable oil palm industry for Nigeria. For
                better organization, we have physical presence/offices in all
                the 27 State capitals of the federation which fall into the Oil
                Palm Belt. We will work hard to provide access to market for our
                members and improve their general wellbeing/income.
              </p>
              <div className="team-message-signoff">
                <img
                  src={presidentSignature}
                  alt="Signature of Barr. Joe Onyiuke"
                  loading="lazy"
                />
                <p className="team-message-attribution">
                  Barr. Joe Onyiuke <span>National President, OPGAN</span>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default TeamPage;
