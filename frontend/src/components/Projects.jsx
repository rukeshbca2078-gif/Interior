
import { useState } from 'react'
import ProjectCard from './ProjectCard'
import SectionHeading from './SectionHeading'

const projects = [
  {
    id: 1,
    title: 'Modern Living Space',
    category: 'Living Room',
    location: 'Kathmandu, Nepal',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000',
  },
  {
    id: 2,
    title: 'Contemporary Kitchen',
    category: 'Kitchen',
    location: 'Lalitpur, Nepal',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',
  },
  {
    id: 3,
    title: 'Elegant Bedroom',
    category: 'Bedroom',
    location: 'Bhaktapur, Nepal',
    image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1000',
  },
  {
    id: 4,
    title: 'Luxury Living Room',
    category: 'Living Room',
    location: 'Kathmandu, Nepal',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000',
  },
  {
    id: 5,
    title: 'Modern Office Interior',
    category: 'Commercial',
    location: 'Lalitpur, Nepal',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1000',
  },
]

const categories = [
  'All Projects',
  'Living Room',
  'Kitchen',
  'Bedroom',
  'Commercial',
]

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All Projects')

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory
        )

  return (
    <section id="projects" className="py-20 md:py-28 px-5 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Our Portfolio"
          title="Selected Projects"
          description="Explore a collection of thoughtfully designed spaces."
        />

        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 text-sm transition-all duration-300 border ${
                activeCategory === category
                  ? 'bg-[#292720] text-white border-[#292720]'
                  : 'bg-transparent text-[#6B6258] border-[#DED5C8] hover:bg-[#EAE4DA]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <p className="text-center text-stone-500 py-12">
            No projects found in this category.
          </p>
        )}
      </div>
    </section>
  )
}

export default Projects
