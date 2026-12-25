import { ArrowRight } from 'lucide-react';
import { projects, pages } from '../content/site.js';
import './RecentWork.css';

// Hidden until at least three verified projects with real photos are added in src/content/site.js.
export default function RecentWork() {
  if (projects.length < 3) return null;

  return (
    <section id="recent-work" className="section recent-work" aria-labelledby="work-title">
      <div className="container">
        <div className="recent-work__head">
          <h2 id="work-title" className="section-title">
            Recent Work
          </h2>
          {pages.projects.ready && (
            <a className="text-link" href={pages.projects.href}>
              View All Projects
              <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
            </a>
          )}
        </div>
        <ul className="recent-work__grid">
          {projects.slice(0, 3).map((project) => (
            <li key={project.title} className="project">
              <img
                className="project__image"
                src={project.image.src}
                alt={project.image.alt}
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
              <p className="label project__industry">{project.industry}</p>
              <h3 className="project__title">{project.title}</h3>
              {project.scope && <p className="project__scope">{project.scope}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
