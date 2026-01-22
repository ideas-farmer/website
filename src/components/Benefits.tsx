const benefits = [
  {
    icon: '🆓',
    title: 'No Upfront Cost',
    description: "You don't pay anything. We invest our time, resources, and expertise to bring your idea to life.",
  },
  {
    icon: '🛡️',
    title: 'Your Idea, Protected',
    description: 'Sign a legal agreement before sharing details. Your intellectual property stays protected from day one.',
  },
  {
    icon: '💵',
    title: '25% Revenue Share',
    description: 'Earn passive income from every sale, forever. No caps, no limits — your idea, your ongoing reward.',
  },
  {
    icon: '🚀',
    title: 'We Do All The Work',
    description: 'Development, design, launch, marketing — we handle everything. You just collect your share.',
  },
]

function Benefits() {
  const scrollToSubmit = () => {
    const element = document.getElementById('submit')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="benefits" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Submit to Ideas Farmer?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We take on all the risk so you can focus on what you do best — having great ideas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-500 mb-8 text-lg">
            We're selective because we invest heavily in each idea we choose to build.
            <br className="hidden md:block" />
            That's why every submission gets our full attention.
          </p>

          <button
            onClick={scrollToSubmit}
            className="bg-teal-500 hover:bg-teal-600 text-white text-lg px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            Submit Your Idea
          </button>
        </div>
      </div>
    </section>
  )
}

export default Benefits
