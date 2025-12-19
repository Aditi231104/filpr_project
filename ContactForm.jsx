export default function HeroConsultation() {
  return (
    <section className="hero-section">
      <div className="hero-content">
        {/* LEFT TEXT */}
        <div className="hero-text">
          <h1>
            Consultation, <br /> Design <br /> & Marketing
          </h1>
        </div>

        {/* RIGHT FORM */}
        <div className="consultation-card">
          <h2>Get a Free Consultation</h2>
          <input placeholder="Full Name" />
          <input placeholder="Email Address" />
          <input placeholder="Phone Number" />
          <input placeholder="Area/City"/>
          <button>Get Quick Quote</button>
        </div>
      </div>
    </section>
  );
}
