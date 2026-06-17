import FloatingNavbar from './components/FloatingNavbar';
import HeroSection from './components/sections/HeroSection';
import AboutSection from './components/sections/AboutSection';
import ProjectsSection from './components/sections/ProjectsSection';
import ExpertiseSection from './components/sections/ExpertiseSection';
import ContactSection from './components/sections/ContactSection';

function App() {
  return (
    <div className="relative min-h-screen bg-zinc-900 font-sans text-zinc-100 selection:bg-violet-500/30 selection:text-violet-200">
      {/* Floating Navbar */}
      <FloatingNavbar />

      {/* Page Sections */}
      <main>
        <HeroSection />
        <AboutSection />
        <ProjectsSection />
        <ExpertiseSection />
        <ContactSection />
      </main>
    </div>
  );
}

export default App;
