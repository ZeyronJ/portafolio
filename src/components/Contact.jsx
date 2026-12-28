import { contact } from '../helpers/constants';

function Contact() {
  const external = { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <footer id='contacto' className='contact'>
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
            <a className='pill pill-dark' href={contact.cv} download>
              Descargar CV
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
  );
}

export default Contact;
