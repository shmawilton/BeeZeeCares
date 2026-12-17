import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const SITE_URL = 'https://www.beezeecares.com'

const pageMetadata = {
  '/': {
    title: 'BeeZee Cares | Disability Support & Inclusive Programs in Maryland',
    description: 'BeeZee Cares is a Maryland nonprofit supporting people with disabilities and their families through person-centered services, education, inclusive programs, and community partnerships.'
  },
  '/about': {
    title: 'About BeeZee Cares | Our Mission, Vision & Values',
    description: 'Learn about BeeZee Cares, a Maryland nonprofit working to empower people with disabilities, strengthen families, and build inclusive communities.'
  },
  '/services': {
    title: 'Programs & Services | BeeZee Cares Maryland',
    description: 'Explore BeeZee Cares programs, individualized support, respite service information, inclusive community activities, educational programs, and partnerships in Maryland.'
  },
  '/eligibility': {
    title: 'Get Involved & Partner With BeeZee Cares | Maryland',
    description: 'Volunteer, collaborate, share professional expertise, sponsor programs, or partner with BeeZee Cares to expand inclusive opportunities across Maryland.'
  },
  '/contact': {
    title: 'Contact BeeZee Cares | Maryland Disability Support Nonprofit',
    description: 'Contact BeeZee Cares about programs, family support, community partnerships, volunteering, and opportunities to work together in Maryland.'
  }
}

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function setCanonical(url) {
  let element = document.head.querySelector('link[rel="canonical"]')
  if (!element) {
    element = document.createElement('link')
    element.setAttribute('rel', 'canonical')
    document.head.appendChild(element)
  }
  element.setAttribute('href', url)
}

const SEO = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    const page = pageMetadata[pathname] || pageMetadata['/']
    const canonicalUrl = `${SITE_URL}${pathname === '/' ? '/' : pathname}`

    document.title = page.title
    setMeta('name', 'description', page.description)
    setMeta('name', 'robots', 'index, follow, max-image-preview:large')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:site_name', 'BeeZee Cares')
    setMeta('property', 'og:title', page.title)
    setMeta('property', 'og:description', page.description)
    setMeta('property', 'og:url', canonicalUrl)
    setMeta('property', 'og:image', `${SITE_URL}/Details/Copy%20of%20BeeZee%20Cares%20Banner.png`)
    setMeta('name', 'twitter:card', 'summary_large_image')
    setMeta('name', 'twitter:title', page.title)
    setMeta('name', 'twitter:description', page.description)
    setMeta('name', 'twitter:image', `${SITE_URL}/Details/Copy%20of%20BeeZee%20Cares%20Banner.png`)
    setCanonical(canonicalUrl)

    let structuredData = document.getElementById('beezee-organization-schema')
    if (!structuredData) {
      structuredData = document.createElement('script')
      structuredData.id = 'beezee-organization-schema'
      structuredData.type = 'application/ld+json'
      document.head.appendChild(structuredData)
    }
    structuredData.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'BeeZee Cares Inc.',
      url: SITE_URL,
      logo: `${SITE_URL}/Details/Copy%20of%20Logo.png`,
      email: 'hello@beezeecares.com',
      telephone: '+1-443-630-1593',
      description: 'A Maryland nonprofit dedicated to empowering individuals with disabilities, strengthening families, and building inclusive communities.',
      areaServed: {
        '@type': 'State',
        name: 'Maryland'
      },
      sameAs: [
        'https://www.instagram.com/beezeecares',
        'https://www.facebook.com/share/1DMjwtwf7n/?mibextid=wwXIfr'
      ]
    })
  }, [pathname])

  return null
}

export default SEO
