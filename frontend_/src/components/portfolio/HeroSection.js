import ProfileMark from "./ProfileMark";
import SiteHeader from "./SiteHeader";

function HeroSection({ onCopyEmail, profile, profilePhoto, resume }) {
  return (
    <section
      className="flex flex-1 min-h-0 w-full hero-panel rounded-b-[clamp(2.25rem,7vw,6.25rem)] bg-gradient-to-t from-[#F5F7F8] to-[#F5F7F8]"
      id="home"
    >
      <SiteHeader
        email={profile.email}
        github={profile.github}
        linkedin={profile.linkedin}
        onCopyEmail={onCopyEmail}
        resume={resume}
      />

      <div className="scroll-reveal flex flex-1 flex-col items-center justify-center px-4 py-[clamp(2rem,7vh,5rem)]">
        <ProfileMark
          fullName={profile.fullName}
          name={profile.name}
          photo={profilePhoto}
        />

        <h1 className="max-w-[min(94vw,980px)] text-[clamp(2rem,6.2vw,5.2rem)] leading-[0.98] font-extrabold text-transparent bg-gradient-to-r from-black to-black/50 bg-clip-text">
          Building production-grade AI systems and infrastructure
        </h1>
        <div className="mt-[clamp(1rem,3vh,1.5rem)] flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[clamp(0.95rem,2vw,1.5rem)] font-light">
          <span className="pr-4 border-r-2 creator-company border-slate-500">
            {profile.venture}
          </span>
          <span>{profile.role}</span>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
