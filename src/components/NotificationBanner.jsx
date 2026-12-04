import { FaInfoCircle } from 'react-icons/fa'
import './NotificationBanner.css'

const NotificationBanner = () => (
  <aside className="notification-banner" aria-label="About BeeZee Cares">
    <a
      href="https://beezeesensory.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="notification-banner-link"
    >
      <span className="notification-banner-icon" aria-hidden="true">
        <FaInfoCircle />
      </span>
      <span className="notification-banner-copy">
        <strong>Our family connection</strong>
        <span>
          Born from the vision and experiences of the founders of BeeZee Sensory Gym,
          {' '}BeeZee Cares is an independent nonprofit organization committed to
          expanding access, advancing disability inclusion, and supporting individuals
          with disabilities and their families.
        </span>
      </span>
      <span className="notification-banner-arrow" aria-hidden="true">→</span>
    </a>
  </aside>
)

export default NotificationBanner
