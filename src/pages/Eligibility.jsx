import { useEffect, useRef } from 'react'
import { FaCheckCircle, FaFileAlt, FaHandshake, FaQuestionCircle, FaPhone, FaEnvelope, FaClipboardList, FaUserCheck, FaMapMarkerAlt, FaCalendarCheck } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { HiSparkles } from 'react-icons/hi'
import './PageStyles.css'
import './Eligibility.css'

const Eligibility = () => {
  const revealRefs = useRef([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
          }
        })
      },
      { threshold: 0.1 }
    )

    revealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => {
      revealRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref)
      })
    }
  }, [])

  const addToRefs = (el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el)
    }
  }

  const eligibilityCriteria = [
    {
      title: 'Age Requirements',
      description: 'Services are available to individuals who meet age-specific eligibility criteria.',
      icon: <FaUserCheck />,
      color: 'purple'
    },
    {
      title: 'Residency',
      description: 'Must be a resident of the service area we cover.',
      icon: <FaMapMarkerAlt />,
      color: 'green'
    },
    {
      title: 'Need Assessment',
      description: 'An assessment will be conducted to determine specific care needs and service eligibility.',
      icon: <FaClipboardList />,
      color: 'purple'
    },
    {
      title: 'Documentation',
      description: 'Certain documentation may be required to verify eligibility and need for services.',
      icon: <FaFileAlt />,
      color: 'green'
    }
  ]

  const referralProcess = [
    {
      step: 1,
      title: 'Initial Contact',
      description: 'Reach out to us via phone, email, or our contact form to begin the process.',
      icon: <FaPhone />
    },
    {
      step: 2,
      title: 'Assessment',
      description: 'We will conduct a comprehensive assessment to understand your needs and eligibility.',
      icon: <FaClipboardList />
    },
    {
      step: 3,
      title: 'Service Planning',
      description: 'Together, we will develop a personalized care plan tailored to your specific requirements.',
      icon: <FaCalendarCheck />
    },
    {
      step: 4,
      title: 'Service Delivery',
      description: 'Once approved, services will begin according to your personalized care plan.',
      icon: <FaCheckCircle />
    }
  ]

  return (
    <div className="page eligibility-page">
      <div className="page-header">
        <div className="container">
          <div className="header-icon float">
            <FaClipboardList />
          </div>
          <h1>Eligibility & Referrals</h1>
          <p className="page-subtitle">Understanding eligibility requirements and the referral process</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {/* Intro Section */}
          <section className="content-section eligibility-intro reveal" ref={addToRefs}>
            <div className="intro-content">
              <HiSparkles className="intro-icon" />
              <h2>Eligibility Criteria</h2>
              <p>
                To ensure we can provide the best possible care, we have established eligibility 
                criteria that help us understand your needs and determine the most appropriate 
                services for you or your loved one.
              </p>
            </div>
          </section>

          {/* Eligibility Cards Grid */}
          <section className="content-section eligibility-cards-section">
            <div className="eligibility-grid">
              {eligibilityCriteria.map((item, index) => (
                <div 
                  key={index} 
                  className={`eligibility-card reveal neu-card-${item.color}`}
                  ref={addToRefs}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`eligibility-icon-wrapper ${item.color}`}>
                    {item.icon}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="card-decoration"></div>
                </div>
              ))}
            </div>
          </section>

          {/* Help Section */}
          <section className="content-section help-section reveal" ref={addToRefs}>
            <div className="help-card">
              <div className="help-icon-wrapper">
                <FaQuestionCircle />
              </div>
              <div className="help-content">
                <h2>Not Sure if You're Eligible?</h2>
                <p>
                  Don't worry! Our team is here to help you understand the eligibility requirements 
                  and guide you through the process. Contact us today for a free consultation.
                </p>
                <Link to="/contact" className="btn btn-primary">
                  <FaEnvelope className="btn-icon-left" />
                  <span>Contact Us for More Information</span>
                </Link>
              </div>
            </div>
          </section>

          {/* Referral Process Section */}
          <section className="content-section referral-section">
            <div className="section-header reveal" ref={addToRefs}>
              <HiSparkles className="section-header-icon" />
              <h2>Referral Process</h2>
              <p>
                We accept referrals from various sources including individuals, family members, 
                healthcare providers, and community organizations. Our referral process is designed 
                to be straightforward and supportive.
              </p>
            </div>

            <div className="referral-steps">
              {referralProcess.map((step, index) => (
                <div 
                  key={index} 
                  className="referral-step reveal"
                  ref={addToRefs}
                  style={{ animationDelay: `${index * 0.15}s` }}
                >
                  <div className="step-number-wrapper">
                    <div className="step-number">{step.step}</div>
                    <div className="step-icon">{step.icon}</div>
                    {index < referralProcess.length - 1 && (
                      <div className="step-connector"></div>
                    )}
                  </div>
                  <div className="step-content">
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* How to Make Referral */}
          <section className="content-section referral-info-section reveal" ref={addToRefs}>
            <div className="referral-info-card">
              <div className="referral-info-icon">
                <FaHandshake />
              </div>
              <div className="referral-info-content">
                <h3>How to Make a Referral</h3>
                <p>
                  Referrals can be made by calling our office, sending an email, or filling out 
                  our contact form. Our intake team will guide you through the process and answer 
                  any questions you may have.
                </p>
                <p>
                  We understand that seeking care services can be overwhelming, and we're committed 
                  to making the process as smooth and supportive as possible.
                </p>
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="content-section cta-section-eligibility reveal" ref={addToRefs}>
            <div className="cta-card">
              <h2>Ready to Get Started?</h2>
              <p>Contact us today to begin the eligibility and referral process.</p>
              <div className="cta-buttons-eligibility">
                <Link to="/contact" className="btn btn-primary">
                  <FaEnvelope className="btn-icon-left" />
                  <span>Contact Us Now</span>
                </Link>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Eligibility
