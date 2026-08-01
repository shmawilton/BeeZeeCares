import { Link, useLocation } from 'react-router-dom'
import { FaHome } from 'react-icons/fa'
import './Breadcrumb.css'

const Breadcrumb = () => {
  const location = useLocation()
  
  const pathnames = location.pathname.split('/').filter(x => x)
  
  const breadcrumbMap = {
    'about': 'About Us',
    'services': 'Programs',
    'contact': 'Contact',
    'eligibility': 'Get Involved'
  }

  const getDisplayName = (name) => {
    return breadcrumbMap[name] || name.charAt(0).toUpperCase() + name.slice(1)
  }

  if (location.pathname === '/') {
    return null
  }

  return (
    <nav className="breadcrumb" aria-label="Breadcrumb navigation">
      <div className="container">
        <ol className="breadcrumb-list">
          <li className="breadcrumb-item">
            <Link to="/" aria-label="Navigate to home">
              <FaHome className="breadcrumb-icon" aria-hidden="true" />
              <span className="sr-only">Home</span>
            </Link>
          </li>
          {pathnames.map((name, index) => {
            const routeTo = `/${pathnames.slice(0, index + 1).join('/')}`
            const isLast = index === pathnames.length - 1
            const displayName = getDisplayName(name)
            
            return (
              <li key={name} className="breadcrumb-item">
                <span className="breadcrumb-separator" aria-hidden="true">/</span>
                {isLast ? (
                  <span className="breadcrumb-current" aria-current="page">
                    {displayName}
                  </span>
                ) : (
                  <Link to={routeTo} className="breadcrumb-link">
                    {displayName}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </nav>
  )
}

export default Breadcrumb
