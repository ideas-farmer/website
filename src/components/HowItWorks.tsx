const steps = [
  {
    number: '01',
    title: 'Submit',
    description: 'Share your SaaS idea with us. Tell us about the problem it solves and who it helps. Takes just 5 minutes.',
    icon: '💡',
  },
  {
    number: '02',
    title: 'Evaluate',
    description: 'Our team reviews every submission. We look for ideas with real market potential and clear value.',
    icon: '🔍',
  },
  {
    number: '03',
    title: 'Build',
    description: 'If selected, our developers build your idea into a real product. Design, code, infrastructure — all handled.',
    icon: '🛠️',
  },
  {
    number: '04',
    title: 'Earn',
    description: 'Once launched, you receive 25% of all revenue. No cap, no expiration. Passive income for life.',
    icon: '💰',
  },
]

function HowItWorks() {
  const scrollToSubmit = () => {
    const element = document.getElementById('submit')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            How It Works
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From idea to income in four simple steps
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={step.number}
              className="relative group"
            >
              {/* Connection line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-full w-full h-0.5 bg-gradient-to-r from-teal-200 to-transparent z-0" />
              )}

              <div className="relative bg-gray-50 rounded-2xl p-6 hover:bg-teal-50 transition-colors border border-gray-100 hover:border-teal-200">
                <div className="text-4xl mb-4">{step.icon}</div>
                <div className="text-sm font-bold text-teal-500 mb-2">
                  STEP {step.number}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button
            onClick={scrollToSubmit}
            className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-4 rounded-full font-semibold transition-colors"
          >
            Submit Your Idea
          </button>
        </div>
      </div>
    </section>
  )
}

export default HowItWorks
