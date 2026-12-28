import { useEffect, useRef, useState } from 'react';
import { covers } from '../helpers/constants';
import { goToCard } from '../helpers/useStickyStack';

// Lugar de cada tarjeta del mazo, de la primera a la última: x, y, giro y escala.
const PLACES = [
  [0, 0, -2, 1],
  [15, 12, 4, 0.97],
  [-13, 20, -6, 0.94],
  [6, 28, 2, 0.91],
];
const SWIPE = 56;
const TAP = 8;

/** Capturas que se pasan con el dedo. Solo se muestra en teléfonos. */
function Deck() {
  const [top, setTop] = useState(0);
  const [drag, setDrag] = useState(null);
  const [leaving, setLeaving] = useState(0);
  const startX = useRef(null);
  const timer = useRef();

  useEffect(() => () => clearTimeout(timer.current), []);

  const next = (direction) => {
    if (leaving) return;
    setDrag(null);
    setLeaving(direction);
    timer.current = setTimeout(() => {
      setTop((t) => (t + 1) % covers.length);
      setLeaving(0);
    }, 230);
  };

  const handleDown = (e) => {
    if (leaving) return;
    startX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const handleMove = (e) => {
    if (startX.current !== null) setDrag(e.clientX - startX.current);
  };
  const handleUp = (e) => {
    if (startX.current === null) return;
    const moved = e.clientX - startX.current;
    startX.current = null;
    if (Math.abs(moved) > SWIPE) next(Math.sign(moved));
    else {
      setDrag(null);
      if (Math.abs(moved) < TAP) goToCard(covers[top].target);
    }
  };
  const handleCancel = () => {
    startX.current = null;
    setDrag(null);
  };

  return (
    <div className='deck'>
      <div
        className='deck-cards'
        onPointerDown={handleDown}
        onPointerMove={handleMove}
        onPointerUp={handleUp}
        onPointerCancel={handleCancel}
      >
        {covers.map((cover, i) => {
          const place = (i - top + covers.length) % covers.length;
          const [x, y, rotate, scale] = PLACES[place];
          const moved = place === 0 ? (leaving ? leaving * 400 : drag ?? 0) : 0;
          return (
            <img
              key={cover.img}
              src={cover.img}
              alt={place === 0 ? `Captura de ${cover.name}` : ''}
              draggable={false}
              style={{
                zIndex: covers.length - place,
                transform: `translate(${x + moved}px, ${y}px) rotate(${
                  rotate + moved * 0.04
                }deg) scale(${scale})`,
                transition: drag === null ? undefined : 'none',
              }}
            />
          );
        })}
      </div>
      <div className='deck-bar'>
        <a
          className='text-link'
          href={`#${covers[top].target}`}
          aria-live='polite'
          onClick={(e) => {
            e.preventDefault();
            goToCard(covers[top].target);
          }}
        >
          {covers[top].name}
        </a>
        <button
          type='button'
          className='pill-small'
          aria-label='Ver la siguiente captura'
          onClick={() => next(-1)}
        >
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default Deck;
