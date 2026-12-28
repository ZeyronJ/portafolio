import { useEffect } from 'react';

// Espacio arriba de la primera tarjeta, desfase entre tarjetas y margen inferior.
const spacing = () => (window.innerWidth < 700 ? [76, 8, 12] : [20, 12, 20]);

/**
 * Baja hasta una tarjeta de la pila. Un ancla normal no sirve: una tarjeta ya
 * fijada informa el lugar donde está pegada y no el que ocupa en la página.
 */
export function goToCard(id) {
  const card = document.getElementById(id);
  const list = card.parentElement;
  const index = [...list.children].indexOf(card);
  const gap = parseFloat(getComputedStyle(list).rowGap);
  const place =
    list.getBoundingClientRect().top +
    window.scrollY +
    index * (card.offsetHeight + gap);
  const top = Math.max(parseFloat(card.style.top), spacing()[0]);
  window.scrollTo({ top: place - top });
  card.focus({ preventScroll: true });
}

/**
 * Apila las tarjetas de una lista al bajar. Si una es más alta que la ventana,
 * se fija recién cuando se vio completa, para que la siguiente no tape su final.
 */
export function useStickyStack(ref) {
  useEffect(() => {
    const list = ref.current;
    const fit = () => {
      const [base, step, margin] = spacing();
      [...list.children].forEach((card, i) => {
        const room = window.innerHeight - card.offsetHeight - margin;
        card.style.top = `${Math.min(base, room) + i * step}px`;
      });
    };
    const observer = new ResizeObserver(fit);
    observer.observe(list);
    window.addEventListener('resize', fit);
    fit();
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', fit);
    };
  }, [ref]);
}
