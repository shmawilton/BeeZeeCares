import { useEffect, useRef } from 'react'
import { FaUsers, FaHeart, FaAward, FaHandshake, FaStar, FaShieldAlt, FaUserCheck, FaClipboardList, FaFileAlt, FaCheckCircle } from 'react-icons/fa'
import { GiHealthNormal } from 'react-icons/gi'
import { HiSparkles } from 'react-icons/hi'
import { Link } from 'react-router-dom'
import OrgChart from '../components/OrgChart'
import CollapsibleSection from '../components/CollapsibleSection'
import './PageStyles.css'
import './AboutUs.css'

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
      <div className="page-header">
        <div className="container">
          <div className="header-icon float">
            <GiHealthNormal />
          </div>
          <h1>About BeeZee Cares Inc</h1>
          <p className="page-subtitle">Maryland Autism Waiver Provider</p>
        </div>
      </div>

      <div className="page-content">
        <div className="container">
          {/* Who We Are Section */}
          <section className="content-section">
            <div className="content-grid">
              <div className="content-text reveal" ref={addToRefs}>
                <h2>
                  <HiSparkles className="title-icon" />
                  Who We Are
                </h2>
                <p>
                  BeeZee Cares Inc. is a mission-driven organization created in response to a critical need 
                  for reliable, culturally responsive, and well-supervised community-based autism services.
                </p>
                <CollapsibleSection
                  summary={
                    <>
                      <p>
                        Our leadership brings together expertise in licensed clinical social work, behavioral science, 
                        program design, care coordination, and staff supervision.
                      </p>
                    </>
                  }
                  details={
                    <>
                      <p>
                        Our leadership brings together expertise in:
                      </p>
                      <ul className="expertise-list">
                        <li><FaCheckCircle className="list-icon" /> Licensed clinical social work</li>
                        <li><FaCheckCircle className="list-icon" /> Behavioral science and research</li>
                        <li><FaCheckCircle className="list-icon" /> Program design and evaluation</li>
                        <li><FaCheckCircle className="list-icon" /> Care coordination and family systems</li>
                        <li><FaCheckCircle className="list-icon" /> Staff supervision and compliance management</li>
                      </ul>
                      <p>
                        BeeZee Cares was intentionally structured to meet provider readiness standards, with policies, 
                        staffing models, and documentation systems designed before service delivery begins.
                      </p>
                    </>
                  }
                />
              </div>
              <div className="content-image reveal" ref={addToRefs}>
                <div className="icon-box purple float">
                  <FaHeart />
                </div>
              </div>
            </div>
          </section>

          {/* Mission, Vision & Values */}
          <section className="content-section">
            <h2 className="text-center reveal" ref={addToRefs}>
              <HiSparkles className="title-icon" />
              Mission, Vision & Values
            </h2>
            
            <div className="mission-vision-grid">
              <div className="mission-card reveal" ref={addToRefs}>
                <div className="mission-icon">
                  <FaAward />
                </div>
                <h3>Mission</h3>
                <p>
                  To provide individualized, ethical, and high-quality autism waiver services that support 
                  safety, skill development, caregiver stability, and community inclusion.
                </p>
              </div>

              <div className="vision-card reveal" ref={addToRefs}>
                <div className="vision-icon">
                  <FaStar />
                </div>
                <h3>Vision</h3>
                <p>
                  A service system where individuals with autism and their families receive consistent, 
                  respectful, and dependable support that strengthens long-term outcomes.
                </p>
              </div>
            </div>

            <div className="values-section reveal" ref={addToRefs}>
              <h3 className="text-center">Core Values</h3>
              <div className="values-grid">
                <div className="value-card">
                  <div className="value-icon purple">
                    <FaUsers />
                  </div>
                  <h4>Person-Centered Care</h4>
                  <p>Services are driven by the individual's needs, goals, and ISP.</p>
                </div>
                <div className="value-card">
                  <div className="value-icon green">
                    <FaShieldAlt />
                  </div>
                  <h4>Safety & Accountability</h4>
                  <p>Strong supervision, documentation, and incident response.</p>
                </div>
                <div className="value-card">
                  <div className="value-icon purple">
                    <FaHandshake />
                  </div>
                  <h4>Family Partnership</h4>
                  <p>Families are collaborators, not bystanders.</p>
                </div>
                <div className="value-card">
                  <div className="value-icon green">
                    <FaAward />
                  </div>
                  <h4>Professional Integrity</h4>
                  <p>Clear scope of practice and ethical boundaries.</p>
                </div>
                <div className="value-card">
                  <div className="value-icon purple">
                    <FaClipboardList />
                  </div>
                  <h4>Compliance & Quality Improvement</h4>
                  <p>Continuous monitoring and improvement.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Who We Serve */}
          <section className="content-section">
            <h2 className="text-center reveal" ref={addToRefs}>
              <HiSparkles className="title-icon" />
              Who We Serve
            </h2>
            <div className="serve-content reveal" ref={addToRefs}>
              <p>BeeZee Cares Inc. serves:</p>
              <ul className="serve-list">
                <li><FaCheckCircle className="list-icon" /> Children and youth enrolled in the Maryland Autism Waiver</li>
                <li><FaCheckCircle className="list-icon" /> Individuals authorized for IISS and/or Respite services</li>
                <li><FaCheckCircle className="list-icon" /> Families seeking reliable, professional community-based supports</li>
              </ul>
              <div className="referrals-box">
                <h4><FaFileAlt className="box-icon" /> Referrals</h4>
                <p>Services are initiated through Service Coordination following authorization in the individual's ISP.</p>
              </div>
            </div>
          </section>

          {/* Staffing & Supervision */}
          <section className="content-section highlight-section">
            <div className="highlight-content">
              <FaUserCheck className="highlight-icon" />
              <div>
                <h2>Staffing & Supervision</h2>
                <h3>Qualified & Supervised Staff</h3>
                <CollapsibleSection
                  summary={
                    <p>
                      BeeZee Cares Inc. maintains a structured staffing and supervision model to ensure safety, 
                      consistency, and quality. All staff receive proper training, supervision, and background checks.
                    </p>
                  }
                  details={
                    <ul className="staffing-list">
                      <li><FaCheckCircle className="list-icon" /> Direct support staff receive orientation, training, and ongoing supervision</li>
                      <li><FaCheckCircle className="list-icon" /> Supervisors meet qualification requirements under COMAR 10.09.56</li>
                      <li><FaCheckCircle className="list-icon" /> On-call professional support is available as required</li>
                      <li><FaCheckCircle className="list-icon" /> Background checks, credential verification, and training records are maintained</li>
                      <li><FaCheckCircle className="list-icon" /> Clear role distinctions are upheld between therapeutic, habilitative, and support services</li>
                    </ul>
                  }
                />
              </div>
            </div>
          </section>

          {/* Organizational Chart */}
          <section className="content-section">
            <h2 className="text-center reveal" ref={addToRefs}>
              <HiSparkles className="title-icon" />
              Staffing Structure & Reporting Relationships
            </h2>
            <div className="org-chart-section reveal" ref={addToRefs}>
              <OrgChart />
              <div className="org-chart-text">
                <CollapsibleSection
                  summary={
                    <p>
                      BeeZee Cares Inc. maintains a clearly defined staffing structure to support the delivery of 
                      Individualized Intensive Support Services (IISS) and Respite Care services under the Maryland Autism Waiver. 
                      The Program Director holds overall responsibility, with supervisors and coordinators reporting directly.
                    </p>
                  }
                  details={
                    <>
                      <p>
                        BeeZee Cares Inc. maintains a clearly defined staffing structure to support the delivery of 
                        Individualized Intensive Support Services (IISS) and Respite Care services under the Maryland Autism Waiver.
                      </p>
                      <p>
                        The Program Director holds overall responsibility for Autism Waiver compliance, service oversight, 
                        incident management and reporting, quality assurance, and adherence to COMAR 10.09.56. All supervisory 
                        and administrative roles report to the Program Director.
                      </p>
                      <p>
                        The Supervisor of Direct Care Workers (IISS) reports directly to the Program Director and provides 
                        professional and programmatic supervision to IISS Direct Care Workers in accordance with COMAR 10.09.56.06. 
                        This role supports staff competency, behavior support guidance, service quality, and participant safety. 
                        The IISS Supervisor does not provide direct services and does not bill Medicaid.
                      </p>
                      <p>
                        The Supervisor of Respite Care Workers reports directly to the Program Director and provides professional 
                        oversight and consultation to Respite Care Workers in accordance with COMAR 10.09.56.07. This role ensures 
                        respite services are delivered consistent with authorized Person-Centered Plans, staff competency standards, 
                        and participant safety requirements. The Respite Supervisor does not provide direct services and does not bill Medicaid.
                      </p>
                      <p>
                        The Program Coordinator reports directly to the Program Director and serves in an internal administrative support role. 
                        The Program Coordinator does not supervise direct care staff, does not investigate incidents, and does not bill Medicaid. 
                        Responsibilities include scheduling coordination, documentation tracking for completeness, staff onboarding support, 
                        and routine administrative communication.
                      </p>
                      <p>
                        Direct Care Workers (IISS and Respite) deliver one-to-one, non-clinical services in accordance with authorized 
                        service plans and Person-Centered Plans and work under the supervision of the appropriate qualified Supervisor.
                      </p>
                      <p>
                        This structure ensures clear separation of service delivery, supervision, and administration while maintaining 
                        consistent oversight, compliance with COMAR requirements, and protection of participant health and safety.
                      </p>
                    </>
                  }
                />
              </div>
            </div>
          </section>

          {/* Compliance & Quality Assurance */}
          <section className="content-section">
            <h2 className="text-center reveal" ref={addToRefs}>
              <HiSparkles className="title-icon" />
              Compliance & Quality Assurance
            </h2>
            <div className="compliance-grid">
              <div className="compliance-card reveal" ref={addToRefs}>
                <div className="compliance-icon">
                  <FaShieldAlt />
                </div>
                <h3>Compliance Commitment</h3>
                <CollapsibleSection
                  summary={
                    <p>BeeZee Cares Inc. operates in full alignment with COMAR 10.09.56, Maryland Medicaid Autism Waiver requirements, and all applicable standards.</p>
                  }
                  details={
                    <>
                      <p>BeeZee Cares Inc. operates in full alignment with:</p>
                      <ul>
                        <li>COMAR 10.09.56</li>
                        <li>Maryland Medicaid Autism Waiver requirements</li>
                        <li>Incident reporting and risk management standards</li>
                        <li>Documentation and billing integrity requirements</li>
                      </ul>
                    </>
                  }
                />
              </div>
              <div className="compliance-card reveal" ref={addToRefs}>
                <div className="compliance-icon">
                  <FaAward />
                </div>
                <h3>Quality Assurance</h3>
                <CollapsibleSection
                  summary={
                    <p>Our quality framework includes ongoing supervision, incident tracking, policy-driven service delivery, and continuous improvement.</p>
                  }
                  details={
                    <>
                      <p>Our quality framework includes:</p>
                      <ul>
                        <li>Ongoing supervision and performance monitoring</li>
                        <li>Incident tracking and corrective action procedures</li>
                        <li>Policy-driven service delivery</li>
                        <li>Continuous quality improvement review</li>
                      </ul>
                    </>
                  }
                />
              </div>
            </div>
          </section>

          {/* Health, Safety & Risk Management */}
          <section className="content-section">
            <h2 className="text-center reveal" ref={addToRefs}>
              <HiSparkles className="title-icon" />
              Health, Safety & Risk Management
            </h2>
            <div className="safety-content reveal" ref={addToRefs}>
              <h3>Safety First</h3>
              <CollapsibleSection
                summary={
                  <p>
                    BeeZee Cares Inc. prioritizes participant health and safety through comprehensive incident reporting, 
                    emergency protocols, prevention training, and clear escalation pathways. All staff are trained on 
                    mandatory reporting and ethical responsibilities.
                  </p>
                }
                details={
                  <>
                    <p>
                      BeeZee Cares Inc. prioritizes participant health and safety through:
                    </p>
                    <ul className="safety-list">
                      <li><FaCheckCircle className="list-icon" /> Incident reporting and response procedures</li>
                      <li><FaCheckCircle className="list-icon" /> Emergency preparedness protocols</li>
                      <li><FaCheckCircle className="list-icon" /> Abuse and neglect prevention training</li>
                      <li><FaCheckCircle className="list-icon" /> Clear escalation and notification pathways</li>
                    </ul>
                    <p className="safety-note">
                      All staff are trained on mandatory reporting and ethical responsibilities.
                    </p>
                  </>
                }
              />
            </div>
          </section>

          <section className="content-section cta-box">
            <h2>Ready to Learn More?</h2>
            <p>Contact us today to discuss how we can support you or your loved ones.</p>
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

export default AboutUs
