import SectionHeading from './components/SectionHeading.jsx'

function App() {
  return (
    <main className="min-h-screen bg-[#F8F6F1] px-6 py-16 md:px-16">

      <div className="max-w-6xl mx-auto">

        <p className="text-sm tracking-[0.3em] uppercase text-[#9B846B] mb-16">
          Interior Design Portfolio
        </p>

        <SectionHeading
          eyebrow="Welcome to my portfolio"
          title="Designing spaces. Creating experiences."
          description="Explore a collection of thoughtfully designed interiors, where timeless aesthetics meet everyday functionality."
        />

        <div className="mt-12 bg-[#DED5C8] rounded-xl p-8 md:p-14">
          <h2 className="text-2xl md:text-4xl mb-4">
            Thoughtful design starts here.
          </h2>

          <p className="text-stone-600">
            A personal collection of interior design projects.
          </p>

          <button className="mt-8 bg-[#292720] text-white px-7 py-3 rounded-sm hover:bg-[#8C7966] transition">
            Explore My Work
          </button>
        </div>

      </div>

    </main>
  )
}

export default App
