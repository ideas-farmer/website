import FarmIcon from './FarmIcon'

const steps = [
  {
    number: '01',
    title: 'Plant Your Idea',
    description: 'Share your SaaS idea with us. Tell us about the problem it solves and who it helps. Takes just 5 minutes.',
    iconType: 'seed' as const,
  },
  {
    number: '02',
    title: 'We Nurture It',
    description: 'Our team reviews every submission. We look for ideas with real market potential and clear value.',
    iconType: 'water' as const,
  },
  {
    number: '03',
    title: 'Watch It Grow',
    description: 'If selected, our developers build your idea into a real product. Design, code, infrastructure — all handled.',
    iconType: 'sprout' as const,
  },
  {
    number: '04',
    title: 'Reap the Rewards',
    description: 'Once launched, you receive 25% of all revenue. No cap, no expiration. Passive income for life.',
    iconType: 'harvest' as const,
  },
]

function HowItWorks() {
  const scrollToSubmit = () => {
    const element = document.getElementById('submit')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="how-it-works" className="py-24 bg-[var(--bg-cream)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-earth)] mb-4">
            From Seed to Harvest
          </h2>
          <p className="text-xl text-[var(--farm-brown-light)] max-w-2xl mx-auto">
            Your farming journey from idea to income in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative group"
            >
              {/* Connection line for desktop - styled as growing vine */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-1 bg-gradient-to-r from-[var(--farm-green)] via-[var(--farm-green-dark)] to-transparent z-0 opacity-40 rounded-full" />
              )}

              <div className="relative bg-white rounded-2xl p-6 hover:bg-green-50 transition-colors border-2 border-[var(--farm-green)]/20 hover:border-[var(--farm-green)]/50 shadow-sm hover:shadow-md">
                <div className="mb-4">
                  <FarmIcon type={step.iconType} size={56} />
                </div>
                <div className="text-sm font-bold text-[var(--farm-green)] mb-2">
                  STEP {step.number}
                </div>
                <h3 className="text-xl font-bold text-[var(--text-earth)] mb-3">
                  {step.title}
                </h3>
                <p className="text-[var(--text-earth)] opacity-70 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button
            onClick={scrollToSubmit}
            className="bg-[var(--farm-brown)] hover:bg-[var(--farm-brown-light)] text-white px-8 py-4 rounded-full font-semibold transition-colors shadow-md hover:shadow-lg"
          >
            Plant Your Idea
          </button>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
