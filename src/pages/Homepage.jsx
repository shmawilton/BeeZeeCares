import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
  FaArrowRight,
  FaCheckCircle,
  FaConciergeBell,
  FaEnvelope,
  FaHandshake,
  FaHeart,
  FaUsers
} from 'react-icons/fa'
import './Homepage.css'

const programHighlights = [
  {
    title: 'Maryland Autism Waiver Services',
    description:
      'BeeZee Cares is currently in the process of becoming an approved provider for the Maryland Autism Waiver.',
    icon: <FaCheckCircle />,
    color: 'purple',
    link: '/services'
  },
  {
    title: 'Inclusive Community Programs',
    description:
      'We offer educational workshops, caregiver support, inclusive recreation, adaptive programming, and community events.',
    icon: <FaUsers />,
    color: 'green',
    link: '/services'
  },
  {
    title: 'Partnerships That Expand Access',
    description:
      'We collaborate with families, professionals, organizations, and community partners to create opportunities for belonging.',
    icon: <FaHandshake />,
    color: 'purple',
    link: '/eligibility'
  }
]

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
      <section className="hero-banner">
        <img
          src="/Details/Copy of BeeZee Cares Banner.png"
          alt="BeeZee Cares — supporting independence, strengthening families, and building inclusive communities"
          className="banner-image"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
      </section>

      <section className="hero-copy-section">
        <div className="container">
          <div className="hero-copy reveal" ref={addToRefs}>
            <p className="eyebrow">BeeZee Cares Inc.</p>
            <h1>Supporting Independence. Strengthening Families. Building Inclusive Communities.</h1>
            <p>
              BeeZee Cares is a Maryland nonprofit dedicated to empowering individuals with disabilities,
              strengthening families, and creating more inclusive communities through person-centered services,
              education, community partnerships, and inclusive programs.
            </p>
            <p>
              Founded by licensed and doctoral-trained professionals, we work alongside individuals, families,
              caregivers, and community partners to create opportunities for learning, growth, connection, and
              belonging.
            </p>
            <p>We connect people, organizations, and expertise to improve lives for all people.</p>
            <div className="hero-actions">
              <Link to="/services" className="btn btn-primary">
                <FaConciergeBell className="btn-icon-left" />
                <span>Explore Our Programs</span>
                <FaArrowRight className="btn-icon-right" />
              </Link>
              <Link to="/eligibility" className="btn btn-secondary">
                <FaHandshake className="btn-icon-left" />
                <span>Partner With Us</span>
              </Link>
              <Link to="/contact" className="btn btn-white">
                <FaEnvelope className="btn-icon-left" />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="container">
          <div className="intro-content reveal" ref={addToRefs}>
            <div className="intro-icon">
              <FaHeart />
            </div>
            <h2>Our Mission</h2>
            <p>
              BeeZee Cares empowers individuals, strengthens families, and builds inclusive communities by
              providing person-centered services, education, advocacy, and community partnerships that promote
              health, independence, dignity, and lifelong well-being.
            </p>
            <p>
              We place particular emphasis on supporting individuals with autism spectrum disorder, intellectual
              and developmental disabilities, neurodevelopmental disabilities, behavioral health conditions,
              physical disabilities, and other support needs.
            </p>
          </div>
        </div>
      </section>

      <section className="services-preview">
        <div className="container">
          <h2 className="section-title reveal" ref={addToRefs}>Programs & Services</h2>
          <p className="section-subtitle reveal" ref={addToRefs}>
            Person-centered services, educational opportunities, inclusive community programs, and strategic
            partnerships that support individuals with disabilities, their families, and the broader community.
          </p>
          <div className="services-grid">
            {programHighlights.map((item) => (
              <Link
                key={item.title}
                to={item.link}
                className="service-preview-card-link"
                aria-label={`Learn more about ${item.title}`}
              >
                <div className={`service-preview-card service-card-${item.color} reveal`} ref={addToRefs}>
                  <div className="service-icon-wrapper">
                    <span className="service-icon">{item.icon}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="btn btn-primary btn-animated">
              <FaConciergeBell className="btn-icon-left" />
              <span>Learn More About Programs</span>
              <FaArrowRight className="btn-icon-right" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Homepage
