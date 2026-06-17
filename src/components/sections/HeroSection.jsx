import heroData from '../../data/hero.json';

export default function HeroSection() {
  const handleScrollTo = (e, target) => {
    e.preventDefault();
    const element = document.querySelector(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background Image - Full Width & Full Height */}
      <img
        src={heroData.bgImage}
        alt="Digital background"
        className="absolute inset-0 w-full h-full object-cover scale-105 select-none pointer-events-none filter brightness-[0.4]"
      />

      {/* Modern Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/30 via-zinc-900/70 to-zinc-900" />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[35rem] h-[35rem] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
        {/* Modern Accent Badge */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/10 text-violet-300 border border-violet-500/20 mb-6 tracking-wide animate-pulse">
          ⚡ Open for freelance & consulting
        </span>

        {/* High-impact Title */}
        <h1 className="text-4xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight md:leading-none">
          {heroData.title.split(" ").map((word, i) => {
            // Give a gradient look to the last two words
            const isLastWords = i >= heroData.title.split(" ").length - 2;
            return (
              <span key={i} className={isLastWords ? "text-gradient block md:inline" : "inline-block mr-3"}>
                {word}{" "}
              </span>
            );
          })}
        </h1>

        {/* Subtitle */}
        <p className="text-zinc-400 text-lg md:text-xl font-normal leading-relaxed max-w-2xl mb-10 select-none">
          {heroData.subtitle}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-center w-full sm:w-auto">
          <a
            href={heroData.primaryBtn.target}
            onClick={(e) => handleScrollTo(e, heroData.primaryBtn.target)}
            className="group relative px-8 py-4 rounded-full bg-violet-600 hover:bg-violet-500 text-white font-bold text-sm tracking-wide shadow-lg shadow-violet-600/20 hover:shadow-violet-600/40 hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto text-center"
          >
            {heroData.primaryBtn.label}
          </a>
          <a
            href={heroData.secondaryBtn.target}
            onClick={(e) => handleScrollTo(e, heroData.secondaryBtn.target)}
            className="px-8 py-4 rounded-full bg-zinc-900/80 hover:bg-zinc-800/90 text-zinc-300 hover:text-white font-semibold text-sm tracking-wide border border-zinc-800 hover:border-zinc-700 backdrop-blur hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto text-center"
          >
            {heroData.secondaryBtn.label}
          </a>
        </div>
      </div>

      {/* Absolute Bottom Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 hidden md:block">
        <a
          href="#about"
          onClick={(e) => handleScrollTo(e, '#about')}
          className="flex flex-col items-center gap-2 text-zinc-500 hover:text-zinc-300 transition-colors"
        >
          <span className="text-[10px] uppercase font-bold tracking-widest">Scroll Down</span>
          <div className="w-6 h-10 border-2 border-zinc-700 rounded-full p-1 flex justify-center">
            <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  );
}
