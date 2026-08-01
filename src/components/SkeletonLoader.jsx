import './SkeletonLoader.css'

const SkeletonLoader = ({ type = 'card', count = 1 }) => {
  const renderSkeleton = () => {
    switch (type) {
      case 'card':
        return (
          <div className="skeleton-card">
            <div className="skeleton-header">
              <div className="skeleton-circle"></div>
              <div className="skeleton-line short"></div>
            </div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line medium"></div>
          </div>
        )
      case 'text':
        return (
          <div className="skeleton-text">
            <div className="skeleton-line"></div>
            <div className="skeleton-line"></div>
            <div className="skeleton-line medium"></div>
          </div>
        )
      case 'image':
        return (
          <div className="skeleton-image">
            <div className="skeleton-pulse"></div>
          </div>
        )
      case 'button':
        return (
          <div className="skeleton-button">
            <div className="skeleton-pulse"></div>
          </div>
        )
      default:
        return <div className="skeleton-line"></div>
    }
  }

  return (
    <div className="skeleton-wrapper">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="skeleton-item">
          {renderSkeleton()}
        </div>
      ))}
    </div>
  )
}

export default SkeletonLoader
