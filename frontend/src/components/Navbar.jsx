
import { useState } from 'react'
import { Menu, X } from 'lucide-react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'Projects', href: '#projects' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-stone-200">

      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">

        {/* Logo */}
        <a href="#home" className="text-xl md:text-2xl font-semibold tracking-widest">
          INTERIOR<span className="text-[#A58A6B]">.</span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden md:flex items-center gap-10">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-stone-600 hover:text-[#A58A6B] transition"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-6 flex flex-col gap-5">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm text-stone-700 hover:text-[#A58A6B]"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}

    </nav>
  )
}

export default Navbar
