import { useEffect, useRef } from 'react'
import {
  FaBriefcase,
  FaCheckCircle,
  FaEnvelope,
  FaHandshake,
  FaHeart,
  FaUsers
} from 'react-icons/fa'
import { Link } from 'react-router-dom'
import './PageStyles.css'
import './Eligibility.css'

const collaborationGroups = [
  {
    title: 'Clinical & Therapy Partners',
    items: [
      'Occupational Therapists (OTs)',
      'Speech-Language Pathologists (SLPs)',
      'Physical Therapists (PTs)',
      'Board Certified Behavior Analysts (BCBAs)',
      'Psychologists, Social Workers, and Professional Counselors'
    ]
  },
  {
    title: 'Education & Health Partners',
    items: [
      'Special Education Teachers and IEP Advocates',
      'Healthcare Providers',
      'Universities and Researchers',
      'Schools, Libraries, and Faith Communities'
    ]
  },
  {
    title: 'Community & Support Partners',
    items: [
      'Businesses, Foundations, and Corporate Sponsors',
      'Community Organizations',
      'Volunteers and Individuals'
    ]
  }
]

const involvementWays = [
  'Partnering on community initiatives',
  'Sharing your professional expertise or services',
  'Leading workshops or educational programs',
  'Sponsoring programs or events',
  'Volunteering your time and talents',
  'Donating equipment, materials, or other needed resources',
  'Making a financial contribution',
  'Connecting us with new opportunities and community partners'
]

const workAreas = [
  'Therapy Services (Occupational, Speech, Physical, and Mental Health)',
  'Behavioral Health and Applied Behavior Analysis (BCBAs and related professionals)',
  'Education and Family Support (Special Education, IEP Advocacy, Training)',
  'Direct Support and Respite Services',
  'Clinical Supervision and Program Coordination',
  'Administrative, Operations, and Community Engagement',
  'Consulting, Training, and Research'
]

const cards = [
  {
    title: 'Partner',
    description: 'Collaborate on community initiatives and inclusive programs.',
    icon: <FaHandshake />,
    color: 'purple',
    link: '#collaboration',
    buttonText: 'View Partnership Options'
  },
  {
    title: 'Volunteer',
    description: 'Share your time, talent, and care at events and programs.',
    icon: <FaUsers />,
    color: 'green',
    link: '#involvement',
    buttonText: 'Explore Opportunities'
  },
  {
    title: 'Support',
    description: 'Sponsor programs, donate resources, or make a financial contribution.',
    icon: <FaHeart />,
    color: 'purple',
    link: '#involvement',
    buttonText: 'Ways to Support'
  },
  {
    title: 'Work With Us',
    description: 'Express interest in future employment, consulting, or contractor opportunities.',
    icon: <FaBriefcase />,
    color: 'green',
    link: '#work-with-us',
    buttonText: 'View Openings'
  }
]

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

  return (
    <div className="page eligibility-page">
      <div className="page-content">
        <div className="container">
          <section className="content-section">
            <h1 className="page-title">Get Involved & Partner With Us</h1>
            <p className="page-subtitle-text">Building an ecosystem of support.</p>
          </section>

          <section className="content-section help-section reveal" ref={addToRefs}>
            <div className="help-card">
              <div className="help-icon-wrapper">
                <FaUsers />
              </div>
              <div className="help-content">
                <h2>Creating Inclusive Communities Takes All of Us</h2>
                <p>
                  BeeZee Cares brings together individuals, families, professionals, businesses, educational
                  institutions, and community organizations to expand opportunities for people with disabilities
                  and their families.
                </p>
                <p>
                  Through collaborative relationships, we are building an ecosystem of support that promotes
                  learning, independence, inclusion, and lifelong well-being.
                </p>
              </div>
            </div>
          </section>

          <section className="content-section eligibility-cards-section">
            <div className="eligibility-grid">
              {cards.map((item, index) => (
                <div
                  key={item.title}
                  className={`eligibility-card reveal neu-card-${item.color}`}
                  ref={addToRefs}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`eligibility-icon-wrapper ${item.color}`}>
                    {item.icon}
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <a href={item.link} className="eligibility-card-link">
                    {item.buttonText}
                  </a>
                  <div className="card-decoration"></div>
                </div>
              ))}
            </div>
          </section>

          <section className="content-section referral-section" id="collaboration">
            <div className="section-header reveal" ref={addToRefs}>
              <h2>We Welcome Collaboration With</h2>
              <p>
                Families, therapists, educators, healthcare providers, behavioral and mental health professionals,
                advocates, and community partners all help strengthen the support system.
              </p>
            </div>

            <div className="collaboration-groups">
              {collaborationGroups.map((group) => (
                <div
                  key={group.title}
                  className="collaboration-group reveal"
                  ref={addToRefs}
                >
                  <div className="collaboration-group-header">
                    <FaHandshake className="collaboration-icon" />
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="collaboration-list">
                    {group.items.map((item) => (
                      <li key={item}>
                        <FaCheckCircle className="list-icon-static" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="content-section referral-info-section reveal" ref={addToRefs} id="involvement">
            <div className="referral-info-card">
              <div className="referral-info-icon">
                <FaHeart />
              </div>
              <div className="referral-info-content">
                <h3>Ways to Get Involved</h3>
                <p>You can support BeeZee Cares by:</p>
                <ul className="involvement-list">
                  {involvementWays.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="list-icon-static" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="sensory-cta">
                  Looking for sensory-friendly play and recreation?{' '}
                  <a
                    href="https://beezeesensory.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contextual-link"
                  >
                    Explore BeeZee Sensory Gym →
                  </a>
                </p>
              </div>
            </div>
          </section>

          <section className="content-section referral-info-section reveal" ref={addToRefs} id="work-with-us">
            <div className="referral-info-card">
              <div className="referral-info-icon">
                <FaBriefcase />
              </div>
              <div className="referral-info-content">
                <h3>Work With Us</h3>
                <p>
                  Join a team dedicated to strengthening families, promoting inclusion, and expanding
                  opportunities for individuals with disabilities. As BeeZee Cares grows, we welcome interest
                  from compassionate, mission-driven professionals, service providers, and community leaders.
                </p>
                <ul className="involvement-list">
                  {workAreas.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="list-icon-static" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="content-section cta-section-eligibility reveal" ref={addToRefs}>
            <div className="cta-card">
              <h2>Together, We Can Create Lasting Opportunities</h2>
              <p>
                Partner with us, volunteer, support our mission, or express your interest in future opportunities.
              </p>
              <div className="cta-buttons-eligibility">
                <Link to="/contact" className="btn btn-primary">
                  <FaEnvelope className="btn-icon-left" />
                  <span>Partner With Us</span>
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  <FaEnvelope className="btn-icon-left" />
                  <span>Express Your Interest</span>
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
