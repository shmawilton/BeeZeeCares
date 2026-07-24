import { useEffect, useRef } from 'react'
import {
  FaAward,
  FaCheckCircle,
  FaHandshake,
  FaHeart,
  FaStar,
  FaUsers
} from 'react-icons/fa'
import { Link } from 'react-router-dom'
import './PageStyles.css'
import './AboutUs.css'

const values = [
  {
    title: 'Dignity',
    description: 'We honor the inherent worth, humanity, and individuality of every person.',
    icon: <FaHeart />,
    color: 'purple'
  },
  {
    title: 'Person-Centered',
    description: "We build services around each person's strengths, goals, preferences, and choices.",
    icon: <FaUsers />,
    color: 'green'
  },
  {
    title: 'Family Partnership',
    description: 'We work alongside families and caregivers as valued partners in every stage of support.',
    icon: <FaHandshake />,
    color: 'purple'
  },
  {
    title: 'Inclusion',
    description: 'We create opportunities for belonging, accessibility, participation, and community connection.',
    icon: <FaStar />,
    color: 'green'
  },
  {
    title: 'Excellence',
    description: 'We provide ethical, dependable, and evidence-informed services with professionalism and accountability.',
    icon: <FaAward />,
    color: 'purple'
  },
  {
    title: 'Cultural Responsiveness',
    description: 'We respect and celebrate the cultures, languages, identities, and lived experiences of those we serve.',
    icon: <FaUsers />,
    color: 'green'
  },
  {
    title: 'Collaboration',
    description: 'We believe lasting impact is achieved through strong partnerships with families, professionals, organizations, and communities.',
    icon: <FaHandshake />,
    color: 'purple'
  }
]

const approachPoints = [
  'Person- and family-centered support',
  'Strengths-based practices',
  'Culturally responsive and trauma-informed care',
  'Evidence-informed decision-making',
  'Accessible, community-based services',
  'Meaningful, individualized outcomes'
]

const partnershipCommitments = [
  'Listening to families and respecting their lived experiences',
  'Promoting collaboration across home, school, healthcare, and community settings',
  'Communicating openly and professionally',
  'Providing education, resources, and connections to community supports',
  'Supporting the well-being of both individuals and their caregivers'
]

const AboutUs = () => {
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
    <div className="page">
      <div className="page-content">
        <div className="container">
          <section className="content-section">
            <h1 className="page-title">About BeeZee Cares Inc.</h1>
            <p className="page-subtitle-text">
              Supporting independence, strengthening families, and building inclusive communities.
            </p>
          </section>

          <section className="content-section">
            <div className="content-grid">
              <div className="content-text reveal" ref={addToRefs}>
                <h2>Who We Are</h2>
                <p>
                  BeeZee Cares is a Maryland nonprofit dedicated to empowering individuals with disabilities,
                  strengthening families, and creating more inclusive communities through person-centered
                  services, education, community partnerships, and inclusive programs.
                </p>
                <p>
                  Founded by licensed and doctoral-trained professionals, we work alongside individuals,
                  families, caregivers, and community partners to create opportunities for learning, growth,
                  connection, and belonging.
                </p>
                <p>We connect people, organizations, and expertise to improve lives for all people.</p>
              </div>
              <div className="content-image reveal" ref={addToRefs}>
                <div className="icon-box purple">
                  <FaHeart />
                </div>
              </div>
            </div>
          </section>

          <section className="content-section">
            <h2 className="text-center reveal" ref={addToRefs}>
              Mission, Vision & Values
            </h2>

            <div className="mission-vision-grid">
              <div className="mission-card reveal" ref={addToRefs}>
                <div className="mission-icon">
                  <FaAward />
                </div>
                <h3>Our Mission</h3>
                <p>
                  BeeZee Cares empowers individuals, strengthens families, and builds inclusive communities by
                  providing person-centered services, education, advocacy, and community partnerships that
                  promote health, independence, dignity, and lifelong well-being.
                </p>
                <p>
                  We place particular emphasis on supporting individuals with autism spectrum disorder,
                  intellectual and developmental disabilities, neurodevelopmental disabilities, behavioral
                  health conditions, physical disabilities, and other support needs.
                </p>
              </div>

              <div className="vision-card reveal" ref={addToRefs}>
                <div className="vision-icon">
                  <FaStar />
                </div>
                <h3>Our Vision</h3>
                <p>
                  We envision communities where people of all abilities are welcomed, valued, supported, and
                  empowered to live meaningful, self-directed, and fulfilling lives.
                </p>
              </div>
            </div>

            <div className="values-section reveal" ref={addToRefs}>
              <h3 className="text-center">Our Values</h3>
              <div className="values-grid">
                {values.map((value) => (
                  <div className="value-card" key={value.title}>
                    <div className={`value-icon ${value.color}`}>
                      {value.icon}
                    </div>
                    <h4>{value.title}</h4>
                    <p>{value.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="content-section highlight-section">
            <div className="highlight-content">
              <FaUsers className="highlight-icon" />
              <div>
                <h2>How We Work</h2>
                <h3>Support Built Around the Person</h3>
                <p>
                  At BeeZee Cares, we believe support should be built around the individual, not the other way
                  around. Every person has unique strengths, goals, preferences, and circumstances, and our
                  approach reflects those differences.
                </p>
              </div>
            </div>
          </section>

          <section className="content-section">
            <div className="approach-grid">
              {approachPoints.map((point) => (
                <div className="approach-card reveal" ref={addToRefs} key={point}>
                  <FaCheckCircle className="list-icon-static" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="content-section">
            <div className="content-grid">
              <div className="content-text reveal" ref={addToRefs}>
                <h2>Partnering with Families and Professionals</h2>
                <p>
                  We believe lasting outcomes are achieved through collaboration. BeeZee Cares works alongside
                  families, caregivers, therapists, mental health professionals, educators, healthcare providers,
                  behavior analysts, advocates, and community organizations to provide coordinated,
                  person-centered support.
                </p>
                <p>
                  Through every program and partnership, we strive to promote dignity, independence, health,
                  safety, inclusion, and meaningful participation in community life.
                </p>
              </div>
              <div className="content-text reveal" ref={addToRefs}>
                <ul className="partnership-list">
                  {partnershipCommitments.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="list-icon-static" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="content-section cta-box">
            <h2>Build Inclusive Communities With Us</h2>
            <p>
              Together, these values guide every decision we make, every partnership we build, and every service
              we provide.
            </p>
            <div className="cta-buttons">
              <Link to="/eligibility" className="btn btn-primary">
                Partner With Us
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default AboutUs
