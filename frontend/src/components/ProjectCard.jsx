
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

function ProjectCard({ project }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group"
    >
      <div className="relative overflow-hidden aspect-[4/5] bg-[#DED5C8]">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-500" />

        <div className="absolute bottom-5 right-5 bg-white rounded-full p-3 opacity-0 group-hover:opacity-100 transition duration-300">
          <ArrowUpRight size={20} />
        </div>
      </div>

      <div className="mt-5 flex justify-between items-start gap-3">
        <div>
          <h3 className="text-xl text-[#292720]">
            {project.title}
          </h3>

          <p className="text-sm text-stone-500 mt-2">
            {project.category}
          </p>

          <p className="text-xs text-stone-400 mt-1">
            {project.location}
          </p>
        </div>
      </div>
    </motion.article>
  )
}

export default ProjectCard
