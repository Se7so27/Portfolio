import heroImg from './assets/cover.png'
import './App.css'
import Hero from './components/hero'
import About from './components/About'
import Skills from './components/Skills'
import Portfolio from './components/Portfolio'
import Footer from './components/Footer'

function App() {
  return (
    <div className="App">
      <Hero
        title="Welcome to My Portfolio"
        subtitle="Showcasing my projects and skills"
        backgroundImage={heroImg}
        align="center"
      >
        <button className="btn btn-primary">Get Started</button>
        <button className="btn btn-outline ml-2">Learn More</button>
      </Hero>

      <About />
      <Skills />
      <Portfolio />
      <Footer />
    </div>
  )
}

export default App
