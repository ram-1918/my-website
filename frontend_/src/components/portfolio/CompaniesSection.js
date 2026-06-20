function CompanyLogo({ company }) {
  return (
    <article
      className="flex items-center justify-center min-h-[clamp(3.5rem,10vw,8rem)]"
      key={company.name}
      title={company.name}
    >
      {company.logo ? (
        <div className="relative flex items-center justify-center w-full h-full p-[clamp(0.9rem,2vw,1.4rem)]">
          <img
            className="object-contain w-full max-w-[clamp(3.8rem,12vw,9rem)] max-h-[clamp(2.5rem,6vw,5rem)]"
            src={company.logo}
            alt={company.name}
          />
        </div>
      ) : (
        <span className="company-wordmark">{company.wordmark}</span>
      )}
    </article>
  );
}

function CompaniesSection({ companies }) {
  return (
    <section
      className="scroll-reveal grid w-full shrink-0 grid-cols-4 items-center gap-[clamp(0.4rem,2vw,3rem)] px-[clamp(0.5rem,6vw,7rem)] py-[clamp(1rem,4vh,4rem)]"
      id="companies"
      aria-label="Companies I worked with"
    >
      {companies.map((company) => (
        <CompanyLogo company={company} key={company.name} />
      ))}
    </section>
  );
}

export default CompaniesSection;
