const benefits = [
  {
    title: 'No Upfront Cost',
    description: "You don't pay anything. We invest our time, resources, and expertise to bring your idea to life.",
    iconSvg: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill="var(--forest-green)" opacity="0.15" />
        <path d="M16 24h16M24 16v16" stroke="var(--forest-green)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="24" cy="24" r="10" stroke="var(--forest-green)" strokeWidth="2" fill="none" />
      </svg>
    ),
  },
  {
    title: 'Your Idea, Protected',
    description: 'Sign a legal agreement before sharing details. Your intellectual property stays protected from day one.',
    iconSvg: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill="var(--sage)" opacity="0.2" />
        <path d="M24 8 L38 16 L38 28 C38 34 32 40 24 44 C16 40 10 34 10 28 L10 16 Z" fill="var(--sage)" opacity="0.3" stroke="var(--sage)" strokeWidth="2" />
        <path d="M18 24 L22 28 L30 20" stroke="var(--forest-green)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: '25% Revenue Share',
    description: 'Earn passive income from every sale, forever. No caps, no limits — your idea, your ongoing reward.',
    iconSvg: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill="var(--olive)" opacity="0.25" />
        <circle cx="24" cy="24" r="14" fill="var(--olive-light)" stroke="var(--sage)" strokeWidth="2" />
        <text x="24" y="30" textAnchor="middle" fill="var(--forest-green)" fontSize="16" fontWeight="bold">$</text>
      </svg>
    ),
  },
  {
    title: 'We Do All The Work',
    description: 'Development, design, launch, marketing — we handle everything. You just collect your share.',
    iconSvg: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" fill="var(--moss)" opacity="0.15" />
        <rect x="14" y="26" width="8" height="12" rx="1" fill="var(--sage)" />
        <rect x="26" y="20" width="8" height="18" rx="1" fill="var(--forest-green)" />
        <path d="M18 22 L18 14 L24 10 L30 14 L30 20" stroke="var(--forest-green)" strokeWidth="2" fill="none" strokeLinejoin="round" />
      </svg>
    ),
  },
]

function Benefits() {
  const scrollToSubmit = () => {
    const element = document.getElementById('submit')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="benefits" className="py-24 bg-gradient-to-b from-white to-[var(--ivory)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-dark)] mb-4">
            Why Farm With Us?
          </h2>
          <p className="text-xl text-[var(--sage)] max-w-2xl mx-auto">
            We take on all the risk so you can focus on what you do best — having great ideas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-all border-2 border-[var(--olive)]/20 hover:border-[var(--forest-green)]/40 group"
            >
              <div className="mb-4 transform group-hover:scale-110 transition-transform">
                {benefit.iconSvg}
              </div>
              <h3 className="text-2xl font-bold text-[var(--text-dark)] mb-3">
                {benefit.title}
              </h3>
              <p className="text-[var(--text-dark)] opacity-70 text-lg leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-block bg-[var(--ivory)] rounded-2xl p-6 mb-8 border border-[var(--olive)]/20">
            <p className="text-[var(--sage)] text-lg">
              We're selective because we invest heavily in each idea we choose to cultivate.
              <br className="hidden md:block" />
              That's why every submission gets our full attention.
            </p>
          </div>

          <button
            onClick={scrollToSubmit}
            className="bg-[var(--forest-green)] hover:bg-[var(--forest-green-light)] text-[var(--ivory)] text-lg px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Plant Your Idea
          </button>
        </div>
      </div>
    </section>
  )
}

export default Benefits
