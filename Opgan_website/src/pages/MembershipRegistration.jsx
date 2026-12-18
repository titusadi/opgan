import { useEffect, useRef, useState } from "react";
import Footer from "../Components/Footer.jsx";
import Header from "../Components/Header.jsx";
import opganLogo from "../assets/logos/opgan_logo.png";
import profileLogo from "../assets/logos/profile-logo.png";
import palmTreeImage from "../assets/press-release-img/palm-tree.png";
import "./MembershipRegistration.css";

const yearCode = () => String(new Date().getFullYear()).slice(-2);
const makeMembershipId = (year, sequence) =>
  `OPGAN/${year}/${String(sequence).padStart(3, "0")}`;

function MembershipRegistrationPage() {
  const formRef = useRef(null);
  const passportPreviewUrl = useRef("");
  const [applicantName, setApplicantName] = useState("");
  const [membershipCategory, setMembershipCategory] = useState("");
  const [passportPhoto, setPassportPhoto] = useState(null);
  const [passportPreview, setPassportPreview] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [registrationMessage, setRegistrationMessage] = useState("");
  const [membershipSequence, setMembershipSequence] = useState(1);
  const [membershipId, setMembershipId] = useState(() =>
    makeMembershipId(yearCode(), 1),
  );
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    return () => {
      if (passportPreviewUrl.current) {
        URL.revokeObjectURL(passportPreviewUrl.current);
      }
    };
  }, []);

  const handlePassportChange = (event) => {
    const file = event.currentTarget.files?.[0];
    setUploadError("");

    if (!file) {
      if (passportPreviewUrl.current) {
        URL.revokeObjectURL(passportPreviewUrl.current);
        passportPreviewUrl.current = "";
      }
      setPassportPhoto(null);
      setPassportPreview("");
      return;
    }

    const acceptedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!acceptedTypes.includes(file.type)) {
      if (passportPreviewUrl.current) {
        URL.revokeObjectURL(passportPreviewUrl.current);
        passportPreviewUrl.current = "";
      }
      setPassportPhoto(null);
      setPassportPreview("");
      event.currentTarget.value = "";
      setUploadError("Choose a JPEG, PNG, or WebP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      if (passportPreviewUrl.current) {
        URL.revokeObjectURL(passportPreviewUrl.current);
        passportPreviewUrl.current = "";
      }
      setPassportPhoto(null);
      setPassportPreview("");
      event.currentTarget.value = "";
      setUploadError("The passport photo must be 5 MB or smaller.");
      return;
    }

    if (passportPreviewUrl.current) {
      URL.revokeObjectURL(passportPreviewUrl.current);
    }
    const objectUrl = URL.createObjectURL(file);
    passportPreviewUrl.current = objectUrl;
    setPassportPreview(objectUrl);
    setPassportPhoto(file);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const currentYear = yearCode();
    const nextMembershipId = makeMembershipId(
      currentYear,
      membershipSequence,
    );

    setApplicantName(String(formData.get("fullName") ?? ""));
    setMembershipCategory(String(formData.get("membershipCategory") ?? ""));
    setMembershipId(nextMembershipId);
    setSubmitted(true);
    setRegistrationMessage(
      "Registration preview created in this browser only. No personal details or photo were uploaded or saved.",
    );
  };

  const handleNewPreview = () => {
    formRef.current?.reset();
    setApplicantName("");
    setMembershipCategory("");
    if (passportPreviewUrl.current) {
      URL.revokeObjectURL(passportPreviewUrl.current);
      passportPreviewUrl.current = "";
    }
    setPassportPhoto(null);
    setPassportPreview("");
    setUploadError("");
    setRegistrationMessage("");
    setSubmitted(false);

    const nextSequence = membershipSequence + 1;
    const currentYear = yearCode();
    setMembershipSequence(nextSequence);
    setMembershipId(makeMembershipId(currentYear, nextSequence));
  };

  return (
    <>
      <Header logo={opganLogo} />
      <main className="membership-page">
        <section
          className="membership-hero"
          style={{ "--membership-hero-image": `url("${palmTreeImage}")` }}
        >
          <div className="membership-shell membership-hero-content">
            <nav className="membership-breadcrumb" aria-label="Breadcrumb">
              <a href={`${import.meta.env.BASE_URL}`}>Home</a>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Membership registration</span>
            </nav>
            <p className="membership-eyebrow">Become an OPGAN member</p>
            <h1>Grow with Nigeria’s oil palm community</h1>
            <p>
              Start your membership application and connect with growers and
              partners across the oil palm value chain.
            </p>
          </div>
        </section>

        <div className="membership-shell membership-layout">
          <section className="membership-form-card" aria-labelledby="membership-title">
            <div className="membership-form-heading">
              <img src={profileLogo} alt="" />
              <div>
                <p className="membership-eyebrow">OPGAN membership</p>
                <h2 id="membership-title">Membership Registration</h2>
                <p>
                  Complete the form below to prepare your membership
                  application.
                </p>
              </div>
            </div>

            <form ref={formRef} onSubmit={handleSubmit}>
              <fieldset className="membership-fieldset">
                <legend>Personal information</legend>
                <div className="membership-form-grid">
                  <label className="membership-field membership-field-wide">
                    <span>Full name <b aria-hidden="true">*</b></span>
                    <input
                      autoComplete="name"
                      name="fullName"
                      onChange={(event) => setApplicantName(event.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </label>
                  <label className="membership-field">
                    <span>Email address <b aria-hidden="true">*</b></span>
                    <input
                      autoComplete="email"
                      name="email"
                      placeholder="you@example.com"
                      required
                      type="email"
                    />
                  </label>
                  <label className="membership-field">
                    <span>Phone number <b aria-hidden="true">*</b></span>
                    <input
                      autoComplete="tel"
                      name="phone"
                      placeholder="+234 800 000 0000"
                      required
                      type="tel"
                    />
                  </label>
                </div>
              </fieldset>

              <fieldset className="membership-fieldset">
                <legend>Membership and business details</legend>
                <div className="membership-form-grid">
                  <label className="membership-field">
                    <span>Membership category <b aria-hidden="true">*</b></span>
                    <select
                      defaultValue=""
                      name="membershipCategory"
                      onChange={(event) =>
                        setMembershipCategory(event.target.value)
                      }
                      required
                    >
                      <option disabled value="">
                        Select a category
                      </option>
                      <option>Oil palm grower / farmer</option>
                      <option>Processor</option>
                      <option>Cooperative</option>
                      <option>Trader / aggregator</option>
                      <option>Other value-chain stakeholder</option>
                    </select>
                  </label>
                  <label className="membership-field">
                    <span>State of operation <b aria-hidden="true">*</b></span>
                    <input
                      autoComplete="address-level1"
                      name="state"
                      placeholder="e.g. Edo"
                      required
                    />
                  </label>
                  <label className="membership-field">
                    <span>Farm, business, or cooperative name</span>
                    <input
                      name="businessName"
                      placeholder="Enter business or farm name"
                    />
                  </label>
                  <label className="membership-field">
                    <span>Local Government Area</span>
                    <input name="lga" placeholder="Enter your LGA" />
                  </label>
                  <label className="membership-field membership-field-wide">
                    <span>Business or farm address</span>
                    <input
                      autoComplete="street-address"
                      name="address"
                      placeholder="Street address, town or community"
                    />
                  </label>
                </div>
              </fieldset>

              <fieldset className="membership-fieldset membership-photo-fieldset">
                <legend>Passport photograph</legend>
                <div className="membership-photo-row">
                  <div className="membership-photo-preview">
                    <img
                      src={passportPreview || profileLogo}
                      alt={
                        passportPreview
                          ? "Selected passport photograph preview"
                          : "Default profile preview"
                      }
                    />
                  </div>
                  <div className="membership-photo-upload">
                    <label className="membership-upload-button">
                      <span>{passportPhoto ? "Change photo" : "Choose photo"}</span>
                      <input
                        accept="image/jpeg,image/png,image/webp"
                        aria-describedby="passport-help passport-error"
                        name="passportPhoto"
                        onChange={handlePassportChange}
                        required
                        type="file"
                      />
                    </label>
                    <p id="passport-help">
                      JPEG, PNG, or WebP · maximum 5 MB. This preview stays in
                      your browser and is not uploaded.
                    </p>
                    {uploadError && (
                      <p className="membership-error" id="passport-error" role="alert">
                        {uploadError}
                      </p>
                    )}
                  </div>
                </div>
              </fieldset>

              <label className="membership-consent">
                <input name="consent" required type="checkbox" />
                <span>
                  I confirm that the information provided is accurate and
                  consent to OPGAN contacting me about this application.
                </span>
              </label>

              {registrationMessage && (
                <p className="membership-submit-message" role="status">
                  {registrationMessage}
                </p>
              )}

              <div className="membership-form-actions">
                {!submitted ? (
                  <button className="membership-submit-button" type="submit">
                    Create registration preview
                    <span aria-hidden="true">→</span>
                  </button>
                ) : (
                  <button
                    className="membership-submit-button"
                    onClick={handleNewPreview}
                    type="button"
                  >
                    Start another preview
                    <span aria-hidden="true">↻</span>
                  </button>
                )}
                <p>
                  Front-end preview only. Your application is not sent to
                  OPGAN.
                </p>
              </div>
            </form>
          </section>

          <aside className="membership-sidebar">
            <section className="membership-id-panel" aria-label="Membership ID preview">
              <p className="membership-eyebrow">Automatic membership ID</p>
              <strong>{membershipId}</strong>
              <span>
                Format updates with the calendar year. Official unique IDs
                require server-side registration.
              </span>
            </section>

            <section className="membership-card-preview" aria-label="Digital membership card preview">
              <div className="membership-card-top">
                <img src={opganLogo} alt="OPGAN" />
                <span>{submitted ? "PREVIEW" : "SAMPLE CARD"}</span>
              </div>
              <div className="membership-card-member">
                <img
                  src={passportPreview || profileLogo}
                  alt=""
                />
                <div>
                  <span>MEMBER</span>
                  <strong>{applicantName || "Your name here"}</strong>
                  <small>
                    {membershipCategory || "Membership category"}
                  </small>
                </div>
              </div>
              <div className="membership-card-bottom">
                <div>
                  <span>MEMBERSHIP ID</span>
                  <strong>{membershipId}</strong>
                </div>
                <div className="membership-qr-placeholder" aria-label="QR code pending approval">
                  <span>QR</span>
                  <small>Pending</small>
                </div>
              </div>
              <p className="membership-card-note">
                Digital card and QR code become available after approval.
              </p>
            </section>

            <section className="membership-steps">
              <div className="membership-sidebar-heading">
                <p className="membership-eyebrow">What happens next</p>
                <h2>Registration journey</h2>
              </div>
              <ol>
                <li className="is-current">
                  <span>1</span>
                  <div>
                    <strong>Application details</strong>
                    <small>Complete your profile and submit for review.</small>
                  </div>
                </li>
                <li>
                  <span>2</span>
                  <div>
                    <strong>Payment</strong>
                    <small>Payment options will appear when integrated.</small>
                  </div>
                </li>
                <li>
                  <span>3</span>
                  <div>
                    <strong>Verification</strong>
                    <small>Track your registration status after submission.</small>
                  </div>
                </li>
                <li>
                  <span>4</span>
                  <div>
                    <strong>Digital membership card</strong>
                    <small>Approved members receive a card and QR code.</small>
                  </div>
                </li>
              </ol>
            </section>

            <section className="membership-payment-note">
              <span className="membership-payment-icon" aria-hidden="true">
                ₦
              </span>
              <div>
                <h2>Secure payment integration</h2>
                <p>
                  Payment is not enabled in this front-end preview. A verified
                  payment provider and server connection are needed before
                  accepting fees.
                </p>
              </div>
            </section>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default MembershipRegistrationPage;
