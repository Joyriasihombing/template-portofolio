import { portfolioData } from "@/data/portfolio";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificationsSection from "@/components/CertificationsSection";
import ContactSection from "@/components/ContactSection";
import BackToTop from "@/components/BackToTop";

export default function Home() {
  const {
    name, role, tagline, bio, profileImage, cvFile,
    education, careerInterests, skills, experiences,
    projects, certifications, contacts,
  } = portfolioData;

  return (
    <>
      <Navbar name={name} />
      <main>
        <HeroSection
          name={name} role={role} tagline={tagline}
          profileImage={profileImage} cvFile={cvFile} contacts={contacts}
        />
        <AboutSection bio={bio} education={education} careerInterests={careerInterests} />
        <SkillsSection skills={skills} />
        <ExperienceSection experiences={experiences} />
        <ProjectsSection projects={projects} />
        <CertificationsSection certifications={certifications} />
        <ContactSection contacts={contacts} name={name} />
      </main>
      <BackToTop />
    </>
  );
}
