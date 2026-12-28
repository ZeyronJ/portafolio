import ImageGallery from 'react-image-gallery';
import 'react-image-gallery/styles/css/image-gallery.css';
import PropTypes from 'prop-types';
import Modal from './Modal';

function ExperienceDetail({ experience, onClose }) {
  const { name, role, dates, link, images } = experience;
  const links = experience.links ?? (link ? [link] : []);

  return (
    <Modal title={name} onClose={onClose}>
      <div className='detail'>
        <p className='detail-role'>
          {role}
          <br />
          {dates}
        </p>
        <p>{experience.descriptionMain}</p>
        {experience.descriptionNeeds}
        <ul className='tags' aria-label='Tecnologías'>
          {experience.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
        {links.length > 0 && (
          <div className='card-actions'>
            {links.map(({ href, label }) => (
              <a
                key={href}
                className='text-link'
                href={href}
                target='_blank'
                rel='noopener noreferrer'
              >
                {label}
              </a>
            ))}
          </div>
        )}
        {images.length > 0 && (
          <ImageGallery items={images} showPlayButton={false} lazyLoad />
        )}
      </div>
    </Modal>
  );
}

ExperienceDetail.propTypes = {
  experience: PropTypes.object.isRequired,
  onClose: PropTypes.func.isRequired,
};

export default ExperienceDetail;
