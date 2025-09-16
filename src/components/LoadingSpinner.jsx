// Create src/components/LoadingSpinner.jsx
import { motion } from 'framer-motion'

const LoadingSpinner = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-6 h-6',
    medium: 'w-12 h-12',
    large: 'w-16 h-16'
  }

  return (
    <div className="flex items-center justify-center">
      <motion.div
        className={`${sizeClasses[size]} border-4 border-primary-200 border-t-primary-600 rounded-full`}
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
    </div>
  )
}

export const SkeletonLoader = ({ type = 'card' }) => {
  if (type === 'card') {
    return (
      <div className="overflow-hidden bg-white shadow-md rounded-xl animate-pulse">
        <div className="h-48 bg-gray-200"></div>
        <div className="p-4">
          <div className="h-4 mb-2 bg-gray-200 rounded"></div>
          <div className="w-3/4 h-4 mb-4 bg-gray-200 rounded"></div>
          <div className="flex items-center justify-between">
            <div className="w-1/3 h-6 bg-gray-200 rounded"></div>
            <div className="w-1/3 h-10 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    )
  }

  if (type === 'text') {
    return (
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded"></div>
        <div className="w-5/6 h-4 bg-gray-200 rounded"></div>
        <div className="w-4/6 h-4 bg-gray-200 rounded"></div>
      </div>
    )
  }

  return null
}

export default LoadingSpinner