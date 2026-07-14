export default function ProjectCard({ project }) {
  const hasImage = Boolean(project.image)

  const shapeStyle = {
    width: project.shape.size,
    height: project.shape.size,
    background: project.shape.color,
  }
  project.shape.pos.split(';').filter(Boolean).forEach((rule) => {
    const [k, v] = rule.split(':')
    shapeStyle[k.trim()] = v.trim()
  })

  return (
    <div className="proj-card">
      <div
        className={`proj-visual ${hasImage ? 'has-image' : ''}`}
        style={hasImage ? undefined : { background: project.gradient }}
      >
        {hasImage ? (
          <img src={project.image} alt={project.title} className="proj-img" loading="lazy" />
        ) : (
          <>
            <div className="proj-shape" style={shapeStyle}></div>
            <div className="proj-dots"><span></span><span></span><span></span></div>
            <div className="proj-bars">
              {project.bars.map((w, i) => (
                <div key={i} className="pb" style={{ width: `${w}%` }}></div>
              ))}
            </div>
          </>
        )}
        <div className="proj-chips">
          {project.chips.map((c) => (
            <span key={c} className="proj-chip">{c}</span>
          ))}
        </div>
      </div>
      <div className="proj-body">
        <div className="proj-tags">
          {project.tags.map((t) => (
            <span key={t} className="proj-tag">{t}</span>
          ))}
        </div>
        <h3 className="proj-t">{project.title}</h3>
        <p className="proj-d">{project.description}</p>
      </div>
    </div>
  )
}