import {
  BriefcaseBusiness,
  Code2,
  Copyright,
  Mail,
} from "lucide-react";
import { SocialLinks } from "./SiteHeader";

function ContactButton({ children, href, icon: Icon, ...linkProps }) {
  return (
    <a className="pill-button contact-button" href={href} {...linkProps}>
      <Icon aria-hidden="true" />
      {children}
    </a>
  );
}

function Footer({ profile }) {
  return (
    <footer className="w-full bg-white template-footer">
      <span className="inline-flex items-center gap-2">
        <Copyright aria-hidden="true" className="w-4 h-4" />
        2026 {profile.fullName}. All rights reserved. v1.3
      </span>
      <SocialLinks
        email={profile.email}
        github={profile.github}
        linkedin={profile.linkedin}
      />
    </footer>
  );
}

function ContactSection({ profile }) {
  return (
    <section
      className="gap-10 pt-10 pb-8 bg-white contact-panel scroll-reveal"
      id="contact"
    >
      <div className="handshake" aria-hidden="true">
        <Mail />
      </div>
      <h2>
        If you would like to
        <br />
        reach out to me, use any
        <br />
        option below.
      </h2>
      <div className="contact-actions">
        <ContactButton href={`mailto:${profile.email}`} icon={Mail}>
          Email Me
        </ContactButton>
        <ContactButton
          href={profile.linkedin}
          icon={BriefcaseBusiness}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </ContactButton>
        <ContactButton
          href={profile.github}
          icon={Code2}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </ContactButton>
      </div>
      <Footer profile={profile} />
    </section>
  );
}

export default ContactSection;
