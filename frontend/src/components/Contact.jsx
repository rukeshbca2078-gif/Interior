

import { Mail, Phone, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

function Contact() {
  return (
    <section
      id="contact"
      className="bg-white py-24 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-[#9B846B] mb-5">
            Get in touch
          </p>

          <h2 className="text-4xl md:text-6xl text-[#292720] leading-tight">
            Have a space in mind?
            <br />
            Let's create something beautiful.
          </h2>

          <p className="text-stone-500 mt-7 leading-8 max-w-xl">
            Whether you are planning a new interior or transforming
            an existing space, I'd love to hear about your project.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 mt-10">

            <a
              href="mailto:your-email@example.com"
              className="inline-flex items-center justify-center gap-3 bg-[#292720] text-white px-7 py-4 hover:bg-[#8C7966] transition"
            >
              <Mail size={18} />
              Email Me
              <ArrowUpRight size={17} />
            </a>

            <a
              href="tel:+9779800000000"
              className="inline-flex items-center justify-center gap-3 border border-stone-300 px-7 py-4 hover:border-[#8C7966] transition"
            >
              <Phone size={18} />
              Call Me
            </a>

          </div>
        </motion.div>

      </div>
    </section>
  )
}

export default Contact
