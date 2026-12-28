import { useEffect, useRef } from 'react';
import PropTypes from 'prop-types';

function Modal({ title, onClose, children }) {
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => element.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      className='modal'
      aria-label={title}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) onClose();
      }}
    >
      <div className='modal-box'>
        <div className='modal-head'>
          <h2>{title}</h2>
          <button type='button' className='pill-small' onClick={onClose}>
            Cerrar
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

Modal.propTypes = {
  title: PropTypes.string.isRequired,
  onClose: PropTypes.func.isRequired,
  children: PropTypes.node.isRequired,
};

export default Modal;
