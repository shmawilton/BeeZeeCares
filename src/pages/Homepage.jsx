import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { FaArrowRight, FaCheckCircle, FaConciergeBell, FaEnvelope, FaClipboardCheck } from 'react-icons/fa'
import { GiHealthNormal } from 'react-icons/gi'
import { HiSparkles } from 'react-icons/hi'
import './Homepage.css'

const Homepage = () => {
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

  return (
    <div className="homepage">
      {/* Animated Background Elements */}
      <div className="animated-bg">
        <div className="floating-shape shape-1"></div>
        <div className="floating-shape shape-2"></div>
        <div className="floating-shape shape-3"></div>
      </div>

      {/* Hero Banner Section */}
      <section className="hero-banner">
        <div className="banner-overlay">
          <div className="banner-content fade-in-up">
            <div className="hero-icon float">
              <GiHealthNormal />
            </div>
            <h1>BeeZee Cares Inc.</h1>
            <p className="banner-subtitle">Autism Waiver Services | Individualized, Ethical, Community-Based Support</p>
            <div className="banner-buttons">
              <Link to="/services" className="btn btn-primary">
                <FaConciergeBell className="btn-icon-left" />
                <span>Our Services</span>
                <FaArrowRight className="btn-icon-right" />
              </Link>
              <Link to="/contact" className="btn-icon-only neu-btn-contact" title="Get in Touch">
                <FaEnvelope />
              </Link>
            </div>
          </div>
        </div>
        <img 
          src="/Details/Copy of BeeZee Cares Banner.png" 
          alt="BeeZee Cares Banner"
          className="banner-image"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
      </section>

      {/* Intro Section */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-content reveal" ref={addToRefs}>
            <p>
              BeeZee Cares Inc. is a Maryland-based provider dedicated to delivering high-quality 
              Individualized Intensive Support Services (IISS) and Respite to children and youth enrolled 
              in the Maryland Autism Waiver.
            </p>
            <p>
              Our organization was founded by licensed and doctoral-trained professionals with extensive 
              experience in behavioral health, social work, program management, and family-centered care. 
              BeeZee Cares exists to ensure individuals and families receive consistent, safe, and 
              developmentally appropriate supports that enhance independence, stability, and quality of life.
            </p>
            <p>
              Services are delivered in accordance with COMAR 10.09.56 and all applicable Maryland Medicaid 
              Autism Waiver requirements.
            </p>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview">
        <div className="container">
          <h2 className="section-title reveal" ref={addToRefs}>Autism Waiver Services Offered</h2>
          <div className="services-grid">
            <div className="service-preview-card service-card-iiss reveal" ref={addToRefs}>
              <div className="service-icon-wrapper">
                <FaCheckCircle className="service-icon" />
              </div>
              <h3>Individualized Intensive Support Services (IISS)</h3>
              <p>
                IISS services are designed to support individuals who require intensive, structured assistance 
                to address behavioral, emotional, or functional needs that impact daily living.
              </p>
            </div>
            <div className="service-preview-card service-card-respite reveal" ref={addToRefs}>
              <div className="service-icon-wrapper">
                <GiHealthNormal className="service-icon" />
              </div>
              <h3>Respite Services</h3>
              <p>
                Respite services provide temporary relief to caregivers while ensuring the individual receives 
                safe, appropriate, and engaging care.
              </p>
            </div>
          </div>
          <div className="text-center">
            <Link to="/services" className="btn btn-primary btn-animated">
              <FaConciergeBell className="btn-icon-left" />
              <span>View All Services</span>
              <FaArrowRight className="btn-icon-right" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}

export default Homepage
