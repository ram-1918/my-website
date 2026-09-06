import { createContext } from "react";
import { Outlet } from "react-router-dom";
import AboutSection from "./components/portfolio/AboutSection";
import CompaniesSection from "./components/portfolio/CompaniesSection";
import ContactSection from "./components/portfolio/ContactSection";
import HeroSection from "./components/portfolio/HeroSection";
import {
  companyLogos,
  profile,
  services,
} from "./components/portfolio/portfolioData";
import "./App.css";
import profilePhoto from "./icons/ram-profile.png";
import resume from "./static/Ram_Chandra_Bhavirisetty.pdf";

export const modeContext = createContext({
  dark: false,
  setDark: () => {},
  isScrollDown: false,
  setIsScrollDown: () => {},
});

function Home() {
  const copyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.email);
    }
  };

  return (
    <>
      <Outlet />
      <main className="template-page">
        <section className="bg-[#F5F7F8]">
          <section className="flex min-h-[100svh] flex-col justify-between w-full bg-white rounded-b-[clamp(2.25rem,7vw,6.25rem)] px-[clamp(0.5rem,2vw,1rem)]">
            <HeroSection
              onCopyEmail={copyEmail}
              profile={profile}
              profilePhoto={profilePhoto}
              resume={resume}
            />
            <CompaniesSection companies={companyLogos} />
          </section>

          <AboutSection services={services} />
          <ContactSection profile={profile} />
        </section>
      </main>
    </>
  );
}

export default Home;
