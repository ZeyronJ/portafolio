import { useEffect, useRef } from 'react';
import { contact } from '../helpers/constants';

function Contact() {
  const footer = useRef(null);
  const external = { target: '_blank', rel: 'noopener noreferrer' };

  // El pie espera fijo detrás de la página. Si no cabe en la ventana, se fija
  // desde su borde superior para que siempre se pueda leer completo.
  useEffect(() => {
    const element = footer.current;
    const fit = () => {
      const room = window.innerHeight - element.offsetHeight;
      element.style.bottom = `${Math.min(0, room)}px`;
    };
    const observer = new ResizeObserver(fit);
    observer.observe(element);
    window.addEventListener('resize', fit);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, []);

  // Con el teclado se puede llegar a un enlace que la página todavía tapa.
  const handleFocus = (e) => {
    if (e.target.matches(':focus-visible')) {
      window.scrollTo({ top: document.documentElement.scrollHeight });
    }
  };

  return (
    <>
      {/* El ancla va aparte: el navegador cree que un pie fijo ya está a la vista. */}
      <div id='contacto' />
      <footer className='contact' ref={footer} onFocus={handleFocus}>
        <div className='wrap contact-grid'>
          <div className='contact-text'>
            <h2>Conversemos</h2>
            <a className='contact-mail' href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <div className='contact-actions'>
              <a className='pill pill-white' href={`mailto:${contact.email}`}>
                Escribirme un correo
              </a>
              <a className='pill pill-dark' href={contact.whatsapp} {...external}>
                Escribirme por WhatsApp
              </a>
              <a className='pill pill-dark' href={contact.linkedin} {...external}>
                LinkedIn
              </a>
              <a className='pill pill-dark' href={contact.github} {...external}>
                GitHub
              </a>
            </div>
            <p className='contact-degree'>
              Ingeniería Civil en Computación e Informática, Universidad de
              Tarapacá.{' '}
              <a href={contact.degree} {...external}>
                Verificar título
              </a>
            </p>
          </div>
          <img
            src='/javier-capucha.webp'
            alt='Retrato de Javier Mamani'
            loading='lazy'
          />
        </div>
      </footer>
    </>
  );
}

export default Contact;
