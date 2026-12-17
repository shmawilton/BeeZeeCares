import {
  FaBed,
  FaCheckCircle,
  FaClipboardList,
  FaHeart,
  FaStar,
  FaUsers
} from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Accordion from '../components/Accordion'
import ProgramFinder from '../components/ProgramFinder'
import './PageStyles.css'

const iissFocusAreas = [
  'Communication and social development',
  'Adaptive and daily living skills',
  'Positive behavior support',
  'Emotional regulation',
  'Community participation',
  "Individualized goals identified in the participant's service plan"
]

const respiteBenefits = [
  'Reduce caregiver stress',
  'Promote family stability',
  'Support caregiver well-being',
  'Provide meaningful activities for participants',
  'Strengthen long-term caregiving capacity'
]

const programCards = [
  {
    title: 'BeeZee Sensory Gym: Our Flagship Community Partner',
    description:
      'Many BeeZee Cares programs and events are hosted through our close partnership with BeeZee Sensory Gym, an inclusive recreational and educational space designed to support individuals of all abilities and their families.',
    icon: <FaHeart />,
    color: 'purple',
    link: 'https://beezeesensory.com/',
    linkText: 'Explore BeeZee Sensory Gym →',
    image: '/marketing/beezeesensory.png'
  },
  {
    title: 'Special Olympics Maryland: Young Athletes Program',
    description:
      'BeeZee Cares, in partnership with BeeZee Sensory Gym and Special Olympics Maryland, has proudly hosted the Young Athletes Program for children ages 2-7 with and without intellectual disabilities.',
    icon: <FaStar />,
    color: 'green'
  },
  {
    title: 'Young Engineers STEM Academy',
    description:
      'BeeZee Cares and BeeZee Sensory Gym are partnering with Young Engineers STEM Academy to bring hands-on mechanics, engineering, robotics, coding, and LEGO engineering experiences to children in our community.',
    icon: <FaClipboardList />,
    color: 'purple'
  }
]

const youngAthletesOutcomes = [
  'Motor skills',
  'Social and emotional skills',
  'Early learning skills',
  'Sports readiness',
  'Self-confidence',
  'Teamwork',
  'Acceptance and inclusion'
]

const faqItems = [
  {
    title: 'Is BeeZee Cares a nonprofit organization?',
    content:
      'Yes. BeeZee Cares Inc. is incorporated in Maryland as a nonprofit, nonstock corporation. We are currently pursuing federal tax-exempt recognition under Section 501(c)(3) of the Internal Revenue Code.'
  },
  {
    title: 'What services does BeeZee Cares provide?',
    content:
      'BeeZee Cares provides person-centered services, educational workshops, inclusive community programs, family support initiatives, and strategic partnerships that promote independence, inclusion, and community participation. We are also in the process of becoming an approved Maryland Autism Waiver provider. Program availability may vary as new services and partnerships are introduced.'
  },
  {
    title: 'Am I eligible for all BeeZee Cares programs?',
    content:
      'No. Eligibility varies by program. Some programs are open to the community, while others have specific eligibility requirements or are supported through state or grant funding. Please refer to the individual program description or contact us for eligibility information.'
  },
  {
    title: 'Who is eligible for Maryland Autism Waiver services?',
    content:
      "Maryland Autism Waiver services are available only to individuals enrolled in the Maryland Autism Waiver Program. Services are provided in accordance with each participant's approved Individualized Service Plan (ISP) and applicable Maryland program requirements."
  },
  {
    title: 'Is BeeZee Cares currently accepting Autism Waiver referrals?',
    content:
      'BeeZee Cares is currently completing the approval process to become a Maryland Autism Waiver provider. Once approved, referral and enrollment information will be available on our website.'
  },
  {
    title: 'Where are BeeZee Cares programs located?',
    content:
      'Many BeeZee Cares programs, workshops, and community events are hosted through our partnership with BeeZee Sensory Gym. Additional programs may be offered at partner locations throughout the community.'
  },
  {
    title: 'Is BeeZee Cares the same organization as BeeZee Sensory Gym?',
    content:
      "No. BeeZee Cares Inc. and BeeZee Sensory Gym are separate organizations that work closely together. BeeZee Sensory Gym serves as BeeZee Cares' flagship community partner, and many BeeZee Cares programs and events are hosted there."
  },
  {
    title: 'Does BeeZee Cares collaborate with therapists and other professionals?',
    content:
      'Yes. BeeZee Cares welcomes interdisciplinary partnerships with occupational therapists, speech-language pathologists, physical therapists, BCBAs, psychologists, social workers, counselors, educators, healthcare providers, researchers, and other professionals who share our commitment to supporting individuals with disabilities and their families.'
  },
  {
    title: 'How can I support BeeZee Cares?',
    content:
      'You can support BeeZee Cares by volunteering, sponsoring programs or events, donating goods or services, sharing professional expertise, forming community partnerships, or making financial contributions. Please contact us if you have questions about our current federal tax status or ways to support our mission.'
  },
  {
    title: 'How can I volunteer?',
    content:
      'Volunteer opportunities vary throughout the year and may include assisting with community events, educational programs, adaptive recreation, family activities, and outreach initiatives. Professionals who wish to share their expertise through workshops, training, mentoring, or collaborative programming are encouraged to connect with us.'
  },
  {
    title: 'How can my organization partner with BeeZee Cares?',
    content:
      'We collaborate with healthcare providers, therapy practices, schools, libraries, universities, disability organizations, businesses, faith communities, government agencies, nonprofit organizations, and other community groups that share our commitment to inclusion and community engagement.'
  },
  {
    title: 'How can I work with BeeZee Cares?',
    content:
      'As BeeZee Cares continues to grow, employment, consulting, and contractor opportunities may become available in therapy, behavioral and mental health, education, direct support, program coordination, administration, training, and community engagement. Contact us to express your interest.'
  },
  {
    title: 'How do I find out if a program is currently available?',
    content:
      'Program availability may change as BeeZee Cares expands its services and partnerships. Please contact us or visit the individual program page for the most current information about services, events, and enrollment.'
  },
  {
    title: 'How can I contact BeeZee Cares?',
    content:
      "We'd be happy to answer your questions about our programs, partnerships, employment opportunities, volunteer opportunities, or community initiatives. Visit our Contact Us page or reach out by phone or email, and a member of our team will be glad to assist you."
  },
  {
    title: 'How can I stay informed about new programs and events?',
    content:
      'Subscribe to our mailing list or follow BeeZee Cares on social media to receive updates about new programs, events, partnerships, volunteer opportunities, and community initiatives.'
  }
]

const Services = () => {
  return (
    <div className="page">
      <div className="page-header">
        <div className="container">
          <h1>Our Programs & Services</h1>
          <p className="page-subtitle">Empowering Individuals, Strengthening Families, Building Communities</p>
        </div>
      </div>

      <div className="page-content">
        <ProgramFinder />
        <div className="container">
          <section className="content-section programs-services-section">
            <h2 className="page-title">Programs & Services</h2>
            <p className="page-subtitle-text">
              Person-centered services, educational opportunities, inclusive community programs, and strategic
              partnerships.
            </p>
            <div className="service-detail-grid">
              <div className="service-detail-card">
                <div className="service-detail-header">
                  <div className="service-detail-icon purple">
                    <FaCheckCircle />
                  </div>
                  <h2>Individualized Intensive Support Services (IISS)</h2>
                </div>
                <p>
                  Individualized Intensive Support Services help participants develop the skills needed to increase
                  independence, improve daily functioning, and participate more fully at home and in the community.
                </p>
                <h3>Services may focus on:</h3>
                <ul className="service-features">
                  {iissFocusAreas.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="list-icon" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="service-detail-card">
                <div className="service-detail-header">
                  <div className="service-detail-icon green">
                    <FaBed />
                  </div>
                  <h2>Respite Services</h2>
                </div>
                <p>
                  Respite Services provide temporary relief for parents and caregivers while ensuring participants
                  receive safe, engaging, respectful, and developmentally appropriate care.
                </p>
                <h3>Respite services help:</h3>
                <ul className="service-features">
                  {respiteBenefits.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="list-icon" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="service-note">
                  All Autism Waiver services will be provided in accordance with each participant's approved
                  Individualized Service Plan (ISP) and applicable Maryland Autism Waiver requirements.
                </p>
              </div>
            </div>
          </section>

          <section className="content-section services-grid-section">
            <h2 className="text-center">Community Programs & Partnerships</h2>
            <p className="intro-text">
              BeeZee Cares collaborates with therapists, educators, healthcare providers, advocates, and community
              organizations to expand access to meaningful learning, recreation, support, and inclusion.
            </p>
            <div className="services-grid">
              {programCards.map((program) => (
                <div key={program.title} className="service-card">
                  {program.image ? (
                    <img
                      src={program.image}
                      alt={program.title}
                      className="service-card-image"
                      loading="lazy"
                    />
                  ) : (
                    <div className={`service-icon-box ${program.color}`}>
                      {program.icon}
                    </div>
                  )}
                  <h3>{program.title}</h3>
                  <p>{program.description}</p>
                  {program.link && (
                    <a
                      href={program.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="service-card-link"
                    >
                      {program.linkText}
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="content-section">
            <div className="info-box">
              <FaUsers className="info-icon" />
              <div>
                <h3>Young Athletes Program Outcomes</h3>
                <p>
                  Young Athletes introduces children to fundamental movement and sports skills through fun,
                  developmentally appropriate activities while encouraging families and communities to celebrate
                  inclusion from an early age.
                </p>
                <ul className="service-features">
                  {youngAthletesOutcomes.map((item) => (
                    <li key={item}>
                      <FaCheckCircle className="list-icon" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>


          <section className="content-section">
            <h2 className="text-center">Frequently Asked Questions</h2>
            <div className="faq-section">
              {faqItems.map((item, index) => (
                <Accordion key={item.title} title={item.title} defaultOpen={index === 0}>
                  <p>{item.content}</p>
                </Accordion>
              ))}
            </div>
          </section>

          <section className="content-section cta-box">
            <h2>Questions About Programs or Services?</h2>
            <p>Contact us to ask about current programs, service availability, partnerships, or community initiatives.</p>
            <div className="cta-buttons">
              <Link to="/contact" className="btn btn-primary">
                Contact Us
              </Link>
              <Link to="/eligibility" className="btn btn-secondary">
                Partner With Us
              </Link>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default Services
