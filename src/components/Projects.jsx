import { useState } from 'react';
import Modal from './Modal';
import { projects } from '../helpers/constants';

function Projects() {
  const [playing, setPlaying] = useState(null);

  return (
    <section id='proyectos' className='wrap section'>
      <h2>Proyectos personales</h2>
      <div className='projects'>
        {projects.map((project) => (
          <article
            key={project.title}
            className='project'
            style={{ background: project.background }}
          >
            <div className='project-text'>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              {(project.video || project.github) && (
                <div className='card-actions'>
                  {project.video && (
                    <button
                      type='button'
                      className='text-link'
                      onClick={() => setPlaying(project)}
                    >
                      Ver video
                    </button>
                  )}
                  {project.github && (
                    <a
                      className='text-link'
                      href={project.github}
                      target='_blank'
                      rel='noopener noreferrer'
                    >
                      Ver código
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className='project-cover'>
              <img src={project.img} alt={project.alt} loading='lazy' />
            </div>
          </article>
        ))}
      </div>
      {playing && (
        <Modal title={playing.title} onClose={() => setPlaying(null)}>
          <video controls autoPlay src={playing.video} />
        </Modal>
      )}
    </section>
  );
}

export default Projects;
