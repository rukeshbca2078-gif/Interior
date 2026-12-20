
import Contact from './components/Contact'
import About from './components/About'
import Navbar from './components/Navbar'
import Projects from './components/Projects'

function App() {
  return (
    <div className="min-h-screen bg-[#F8F6F1]">

      <Navbar />

      {/* Hero Section */}
      <main
        id="home"
        className="min-h-[85vh] flex items-center justify-center"
      >
        <div className="text-center px-6">

          <p className="text-sm tracking-[0.3em] uppercase text-[#9B846B] mb-5">
            Interior Design Portfolio
          </p>

          <h1 className="text-4xl md:text-7xl text-[#292720] max-w-4xl">
            Designing spaces.
            <br />
            Creating experiences.
          </h1>

          <p className="mt-6 text-stone-500 max-w-xl mx-auto leading-7">
            Thoughtfully designed interiors that combine elegance,
            comfort and functionality.
          </p>

          <a
            href="#projects"
            className="inline-block mt-9 bg-[#292720] text-white px-8 py-4 hover:bg-[#8C7966] transition"
          >
            Explore My Projects
          </a>

        </div>
      </main>

      {/* Featured Projects */}
      <Projects />
      <About />
      <Contact />

    </div>
  )
}

export default App
