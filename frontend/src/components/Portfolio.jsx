import { PROJECTS } from '../lib/constants';

export default function Portfolio() {
  return (
    <section className="section portfolio" id="portfolio">
      <div className="container">
        <div className="section-top">
          <div>
            <span className="section-label">Our Portfolio</span>
            <h2 className="section-heading">
              Ideas We've Been <span className="gradient-text">Bringing to Life.</span>
            </h2>
          </div>
          <p className="section-description">
            Explore selected project categories that reflect the kinds of digital experiences and
            business systems we work on.
          </p>
        </div>

        <div className="portfolio-grid">
          {PROJECTS.map((project) => (
            <article className="project-card" key={project.slug}>
              <div className={`project-preview ${project.previewClass}`}>
                <img src={project.preview} alt={`${project.title} preview`} loading="lazy" />
              </div>

              <div className="project-content">
                <span
                  className={`project-type ${project.status === 'progress' ? 'status-progress' : ''}`}
                >
                  {project.type}
                </span>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-screens">
                  {project.screens.map((screen) => (
                    <a
                      key={screen.label}
                      href={screen.src}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {screen.label}
                    </a>
                  ))}
                </div>

                <a href="#contact" className="project-link">
                  {project.linkText} <span>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="project-note">
          Selected projects from Effah Global Digital Solutions. The POS system is an offline
          desktop application, and Tina’s Collection &amp; GM PUB is still in development.
        </p>
      </div>
    </section>
  );
}
