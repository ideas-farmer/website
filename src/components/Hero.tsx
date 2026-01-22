function Hero() {
  const scrollToSubmit = () => {
    const element = document.getElementById('submit')
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-50 via-white to-orange-50 pt-20">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Turn Your Idea Into{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-500 to-orange-500">
            Passive Income
          </span>
        </h1>

        <p className="text-xl md:text-2xl text-teal-700 font-medium mb-4">
          You have the idea, we have the builders
        </p>

        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10">
          Share your SaaS idea with us. If we love it, we'll build it, launch it, and
          pay you 25% of every sale — forever. You don't lift a finger.
        </p>

        <button
          onClick={scrollToSubmit}
          className="bg-teal-500 hover:bg-teal-600 text-white text-lg px-8 py-4 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
        >
          Submit Your Idea
        </button>

        <p className="mt-6 text-sm text-gray-500">
          No cost. No risk. Just passive income potential.
        </p>
      </div>
    </section>
  )
}

export default Hero
