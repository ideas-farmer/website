function Header() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌱</span>
          <span className="text-xl font-bold text-gray-900">Ideas Farmer</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="text-gray-600 hover:text-teal-600 transition-colors font-medium"
          >
            How It Works
          </button>
          <button
            onClick={() => scrollToSection('benefits')}
            className="text-gray-600 hover:text-teal-600 transition-colors font-medium"
          >
            Benefits
          </button>
          <button
            onClick={() => scrollToSection('submit')}
            className="bg-teal-500 hover:bg-teal-600 text-white px-5 py-2 rounded-full font-medium transition-colors"
          >
            Submit Your Idea
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => scrollToSection('submit')}
          className="md:hidden bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-full font-medium transition-colors text-sm"
        >
          Submit Idea
        </button>
      </div>
    </header>
  )
}

export default Header
