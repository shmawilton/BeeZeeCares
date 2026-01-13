import { FaCheckCircle, FaUsers, FaShieldAlt, FaHandshake, FaClipboardList, FaHeart, FaHome, FaStar } from 'react-icons/fa'
import { GiHealthNormal } from 'react-icons/gi'
import { HiSparkles } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import Accordion from '../components/Accordion'
import './PageStyles.css'

const Services = () => {
  return (
    <div className="page">
      <div className="page-header">
        <div className="container">
          <h1>Our Services</h1>
          <p className="page-subtitle">Maryland Autism Waiver Services</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {/* IISS Services */}
          <section className="content-section">
            <div className="service-detail-card">
              <div className="service-detail-header">
                <div className="service-detail-icon purple">
                  <FaCheckCircle />
                </div>
                <h2>Individualized Intensive Support Services (IISS)</h2>
              </div>
              <p>
                IISS services are designed to support individuals who require intensive, structured assistance 
                to address behavioral, emotional, or functional needs that impact daily living.
              </p>
              <h3>Services may include:</h3>
              <ul className="service-features">
                <li><FaCheckCircle className="list-icon" /> Skill-building and functional support aligned with the ISP</li>
                <li><FaCheckCircle className="list-icon" /> Behavioral support strategies implemented under approved plans</li>
                <li><FaCheckCircle className="list-icon" /> Emotional regulation and coping support</li>
                <li><FaCheckCircle className="list-icon" /> Crisis prevention and stabilization</li>
                <li><FaCheckCircle className="list-icon" /> Caregiver coaching and support</li>
                <li><FaCheckCircle className="list-icon" /> Coordination with Service Coordinators and other providers</li>
              </ul>
              <p className="service-note">
                All IISS services are delivered by trained staff under qualified supervision, with documentation 
                maintained in compliance with waiver requirements.
              </p>
            </div>
          </section>

          {/* Respite Services */}
          <section className="content-section">
            <div className="service-detail-card">
              <div className="service-detail-header">
                <div className="service-detail-icon green">
                  <FaHeart />
                </div>
                <h2>Respite Services</h2>
              </div>
              <p>
                Respite services provide temporary relief to caregivers while ensuring the individual receives 
                safe, appropriate, and engaging care.
              </p>
              <h3>Respite supports may include:</h3>
              <ul className="service-features">
                <li><FaCheckCircle className="list-icon" /> In-home or community-based supervision</li>
                <li><FaCheckCircle className="list-icon" /> Assistance with daily routines and activities</li>
                <li><FaCheckCircle className="list-icon" /> Support that maintains continuity of care and safety</li>
                <li><FaCheckCircle className="list-icon" /> Flexible scheduling based on family needs and ISP authorization</li>
              </ul>
              <p className="service-note">
                Respite staff are trained to maintain consistency, dignity, and structure.
              </p>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="content-section">
            <h2 className="text-center">
              <HiSparkles className="title-icon" />
              Frequently Asked Questions
            </h2>
            <div className="faq-section">
              <Accordion title="What services does BeeZee Cares provide?">
                <p>
                  We provide Individualized Intensive Support Services (IISS) and Respite services to children 
                  and youth enrolled in the Maryland Autism Waiver. All services are delivered in accordance with 
                  COMAR 10.09.56 and individual service plans.
                </p>
              </Accordion>
              <Accordion title="How do I know if I'm eligible for services?">
                <p>
                  Services are available to children and youth enrolled in the Maryland Autism Waiver who have 
                  been authorized for IISS and/or Respite services in their Individualized Service Plan (ISP). 
                  Contact us for more information about eligibility.
                </p>
              </Accordion>
              <Accordion title="How are services initiated?">
                <p>
                  Services are initiated through Service Coordination following authorization in the individual's 
                  ISP. Our team works closely with Service Coordinators, families, and other providers to ensure 
                  coordinated care.
                </p>
              </Accordion>
              <Accordion title="Are your staff members qualified and supervised?">
                <p>
                  Yes, all direct support staff receive orientation, training, and ongoing supervision. 
                  Supervisors meet qualification requirements under COMAR 10.09.56. Background checks, 
                  credential verification, and training records are maintained.
                </p>
              </Accordion>
              <Accordion title="What areas do you serve?">
                <p>
                  We serve children and youth enrolled in the Maryland Autism Waiver throughout Maryland. 
                  Please contact us to confirm service availability in your area.
                </p>
              </Accordion>
              <Accordion title="How do you ensure quality and compliance?">
                <p>
                  BeeZee Cares operates in full alignment with COMAR 10.09.56 and Maryland Medicaid Autism Waiver 
                  requirements. Our quality framework includes ongoing supervision, incident tracking, policy-driven 
                  service delivery, and continuous quality improvement review.
                </p>
              </Accordion>
            </div>
          </section>

          <section className="content-section cta-box">
            <h2>Interested in Our Services?</h2>
            <p>Contact us today to learn more about how we can support you or your loved ones.</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">
                Contact Us
              </Link>
              <Link to="/eligibility" className="btn btn-secondary">
                Check Eligibility
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Services
