

import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

function About() {
  return (
    <section
      id="about"
      className="py-24 px-6 md:px-12 bg-[#F8F6F1]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">

        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000"
            alt="Elegant interior design"
            className="w-full h-[450px] md:h-[600px] object-cover"
          />

          <div className="absolute -bottom-5 -right-5 bg-[#DED5C8] p-6 md:p-8 max-w-[220px]">
            <p className="text-xs uppercase tracking-widest text-[#8C7966]">
              Design Philosophy
            </p>

            <h3 className="text-xl mt-3 text-[#292720]">
              Beauty in every detail.
            </h3>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="lg:pl-5"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#9B846B] mb-5">
            Get to know me
          </p>

          <h2 className="text-4xl md:text-5xl text-[#292720] leading-tight">
            Designing spaces
            <br />
            with purpose and passion.
          </h2>

          <p className="text-stone-500 leading-8 mt-7">
            I am an interior designer passionate about creating
            beautiful, functional and meaningful spaces.
            My approach combines creativity, thoughtful planning
            and attention to detail.
          </p>

          <p className="text-stone-500 leading-8 mt-4">
            Every project is an opportunity to understand a client's
            vision and transform it into an environment that feels
            comfortable, timeless and personal.
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 mt-9 border-b border-[#292720] pb-2 text-sm font-medium hover:text-[#A58A6B] hover:border-[#A58A6B] transition"
          >
            Let's Work Together
            <ArrowUpRight size={18} />
          </a>

        </motion.div>

      </div>
    </section>
  )
}

export default About
