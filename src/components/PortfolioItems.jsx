import { ArrowTopRightIcon, Cross1Icon } from '@radix-ui/react-icons'
import { useEffect } from 'react';
import { Link } from 'react-router-dom';

export function SpecialismItem({ index, children }) {
  return <div className="index-item"><strong>{index}</strong>&nbsp;&nbsp; {children}</div>
}

export function ProjectItem({ index, project, onClick }) {
  const handleClick = (e) => {
    e.preventDefault();
    onClick();
  };

  const title = project?.title || project?.name || project?.workTitle || project?.heading || 'Untitled Project';

  return <a className="project" href="#" onClick={handleClick}>
    <span className="project-number">{index}</span>
    <h3>{title}</h3>
    <span className="project-meta">{project?.stack}<br />{project?.type}</span>
    <span className="project-arrow" aria-hidden="true"><ArrowTopRightIcon width="24" height="24" /></span>
    {project?.image && <img className="project-preview" src={project.image} alt="" width="1536" height="1024" loading="lazy" />}
  </a>
}

export function ProjectCard({ project }) {
  const blogTitle = project.blogTitle || (project.blogSource === 'internal' ? 'Read related note' : 'Read related blog');

  return (
    <article className="project-card">
      <div className="project-card-copy">
        <h3>{project.title}</h3>
        {project.description && <p>{project.description}</p>}
        {!!project.tags?.length && (
          <ul className="project-tags" aria-label="Project tags">
            {project.tags.map(tag => <li key={tag}>{tag}</li>)}
          </ul>
        )}
      </div>
      <div className="project-card-links">
        {project.githubRepo && (
          <a href={project.githubRepo} target="_blank" rel="noopener noreferrer" className="arrow-link">
            GitHub repository <ArrowTopRightIcon width="14" height="14" />
          </a>
        )}
        {project.blogSource === 'internal' && project.blogId && (
          <Link to={`/note/${project.blogId}`} className="arrow-link">
            {blogTitle} <ArrowTopRightIcon width="14" height="14" />
          </Link>
        )}
        {project.blogSource === 'external' && project.blogUrl && (
          <a href={project.blogUrl} target="_blank" rel="noopener noreferrer" className="arrow-link">
            {blogTitle} <ArrowTopRightIcon width="14" height="14" />
          </a>
        )}
      </div>
    </article>
  );
}

export function WorkModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  if (!project) return null;
  const isExternal = Boolean(project.link);
  const title = project?.title || project?.name || project?.workTitle || project?.heading || 'Untitled Project';

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <Cross1Icon width="24" height="24" />
        </button>
        {project.image && (
          <div className="modal-image">
            <img src={project.image} alt={title} />
          </div>
        )}
        <div className="modal-body">
          <h2 className="modal-title" style={{ color: 'var(--ink)' }}>{title}</h2>
          <div className="modal-meta">
            <span>{project.stack}</span> / <span>{project.type}</span>
          </div>
          <p className="modal-desc">{project.description || 'No description available for this work.'}</p>
          {isExternal && (
            <a className="modal-link-button" href={project.link} target="_blank" rel="noopener noreferrer">
              View Project <ArrowTopRightIcon width="16" height="16" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export function PostItem({ index, title, category, id }) {
  if (id) {
    return <Link to={`/note/${id}`} className="post" style={{ textDecoration: 'none' }}>
      <span className="post-number">{index}</span>
      <h3>{title}</h3>
      <span className="post-meta">{category}<br />Read now <ArrowTopRightIcon style={{ display: 'inline', verticalAlign: 'text-bottom' }} width="12" height="12" /></span>
    </Link>
  }
  return <article className="post">
    <span className="post-number">{index}</span>
    <h3>{title}</h3>
    <span className="post-meta">{category}<br />Read soon</span>
  </article>
}

export function CapabilityItem({ title, children }) {
  return <article className="capability"><h3>{title}</h3><p>{children}</p></article>
}
