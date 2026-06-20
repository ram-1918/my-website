import { Copy, Download } from "lucide-react";

function SocialLinks({ email, github, linkedin }) {
  return (
    <nav className="social-links" aria-label="Social links">
      <a href={linkedin} target="_blank" rel="noreferrer">
        LinkedIn
      </a>
      <span>/</span>
      <a href={github} target="_blank" rel="noreferrer">
        GitHub
      </a>
      <span>/</span>
      <a href={`mailto:${email}`}>Email</a>
    </nav>
  );
}

function SiteHeader({ email, github, linkedin, onCopyEmail, resume }) {
  return (
    <header
      className="site-nav flex items-center justify-between w-full gap-4 px-[clamp(0.75rem,5vw,3rem)] pt-[clamp(0.9rem,3.2vw,2.5rem)]"
      aria-label="Portfolio navigation"
    >
      <div className="nav-left">
        <a href={`mailto:${email}`} className="email-link">
          {email}
        </a>
        <button className="pill-button light" type="button" onClick={onCopyEmail}>
          <Copy aria-hidden="true" />
          Copy
        </button>
        <a className="pill-button light" href={resume} download>
          <Download aria-hidden="true" />
          Resume
        </a>
      </div>

      <SocialLinks email={email} github={github} linkedin={linkedin} />
    </header>
  );
}

export { SocialLinks };
export default SiteHeader;
