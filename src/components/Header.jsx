import { useState } from 'react';

const SECTIONS = [
  ['#experiencia', 'Experiencia'],
  ['#proyectos', 'Proyectos'],
  ['#contacto', 'Contacto'],
];

function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className='header'>
      <div className='wrap header-bar'>
        <a className='brand' href='#inicio'>
          <img src='/javier-capucha.webp' alt='' width={44} height={44} />
          Javier Mamani
        </a>
        <button
          type='button'
          className='pill-small menu-button'
          aria-expanded={open}
          aria-controls='menu'
          onClick={() => setOpen(!open)}
        >
          {open ? 'Cerrar' : 'Menú'}
        </button>
        <nav
          id='menu'
          aria-label='Secciones'
          className={open ? 'menu is-open' : 'menu'}
        >
          <div className='menu-links'>
            {SECTIONS.map(([href, label]) => (
              <a key={href} href={href} onClick={() => setOpen(false)}>
                {label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}

export default Header;
