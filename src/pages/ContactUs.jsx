import { useState } from 'react'
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaPaperPlane, FaUser, FaComment, FaCheckCircle } from 'react-icons/fa'
import './PageStyles.css'
import './ContactUs.css'

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleFocus = (field) => {
    setFocused(field)
  }

  const handleBlur = () => {
    setFocused('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
      })
    }, 4000)
  }

  return (
    <div className="page contact-page">
      <div className="page-header">
        <div className="container">
          <div className="header-icon float">
            <FaEnvelope />
          </div>
          <h1>Contact Us</h1>
          <p className="page-subtitle">BeeZee Cares Inc. - Maryland Autism Waiver Provider</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          <div className="contact-layout">
            <div className="contact-info-section">
              <div className="contact-info-cards">
                <div className="contact-info-card reveal">
                  <div className="contact-icon green">
                    <FaPhone />
                  </div>
                  <div>
                    <h3>Phone</h3>
                    <p>443-630-1593</p>
                  </div>
                  <div className="card-glow"></div>
                </div>

                <div className="contact-info-card reveal">
                  <div className="contact-icon purple">
                    <FaEnvelope />
                  </div>
                  <div>
                    <h3>Email</h3>
                    <p>info@beezeecares.org</p>
                  </div>
                  <div className="card-glow"></div>
                </div>
              </div>
            </div>

            <div className="contact-form-section">
              <div className="form-header">
                <div className="form-icon-wrapper">
                  <FaPaperPlane />
                </div>
                <h2>Send us a Message</h2>
              </div>
              
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon-wrapper">
                    <FaCheckCircle />
                  </div>
                  <h3>Message Sent!</h3>
                  <p>Thank you! Your message has been sent successfully. We'll get back to you soon.</p>
                  <div className="success-particles">
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <div className={`input-wrapper ${focused === 'name' ? 'focused' : ''} ${formData.name ? 'filled' : ''}`}>
                      <FaUser className="input-icon" />
                      <label htmlFor="name">Full Name *</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        onFocus={() => handleFocus('name')}
                        onBlur={handleBlur}
                        required
                        placeholder="Enter your full name"
                      />
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className={`input-wrapper ${focused === 'email' ? 'focused' : ''} ${formData.email ? 'filled' : ''}`}>
                      <FaEnvelope className="input-icon" />
                      <label htmlFor="email">Email Address *</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onFocus={() => handleFocus('email')}
                        onBlur={handleBlur}
                        required
                        placeholder="Enter your email"
                      />
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className={`input-wrapper ${focused === 'phone' ? 'focused' : ''} ${formData.phone ? 'filled' : ''}`}>
                      <FaPhone className="input-icon" />
                      <label htmlFor="phone">Phone Number</label>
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
                    <div className={`input-wrapper ${focused === 'subject' ? 'focused' : ''} ${formData.subject ? 'filled' : ''}`}>
                      <FaComment className="input-icon" />
                      <label htmlFor="subject">Subject *</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onFocus={() => handleFocus('subject')}
                        onBlur={handleBlur}
                        required
                        placeholder="What is this regarding?"
                      />
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className={`input-wrapper textarea-wrapper ${focused === 'message' ? 'focused' : ''} ${formData.message ? 'filled' : ''}`}>
                      <FaComment className="input-icon" />
                      <label htmlFor="message">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        onFocus={() => handleFocus('message')}
                        onBlur={handleBlur}
                        required
                        rows="6"
                        placeholder="Tell us how we can help you..."
                      />
                      <div className="input-line"></div>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-submit btn-full">
                    <span>Send Message</span>
                    <FaPaperPlane className="btn-icon" />
                    <div className="btn-ripple"></div>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ContactUs
