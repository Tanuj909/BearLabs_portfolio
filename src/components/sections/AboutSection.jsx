import { useState, useEffect } from 'react';
import aboutData from '../../data/about.json';
import { Target, Sparkles, Code2, Rocket, Megaphone, HeartHandshake } from 'lucide-react';

const icons = [Target, Sparkles, Code2, Rocket, Megaphone, HeartHandshake];

export default function AboutSection() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const container = document.getElementById('about-timeline');
      const section = document.getElementById('about');
      if (!container || !section) return;

      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // The timeline animation starts when the top enters the middle of the viewport
      // and ends when the bottom reaches the middle of the viewport.
      const startOffset = viewportHeight / 2;
      const totalHeight = rect.height;
      const currentScroll = startOffset - rect.top;

      let progress = (currentScroll / totalHeight) * 100;
      progress = Math.max(0, Math.min(100, progress));
      setScrollProgress(progress);

      // Highlight active step based on viewport proximity
      const steps = container.querySelectorAll('.timeline-step');
      let currentActive = 0;
      steps.forEach((step, idx) => {
        const stepRect = step.getBoundingClientRect();
        if (stepRect.top < viewportHeight / 2 + 100) {
          currentActive = idx;
        }
      });
      setActiveStep(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    // Trigger on mount to capture initial position
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="about" className="py-24 md:py-32 relative bg-zinc-900 overflow-hidden border-t border-zinc-900">
      {/* Background blur effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[40rem] h-[40rem] bg-violet-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20 md:mb-28">
          <span className="text-xs font-bold uppercase tracking-widest text-violet-400">Our Method</span>
          <h2 className="text-3xl md:text-5xl font-black mt-3 mb-6 tracking-tight text-white">
            {aboutData.title}
          </h2>
          <div className="h-1.5 w-16 bg-gradient-to-r from-violet-500 to-indigo-500 mx-auto rounded-full mb-6" />
          <p className="text-zinc-400 md:text-lg">
            {aboutData.subtitle}
          </p>
        </div>

        {/* Vertical Timeline & Workflow */}
        <div id="about-timeline" className="relative max-w-4xl mx-auto">
          {/* Main Track (Background Line) */}
          <div className="absolute left-4 md:left-1/2 top-4 bottom-4 w-1 bg-zinc-900 -translate-x-1/2 rounded-full" />

          {/* Active Glowing Progress Indicator Line (Animated on Scroll) */}
          <div
            className="absolute left-4 md:left-1/2 top-4 w-1 bg-gradient-to-b from-violet-500 via-indigo-500 to-cyan-400 -translate-x-1/2 rounded-full transition-all duration-300 ease-out shadow-[0_0_15px_rgba(139,92,246,0.5)]"
            style={{
              height: `${scrollProgress}%`,
              maxHeight: 'calc(100% - 20px)'
            }}
          />

          {/* Steps List */}
          <div className="space-y-12 md:space-y-16 relative">
            {aboutData.steps.map((step, idx) => {
              const StepIcon = icons[idx % icons.length];
              const isActive = idx <= activeStep;
              const isCurrent = idx === activeStep;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={step.stepNumber}
                  className={`flex flex-col md:flex-row items-start md:items-center relative group timeline-step transition-all duration-300 ${
                    isCurrent ? 'scale-[1.01]' : 'hover:scale-[1.005]'
                  }`}
                >
                  {/* Step Dot Indicator */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 flex items-center justify-center z-20">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                        isActive
                          ? 'bg-zinc-950 border-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.6)] text-violet-400'
                          : 'bg-zinc-900 border-zinc-800 text-zinc-500'
                      }`}
                    >
                      <StepIcon size={14} className={isCurrent ? 'animate-pulse' : ''} />
                    </div>
                  </div>

                  {/* Left Side (Desktop: Even steps show Title/Phase, Odd steps show Card) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-16 md:text-right hidden md:block">
                    {isEven ? (
                      /* Phase & Title for Even steps (1, 3, 5) */
                      <div className="transition-all duration-300">
                        <span className={`text-xs font-bold uppercase tracking-widest block transition-colors duration-300 ${
                          isCurrent ? 'text-violet-400' : 'text-zinc-600'
                        }`}>
                          Phase {step.stepNumber}
                        </span>
                        <h3 className={`text-xl font-bold mt-1 transition-colors duration-300 ${
                          isCurrent ? 'text-white' : 'text-zinc-400'
                        }`}>
                          {step.title}
                        </h3>
                      </div>
                    ) : (
                      /* Description Card for Odd steps (2, 4, 6) */
                      <div
                        className={`p-6 md:p-8 rounded-2xl border transition-all duration-500 text-left ${
                          isCurrent
                            ? 'bg-zinc-900/40 border-zinc-800 shadow-xl shadow-black/25 backdrop-blur'
                            : 'bg-transparent border-transparent'
                        }`}
                      >
                        <p className={`text-sm md:text-base leading-relaxed transition-colors duration-300 ${
                          isCurrent ? 'text-zinc-300' : 'text-zinc-500'
                        }`}>
                          {step.description}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Right Side (Desktop: Even steps show Card, Odd steps show Title/Phase) */}
                  <div className="w-full md:w-1/2 pl-12 md:pl-16">
                    {/* Desktop Content switcher */}
                    <div className="hidden md:block">
                      {!isEven ? (
                        /* Phase & Title for Odd steps (2, 4, 6) */
                        <div className="transition-all duration-300">
                          <span className={`text-xs font-bold uppercase tracking-widest block transition-colors duration-300 ${
                            isCurrent ? 'text-violet-400' : 'text-zinc-600'
                          }`}>
                            Phase {step.stepNumber}
                          </span>
                          <h3 className={`text-xl font-bold mt-1 transition-colors duration-300 ${
                            isCurrent ? 'text-white' : 'text-zinc-400'
                        }`}>
                          {step.title}
                        </h3>
                      </div>
                      ) : (
                        /* Description Card for Even steps (1, 3, 5) */
                        <div
                          className={`p-6 md:p-8 rounded-2xl border transition-all duration-500 text-left ${
                            isCurrent
                              ? 'bg-zinc-900/40 border-zinc-800 shadow-xl shadow-black/25 backdrop-blur'
                              : 'bg-transparent border-transparent'
                          }`}
                        >
                          <p className={`text-sm md:text-base leading-relaxed transition-colors duration-300 ${
                            isCurrent ? 'text-zinc-300' : 'text-zinc-500'
                          }`}>
                            {step.description}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Mobile layout (Shows unified Mobile Header + Description) */}
                    <div
                      className={`md:hidden p-6 rounded-2xl border transition-all duration-500 text-left ${
                        isCurrent
                          ? 'bg-zinc-900/40 border-zinc-800 shadow-xl shadow-black/25 backdrop-blur'
                          : 'bg-transparent border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-lg font-black text-violet-500/80">{step.stepNumber}</span>
                        <h3 className={`text-lg font-bold ${isCurrent ? 'text-white' : 'text-zinc-300'}`}>
                          {step.title}
                        </h3>
                      </div>
                      <p className={`text-sm md:text-base leading-relaxed transition-colors duration-300 ${
                        isCurrent ? 'text-zinc-300' : 'text-zinc-500'
                      }`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
