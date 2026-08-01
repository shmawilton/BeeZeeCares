import { useState } from 'react'
import {
  FaCheckCircle,
  FaClock,
  FaComment,
  FaEnvelope,
  FaInfoCircle,
  FaPaperPlane,
  FaPhone,
  FaUser
} from 'react-icons/fa'
import './PageStyles.css'
import './ContactUs.css'

const contactReasons = [
  'Autism Waiver Services',
  'BeeZee Sensory Gym',
  'Therapy Services',
  'Family or Caregiver Support',
  'Community Partnership',
  'Employment or Career Opportunities',
  'Volunteer Opportunities',
  'Training or Educational Programs',
  'Sponsorships or Organizational Support',
  'General Inquiry'
]

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  reason: '',
  message: '',
  preferredContact: '',
  consent: false
}

const ContactUs = () => {
  const [formData, setFormData] = useState(initialFormData)
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { checked, name, type, value } = e.target

    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    })
  }

  const handleFocus = (field) => {
    setFocused(field)
  }

  const handleBlur = () => {
    setFocused('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      // Check if online
      if (!navigator.onLine) {
        throw new Error('No internet connection')
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => {
          setSubmitted(false)
          setFormData(initialFormData)
        }, 4000)
      } else {
        setError('Failed to send message. Please try again.')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      if (error.message === 'No internet connection' || !navigator.onLine) {
        setError('Please check your internet connection and try again.')
      } else {
        setError('Failed to send message. Please check your internet connection and try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page contact-page">
      <div className="page-header">
        <div className="container">
          <h1>Contact Us</h1>
          <p className="page-subtitle">We Would Love to Hear From You</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          <div className="contact-intro">
            <p>
              Whether you're looking for services, interested in partnering with us, exploring employment
              opportunities, or simply want to learn more about BeeZee Cares, we're here to help.
            </p>
          </div>

          <div className="contact-layout">
            <div className="contact-info-section">
              <div className="contact-info-cards">
                <div className="contact-info-card reveal">
                  <div className="contact-icon green">
                    <FaPhone aria-hidden="true" />
                  </div>
                  <div>
                    <h3>Phone</h3>
                    <p>(443) 630-1593</p>
                  </div>
                  <div className="card-glow"></div>
                </div>

                <div className="contact-info-card reveal">
                  <div className="contact-icon purple">
                    <FaEnvelope aria-hidden="true" />
                  </div>
                  <div>
                    <h3>Email</h3>
                    <p>hello@beezeecares.com</p>
                  </div>
                  <div className="card-glow"></div>
                </div>

                <div className="contact-info-card reveal">
                  <div className="contact-icon purple">
                    <FaClock aria-hidden="true" />
                  </div>
                  <div>
                    <h3>Response Time</h3>
                    <p>We strive to respond to all inquiries within 2-3 business days.</p>
                  </div>
                  <div className="card-glow"></div>
                </div>
              </div>

              <div className="privacy-note-card">
                <FaInfoCircle className="privacy-note-icon" aria-hidden="true" />
                <div>
                  <h3>Before You Submit</h3>
                  <p>
                    To help protect your privacy, please do not include confidential medical information,
                    behavioral health information, financial information, Social Security numbers, insurance
                    information, or other personally identifiable information when submitting a general inquiry
                    through this website.
                  </p>
                </div>
              </div>
            </div>

            <div className="contact-form-section">
              <div className="form-header">
                <div className="form-icon-wrapper">
                  <FaPaperPlane />
                </div>
                <h2>How Can We Help You?</h2>
              </div>

              {submitted ? (
                <div className="success-message">
                  <div className="success-icon-wrapper">
                    <FaCheckCircle />
                  </div>
                  <h3>Message Sent!</h3>
                  <p>Thank you. A member of our team will contact you directly if additional information is needed.</p>
                  <div className="success-particles">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              ) : (
                <>
                  {error && (
                    <div className="error-message" role="alert" aria-live="polite">
                      <p>{error}</p>
                    </div>
                  )}
                  
                  {loading && (
                    <div className="loading-overlay" aria-live="polite" aria-busy="true">
                      <div className="loading-spinner" aria-hidden="true"></div>
                      <p>Sending your message...</p>
                    </div>
                  )}
                  
                  <form onSubmit={handleSubmit} className={`contact-form ${loading ? 'form-disabled' : ''}`} aria-label="Contact form">
                  <div className="form-group">
                    <div className={`input-wrapper ${focused === 'name' ? 'focused' : ''} ${formData.name ? 'filled' : ''}`}>
                      <FaUser className="input-icon" aria-hidden="true" />
                      <label htmlFor="name">Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => handleFocus('name')}
                        onBlur={handleBlur}
                        required
                        aria-required="true"
                        placeholder="Enter your name"
                      />
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className={`input-wrapper ${focused === 'email' ? 'focused' : ''} ${formData.email ? 'filled' : ''}`}>
                      <FaEnvelope className="input-icon" aria-hidden="true" />
                      <label htmlFor="email">Email *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => handleFocus('email')}
                        onBlur={handleBlur}
                        required
                        aria-required="true"
                        placeholder="Enter your email"
                      />
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className={`input-wrapper ${focused === 'phone' ? 'focused' : ''} ${formData.phone ? 'filled' : ''}`}>
                      <FaPhone className="input-icon" aria-hidden="true" />
                      <label htmlFor="phone">Phone (optional)</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        onFocus={() => handleFocus('phone')}
                        onBlur={handleBlur}
                        placeholder="Enter your phone number"
                      />
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className={`input-wrapper select-wrapper ${focused === 'reason' ? 'focused' : ''} ${formData.reason ? 'filled' : ''}`}>
                      <FaComment className="input-icon" aria-hidden="true" />
                      <label htmlFor="reason">Reason for Contact *</label>
                      <select
                        id="reason"
                        name="reason"
                        value={formData.reason}
                        onChange={handleChange}
                        onFocus={() => handleFocus('reason')}
                        onBlur={handleBlur}
                        required
                        aria-required="true"
                      >
                        <option value="">Select a reason</option>
                        {contactReasons.map((reason) => (
                          <option key={reason} value={reason}>{reason}</option>
                        ))}
                      </select>
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className={`input-wrapper textarea-wrapper ${focused === 'message' ? 'focused' : ''} ${formData.message ? 'filled' : ''}`}>
                      <FaComment className="input-icon" aria-hidden="true" />
                      <label htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => handleFocus('message')}
                        onBlur={handleBlur}
                        required
                        aria-required="true"
                        rows="6"
                        placeholder="Tell us how we can help you..."
                      />
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <fieldset className="form-choice-group" aria-labelledby="preferred-contact-label">
                    <legend id="preferred-contact-label" className="choice-group-label">
                      Preferred Method of Contact *
                    </legend>
                    <div className="choice-options">
                      <label className="choice-option">
                        <input
                          type="radio"
                          name="preferredContact"
                          value="Email"
                          checked={formData.preferredContact === 'Email'}
                          onChange={handleChange}
                          required
                          aria-required="true"
                        />
                        <span>Email</span>
                      </label>
                      <label className="choice-option">
                        <input
                          type="radio"
                          name="preferredContact"
                          value="Phone"
                          checked={formData.preferredContact === 'Phone'}
                          onChange={handleChange}
                        />
                        <span>Phone</span>
                      </label>
                    </div>
                  </fieldset>

                  <label className="consent-checkbox">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={formData.consent}
                      onChange={handleChange}
                      required
                      aria-required="true"
                    />
                    <span>
                      I understand that this form should not be used to submit confidential or sensitive personal information.
                    </span>
                  </label>

                  <button type="submit" className="btn btn-primary btn-submit btn-full" disabled={loading}>
                    <span>{loading ? 'Sending...' : 'Send Message'}</span>
                    <FaPaperPlane className="btn-icon" />
                    <div className="btn-ripple"></div>
                  </button>
                </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
