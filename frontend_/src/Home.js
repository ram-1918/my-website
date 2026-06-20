import { Outlet } from "react-router-dom";
import { createContext } from "react";
import {
  FaArrowRight,
  FaBrain,
  FaDatabase,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaNetworkWired,
  FaRegCopy,
} from "react-icons/fa";
import { FiDownload, FiMail } from "react-icons/fi";
import { SiCisco } from "react-icons/si";
import "./App.css";
import credLogo from "./icons/cred.png";
import goldmanLogo from "./icons/gs.png";
import ciscoLogo from "./icons/cisco.jpeg";
import profilePhoto from "./icons/ram-profile.png";
import resume from "./static/Ram_Chandra_Bhavirisetty.pdf";
import vanguardLogo from "./icons/vanguard.png";

const email = "ramchandra.bhavirisetty7@gmail.com";
const linkedin = "https://www.linkedin.com/in/ramc1918/";
const github = "https://github.com/ram-1918/";

const companyLogos = [
  {
    name: "Cisco",
    logo: ciscoLogo,
  },
  {
    name: "Goldman Sachs",
    logo: goldmanLogo,
  },
  {
    name: "Vanguard",
    logo: vanguardLogo,
  },
  {
    name: "CRED",
    logo: credLogo,
  },
];

export const modeContext = createContext({
  dark: false,
  setDark: () => {},
  isScrollDown: false,
  setIsScrollDown: () => {},
});

const services = [
  {
    icon: <FaBrain />,
    title: "Agentic AI",
    text: "Building LLM pipelines that actually do things — multi-step reasoning, tool calling, memory retrieval, and self-correcting workflows that keep running even when things go sideways.",
  },
  {
    icon: <FaNetworkWired />,
    title: "Backend Engineering",
    text: "Writing event-driven microservices and autonomous orchestrators in Python — systems that plan, decide, and execute on their own without someone babysitting every step.",
  },
  {
    icon: <FaDatabase />,
    title: "Data & Cloud",
    text: "Working across PostgreSQL, MongoDB, Qdrant, and AWS — storing memories, embeddings, and context so the system always knows what happened, what to retrieve, and what to do next.",
  },
];

function Home() {
  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(email);
    }
  };

  return (
    <>
      <Outlet />
      <main className="template-page">
        <section className="bg-[#F5F7F8]">
          <section className="flex flex-col justify-start w-full gap-20 bg-white border border-red-0 rounded-b-[100px] px-2">
            <section
              className="w-full gap-40 hero-panel rounded-b-[100px] bg-gradient-to-t from-[#F5F7F8] to-[#F5F7F8]"
              id="home"
            >
              <header
                className="flex items-center justify-between w-full px-10 pt-10"
                aria-label="Portfolio navigation"
              >
                <div className="nav-left">
                  <a href={`mailto:${email}`} className="email-link">
                    {email}
                  </a>
                  <button
                    className="pill-button light"
                    type="button"
                    onClick={copyEmail}
                  >
                    <FaRegCopy aria-hidden="true" />
                    Copy
                  </button>
                  <a className="pill-button light" href={resume} download>
                    <FiDownload aria-hidden="true" />
                    Resume
                  </a>
                </div>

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
              </header>
              <div className="flex flex-col items-center justify-center py-40">
                <div className="profile-mark">
                  <img src={profilePhoto} alt="Ram Chandra Bhavirisetty" />
                  <span>Ram Chandra</span>
                </div>

                <h1 className="text-[2rem] text-transparent bg-gradient-to-r from-black to-black/50 bg-clip-text">
                  Building production-grade AI systems and infrastructure
                </h1>
              </div>
            </section>
            <section
              className="flex items-center justify-around w-full pt-0 -space-x-[50rem] py-20"
              id="companies"
              aria-label="Companies I worked with"
            >
              {companyLogos.map((company) => (
                <article
                  className="flex items-center justify-center bg-red-0 w-28 h-28"
                  key={company.name}
                  title={company.name}
                >
                  {/* shadow-[inset_10px_20px_20px_rgba(0,0,0,0.1),_10px_10px_20px_rgba(0,0,0,0.15),_inset_-10px_-10px_15px_rgba(255,255,255,0.6)] animate-[liquid_6s_ease-in-out_infinite] rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] */}
                  {/* rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] animate-[liquid_6s_ease-in-out_infinite] */}
                  {company.icon ||
                    (company.logo ? (
                      <div className="relative rounded-full ">
                        <img
                          className="object-cover w-full h-full"
                          src={company.logo}
                          alt={company.name}
                        />
                      </div>
                    ) : (
                      <span className="company-wordmark">
                        {company.wordmark}
                      </span>
                    ))}
                </article>
              ))}
            </section>
          </section>

          <section className="about-section" id="about">
            <div className="space-y-5 section-heading">
              <p>About me</p>
              <h2 className="text-[2rem] text-transparent bg-gradient-to-r from-black to-black/50 bg-clip-text">
                Engineering Autonomous Systems That Think, Act, and Scale.
              </h2>
            </div>

            <div className="about-grid">
              {/* <div className="about-copy">
                <p>
                  I build AI systems that actually do things on their own -
                  setting up pipelines that run without hand-holding, wiring up
                  agents that talk to each other, shipping LLMs that use real
                  tools in real-time, and making sure the whole thing stays up
                  when it matters most.
                </p>
              </div> */}

              <div className="px-2 grid grid-cols-[repeat(auto-fit,minmax(min(280px,100%),1fr))] gap-[clamp(64px,5vw,48px)] max-width-[1160px] mx-auto pt-[clamp(24px,3vw,34px)] border-t border-black/10">
                {services.map((service) => (
                  <article className="service-card" key={service.title}>
                    <div className="service-icon">{service.icon}</div>
                    <h3>{service.title}</h3>
                    <p>{service.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white contact-panel" id="contact">
            <div className="handshake" aria-hidden="true">
              <FaEnvelope />
            </div>
            <h2>
              If you would like to
              <br />
              reach out to me, use any
              <br />
              option below.
            </h2>
            <div className="contact-actions">
              <a
                className="pill-button contact-button"
                href={`mailto:${email}`}
              >
                <FiMail aria-hidden="true" />
                Email Me
              </a>
              <a
                className="pill-button contact-button"
                href={linkedin}
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedinIn aria-hidden="true" />
                LinkedIn
              </a>
              <a
                className="pill-button contact-button"
                href={github}
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub aria-hidden="true" />
                GitHub
              </a>
            </div>
          </section>

          <footer className="bg-white template-footer">
            <span>(c) 2026 Ram Chandra Bhavirisetty. All rights reserved.</span>
            <nav className="social-links" aria-label="Footer social links">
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
          </footer>
        </section>
      </main>
    </>
  );
}

export default Home;
