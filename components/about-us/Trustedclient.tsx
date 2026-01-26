"use client";

const clients = [
  "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
  "https://upload.wikimedia.org/wikipedia/commons/4/4e/Stripe_Logo%2C_revised_2016.svg",
  "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_B%C3%A9lo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/7/7c/AMD_Logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
  "https://upload.wikimedia.org/wikipedia/commons/c/ca/Walmart_logo.svg",
];

const TrustedClients = () => {
  return (
    <section className="kodeti-client-section py-20">
      <div className="max-w-7xl mx-auto px-4 text-center">
       
          <div className="package-heading text-center mb-16">
          <h2 className="package-title-heading">          Our Trusted Client
</h2>
          <p className="package-desc-heading">
   Trusted by innovative brands and global companies to deliver
          high-quality digital solutions.          </p>
          <span className="package-heading-line"></span>
        </div>

        <div className="kodeti-client-grid mt-16">
          {clients.map((logo, index) => (
            <div key={index} className="kodeti-client-card">
              <img src={logo} alt="client logo" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustedClients;
