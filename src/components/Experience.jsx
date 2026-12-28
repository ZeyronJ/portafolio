import { useRef, useState } from 'react';
import ExperienceDetail from './ExperienceDetail';
import { experiences } from '../helpers/constants';
import { useStickyStack } from '../helpers/useStickyStack';

function Experience() {
  const [selected, setSelected] = useState(null);
  const stack = useRef(null);
  useStickyStack(stack);

  return (
    <section id='experiencia' className='wrap section'>
      <h2>Experiencia</h2>
      <ol className='stack' ref={stack}>
        {experiences.map((item) => (
          <li
            key={item.id}
            id={item.id}
            tabIndex={-1}
            className={item.name.length > 24 ? 'card card-long' : 'card'}
            style={{
              '--card-bg': item.colors.bg,
              '--card-text': item.colors.text,
              '--card-muted': item.colors.muted,
            }}
          >
            <div className='card-body'>
              <h3>{item.name}</h3>
              <p className='card-role'>{item.role}</p>
              <p className='card-summary'>{item.summary}</p>
              <p className='card-meta'>
                {item.dates}
                <br />
                {item.stack}
              </p>
              <div className='card-actions'>
                {item.link && (
                  <a
                    className='text-link'
                    href={item.link.href}
                    target='_blank'
                    rel='noopener noreferrer'
                  >
                    {item.link.label}
                  </a>
                )}
                <button
                  type='button'
                  className='text-link'
                  aria-label={`Ver detalle de ${item.name}`}
                  onClick={() => setSelected(item)}
                >
                  Ver detalle
                </button>
              </div>
            </div>
            <div className='card-cover'>
              <img src={item.cover} alt={item.coverAlt} loading='lazy' />
            </div>
          </li>
        ))}
      </ol>
      {selected && (
        <ExperienceDetail
          experience={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

export default Experience;
