import { useRef } from 'react';
import Deck from './Deck';
import { contact, covers } from '../helpers/constants';
import { goToCard } from '../helpers/useStickyStack';

// Posición de cada captura en el abanico: desplazamiento, giro y altura.
const FAN = [
  { cover: covers[3], x: -1.5, rotate: -13, y: 62 },
  { cover: covers[1], x: -0.5, rotate: -5, y: 14 },
  { cover: covers[2], x: 0.5, rotate: 4, y: 10 },
  { cover: covers[0], x: 1.5, rotate: 12, y: 54 },
];

function Hero() {
  const fan = useRef(null);

  const tilt = (x, y) => {
    fan.current.style.setProperty('--mx', x.toFixed(3));
    fan.current.style.setProperty('--my', y.toFixed(3));
  };
  const handleMouseMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    tilt(
      ((e.clientX - box.left) / box.width) * 2 - 1,
      ((e.clientY - box.top) / box.height) * 2 - 1
    );
  };

  return (
    <section
      id='inicio'
      className='hero'
      onMouseMove={handleMouseMove}
      onMouseLeave={() => tilt(0, 0)}
    >
      <div className='wrap hero-text'>
        <img
          className='hero-photo rise'
          src='/javier-capucha.webp'
          alt='Retrato de Javier Mamani'
          width={112}
          height={112}
        />
        <h1 className='rise'>Hola, soy Javier. Desarrollo software</h1>
        <p className='rise'>
          Soy ingeniero full stack en Arica, Chile. Hago productos web y apps
          móviles, desde la idea hasta que la gente los usa.
        </p>
        <div className='hero-actions rise'>
          <a className='pill' href='#experiencia'>
            Ver mi trabajo
          </a>
          <a className='pill pill-light' href='#contacto'>
            Contactarme
          </a>
          <a className='pill pill-light' href={contact.cv} download>
            Descargar CV
          </a>
        </div>
      </div>
      <div className='fan' ref={fan}>
        {FAN.map(({ cover, x, rotate, y }, i) => (
          <a
            key={cover.img}
            className='fan-card'
            href={`#${cover.target}`}
            aria-label={`Ir a ${cover.name} en Experiencia`}
            onClick={(e) => {
              e.preventDefault();
              goToCard(cover.target);
            }}
            style={{
              '--x': x,
              '--r': `${rotate}deg`,
              '--y': `${y}px`,
              '--i': i,
            }}
          >
            <img src={cover.img} alt='' />
          </a>
        ))}
      </div>
      <Deck />
    </section>
  );
}

export default Hero;
