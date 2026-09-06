function ServiceCard({ service }) {
  const { Icon, text, title } = service;

  return (
    <article className="service-card">
      <div className="service-icon">
        <Icon />
      </div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function AboutSection({ services }) {
  return (
    <section className="about-section scroll-reveal" id="about">
      <div className="gap-10 px-4 section-heading">
        <p className="about-kicker">About me</p>
        <h2 className="text-[clamp(2rem,5vw,4rem)] text-transparent bg-gradient-to-r from-black to-black/50 bg-clip-text">
          Engineering Autonomous Systems That Think, Act, and Scale.
        </h2>
      </div>

      <div className="about-grid">
        <div className="px-2 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-[clamp(1.25rem,4vw,3rem)] max-w-[1160px] mx-auto pt-[clamp(24px,3vw,34px)] border-t border-black/40">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
