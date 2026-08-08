import { useState } from 'react'
import { FaSearch, FaArrowRight } from 'react-icons/fa'
import './ProgramFinder.css'

const programs = [
  {
    id: 1,
    title: 'Maryland Autism Waiver Services',
    category: 'Autism Services',
    ageGroup: 'All ages',
    description: 'Comprehensive services for individuals enrolled in the Maryland Autism Waiver Program.',
    eligibility: 'Must be enrolled in Maryland Autism Waiver Program',
    link: '/contact'
  },
  {
    id: 2,
    title: 'Individualized Intensive Support Services (IISS)',
    category: 'Autism Services',
    ageGroup: 'All ages',
    description: 'Help participants develop skills needed for independence, daily functioning, and community participation.',
    eligibility: 'Must be enrolled in Maryland Autism Waiver Program',
    link: '/contact'
  },
  {
    id: 3,
    title: 'Respite Services',
    category: 'Family Support',
    ageGroup: 'All ages',
    description: 'Temporary relief for parents and caregivers while ensuring participants receive safe, engaging care.',
    eligibility: 'Must be enrolled in Maryland Autism Waiver Program',
    link: '/contact'
  },
  {
    id: 4,
    title: 'BeeZee Sensory Gym Programs',
    category: 'Community Programs',
    ageGroup: '2-13 years',
    description: 'Inclusive recreational and educational programs at our flagship community partner location.',
    eligibility: 'Open to community',
    link: 'https://beezeesensory.com/'
  },
  {
    id: 5,
    title: 'Special Olympics of Maryland (Young Athletes Program)',
    category: 'Community Programs',
    ageGroup: '2-7 years',
    description: 'Introduction to fundamental movement and sports skills for children with and without disabilities.',
    eligibility: 'Open to community',
    link: 'https://www.somd.org/programs/young-athletes-program/'
  },
  {
    id: 6,
    title: 'Young Engineers STEM Academy',
    category: 'Community Programs',
    ageGroup: '4-14 years',
    description: 'Hands-on mechanics, engineering, robotics, coding, and LEGO experiences.',
    eligibility: 'Open to community',
    link: 'https://enrollstemacademy.youngengineers.org/public/timetable?centerId=695&gradeIds&lessonType=&termId=525&weekday'
  }
]

const ProgramFinder = () => {
  const [filters, setFilters] = useState({
    category: 'all',
    ageGroup: 'all'
  })
  const [searchTerm, setSearchTerm] = useState('')

  const filteredPrograms = programs.filter(program => {
    const matchesCategory = filters.category === 'all' || program.category === filters.category
    const matchesAge = filters.ageGroup === 'all' || program.ageGroup === filters.ageGroup
    const matchesSearch = searchTerm === '' || 
      program.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      program.description.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesCategory && matchesAge && matchesSearch
  })

  const categories = ['all', ...new Set(programs.map(p => p.category))]
  const ageGroups = ['all', ...new Set(programs.map(p => p.ageGroup))]

  return (
    <div className="program-finder">
      <div className="program-finder-header">
        <h2>Find the Right Program</h2>
        <p>Discover programs and services that meet your needs</p>
      </div>

      <div className="program-finder-filters">
        <div className="search-box">
          <FaSearch className="search-icon" aria-hidden="true" />
          <input
            type="text"
            placeholder="Search programs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search programs"
          />
        </div>

        <div className="filter-group">
          <label htmlFor="category-filter">Category</label>
          <select
            id="category-filter"
            value={filters.category}
            onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            aria-label="Filter by category"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category === 'all' ? 'All Categories' : category}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="age-filter">Age Group</label>
          <select
            id="age-filter"
            value={filters.ageGroup}
            onChange={(e) => setFilters({ ...filters, ageGroup: e.target.value })}
            aria-label="Filter by age group"
          >
            {ageGroups.map(age => (
              <option key={age} value={age}>
                {age === 'all' ? 'All Ages' : age}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="program-results">
        {filteredPrograms.length === 0 ? (
          <div className="no-results">
            <p>No programs match your criteria. Try adjusting your filters or search term.</p>
          </div>
        ) : (
          <div className="program-grid">
            {filteredPrograms.map(program => (
              <div key={program.id} className="program-card">
                <div className="program-card-header">
                  <span className="program-category">{program.category}</span>
                  <span className="program-age">{program.ageGroup}</span>
                </div>
                <h3>{program.title}</h3>
                <p>{program.description}</p>
                <div className="program-card-footer">
                  <span className="program-eligibility">{program.eligibility}</span>
                  <a href={program.link} className="program-link" aria-label={`Learn more about ${program.title}`} target={program.link.startsWith('http') ? '_blank' : '_self'} rel={program.link.startsWith('http') ? 'noopener noreferrer' : ''}>
                    {program.link.includes('youngengineers.org') ? 'Sign Up' : program.link.startsWith('http') ? 'Learn More' : 'Contact Us'} <FaArrowRight className="link-icon" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ProgramFinder
