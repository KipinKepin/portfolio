import Navbar from "../components/Navbar";

import ProfileSection from "../sections/ProfileSection";
import AboutSection from "../sections/AboutSection";
import ProjectsSection from "../sections/ProjectsSection";
import ContactSection from "../sections/ContactSection";
import ExperiencesSection from "../sections/ExperiencesSection";

import useActiveSection from "../custom_hooks/useActiveSection";
import CertificatesSection from "../sections/CertificatesSection";

const Homepage = () => {
  useActiveSection();
  return (
    <>
      <Navbar />

      <main>
        <ProfileSection />
        <AboutSection />
        <ExperiencesSection />
        <ProjectsSection />
        <CertificatesSection />
        <ContactSection />
      </main>
    </>
  );
};

export default Homepage;
