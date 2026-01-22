import FarmerMascot from './FarmerMascot'

function Hero() {
  const scrollToSubmit = () => {
    const element = document.getElementById('submit')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[var(--bg-sky-light)] via-white to-[var(--bg-cream)] pt-20 relative overflow-hidden">
      {/* Decorative floating seeds */}
      <div className="absolute top-32 left-10 w-3 h-4 bg-[var(--farm-brown)] rounded-full opacity-20 rotate-45" />
      <div className="absolute top-48 right-20 w-2 h-3 bg-[var(--farm-brown-light)] rounded-full opacity-15 -rotate-12" />
      <div className="absolute bottom-40 left-1/4 w-2.5 h-3.5 bg-[var(--farm-brown)] rounded-full opacity-10 rotate-30" />
      <div className="absolute top-60 left-1/3 w-2 h-2.5 bg-[var(--farm-brown-light)] rounded-full opacity-15 rotate-60" />
      <div className="absolute bottom-60 right-1/4 w-3 h-4 bg-[var(--farm-brown)] rounded-full opacity-10 -rotate-45" />

      {/* Small plant decorations */}
      <div className="absolute bottom-20 left-10 opacity-20">
        <svg width="40" height="50" viewBox="0 0 40 50" fill="none">
          <path d="M20 50 L20 30" stroke="var(--farm-green-dark)" strokeWidth="3" />
          <ellipse cx="12" cy="25" rx="8" ry="12" fill="var(--farm-green)" />
          <ellipse cx="28" cy="25" rx="8" ry="12" fill="var(--farm-green)" />
        </svg>
      </div>
      <div className="absolute bottom-32 right-16 opacity-15">
        <svg width="30" height="40" viewBox="0 0 30 40" fill="none">
          <path d="M15 40 L15 25" stroke="var(--farm-green-dark)" strokeWidth="2" />
          <ellipse cx="10" cy="20" rx="6" ry="10" fill="var(--farm-green)" />
          <ellipse cx="20" cy="20" rx="6" ry="10" fill="var(--farm-green)" />
        </svg>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-12">
          {/* Text content */}
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[var(--text-earth)] mb-6 leading-tight">
              Turn Your Idea Into{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--farm-green)] to-[var(--farm-teal)]">
                Passive Income
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-[var(--farm-green-dark)] font-medium mb-4">
              You have the idea, we have the builders
            </p>

            <p className="text-lg text-[var(--text-earth)] opacity-80 max-w-xl mb-10">
              Share your SaaS idea with us. If we love it, we'll build it, launch it, and
              pay you 25% of every sale — forever. You don't lift a finger.
            </p>

            <button
              onClick={scrollToSubmit}
              className="bg-[var(--farm-green)] hover:bg-[var(--farm-green-dark)] text-white text-lg px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              Plant Your Idea
            </button>

            <p className="mt-6 text-sm text-[var(--farm-brown-light)]">
              No cost. No risk. Just passive income potential.
            </p>
          </div>

          {/* Mascot illustration */}
          <div className="flex-shrink-0 lg:flex-shrink">
            <div className="relative">
              <FarmerMascot size={220} className="drop-shadow-lg" />
              {/* Glow effect behind mascot */}
              <div className="absolute inset-0 bg-[var(--farm-yellow)] opacity-20 blur-3xl rounded-full -z-10 scale-75" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
