import { MdPhoneInTalk } from 'react-icons/md'
import './CallButton.css'

const CallButton = () => {
  return (
    <a
      href="tel:4436301593"
      className="call-button"
      aria-label="Call BeeZee Cares"
    >
      <MdPhoneInTalk className="call-icon" />
    </a>
  )
}

export default CallButton
