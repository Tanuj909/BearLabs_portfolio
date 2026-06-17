import { useState, useEffect } from 'react';
import navData from '../data/navigation.json';
import { Menu, X } from 'lucide-react';

export default function FloatingNavbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = navData.map(item => item.target.substring(1));
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Detect when section is in the middle of the viewport
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      setMobileMenuOpen(false);
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Desktop & Mobile Floating Wrapper */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-2xl">
        <div className="flex items-center justify-between px-6 py-3 rounded-full bg-zinc-950/70 backdrop-blur-xl border border-zinc-800/80 shadow-2xl shadow-black/40">
          {/* Logo / Title */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-violet-400 to-indigo-400 bg-clip-text text-transparent hover:opacity-80 transition-opacity"
          >
            BearLabs
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1">
            {navData.map((item) => {
              const targetId = item.target.substring(1);
              const isActive = activeSection === targetId;
              return (
                <a
                  key={item.target}
                  href={item.target}
                  onClick={(e) => handleNavClick(e, item.target)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase transition-all duration-300 ${
                    isActive
                      ? 'bg-zinc-800/90 text-violet-300 border border-zinc-700/50'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 focus:outline-none transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 px-4 py-5 rounded-3xl bg-zinc-950/90 backdrop-blur-2xl border border-zinc-800/80 shadow-2xl flex flex-col gap-3 animate-in fade-in slide-in-from-top-4 duration-200">
            {navData.map((item) => {
              const targetId = item.target.substring(1);
              const isActive = activeSection === targetId;
              return (
                <a
                  key={item.target}
                  href={item.target}
                  onClick={(e) => handleNavClick(e, item.target)}
                  className={`px-5 py-3 rounded-2xl text-sm font-semibold tracking-wide uppercase transition-all duration-200 ${
                    isActive
                      ? 'bg-zinc-900 text-violet-300 border border-zinc-800'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        )}
      </nav>
    </>
  );
}
