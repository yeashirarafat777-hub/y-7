// Create src/components/LazyImage.jsx
import { useState } from 'react'
import { motion } from 'framer-motion'

const LazyImage = ({ src, alt, className, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <div className="relative">
      {!isLoaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-3 border-primary-600 border-t-transparent animate-spin"></div>
        </div>
      )}
      
      {error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
          <span className="text-gray-500">Failed to load image</span>
        </div>
      ) : null}
      
      <motion.img
        src={src}
        alt={alt}
        className={`${className} ${!isLoaded || error ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setIsLoaded(true)}
        onError={() => setError(true)}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        {...props}
      />
    </div>
  )
}

export default LazyImage