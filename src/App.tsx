import Header from './components/Header'
import Hero from './components/Hero'
import HowItWorks from './components/HowItWorks'
import Benefits from './components/Benefits'
import Footer from './components/Footer'

function App() {
  return (
    <div className="font-sans antialiased text-gray-900">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Benefits />
        <Footer />
      </main>
    </div>
  )
}

export default App
