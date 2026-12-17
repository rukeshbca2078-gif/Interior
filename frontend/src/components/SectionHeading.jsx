
function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10">
      <p className="text-xs uppercase tracking-[0.25em] text-[#9B846B] mb-3">
        {eyebrow}
      </p>

      <h2 className="text-3xl md:text-5xl text-[#292720]">
        {title}
      </h2>

      {description && (
        <p className="text-sm md:text-base text-stone-500 mt-4 max-w-xl leading-7">
          {description}
        </p>
      )}
    </div>
  )
}

export default SectionHeading
