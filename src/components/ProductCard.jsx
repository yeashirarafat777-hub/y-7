// Updated ProductCard.jsx with enhanced UI/UX
import { motion } from 'framer-motion'
import { useDispatch } from 'react-redux'
import { addItem } from '../redux/cartSlice'
import { FaStar, FaShoppingCart, FaHeart, FaEye } from 'react-icons/fa'
import { formatPrice } from '../utils/formatPrice'
import toast from 'react-hot-toast'
import { useState } from 'react'

const ProductCard = ({ product, delay = 0 }) => {
  const dispatch = useDispatch()
  const [isLiked, setIsLiked] = useState(false)
  const [isImageLoaded, setIsImageLoaded] = useState(false)

  const handleAddToCart = (e) => {
    e.stopPropagation()
    dispatch(addItem({
      id: product.id,
      name: product.title,
      price: product.price,
      image: product.image,
    }))
    toast.success('Product added to cart!', {
      icon: '🛒',
      style: {
        borderRadius: '10px',
        background: '#333',
        color: '#fff',
      },
    })
  }

  const toggleLike = (e) => {
    e.stopPropagation()
    setIsLiked(!isLiked)
    toast.success(!isLiked ? 'Added to favorites!' : 'Removed from favorites!', {
      icon: !isLiked ? '❤️' : '💔',
    })
  }

  // Generate random rating between 3.5 and 5
  const rating = (Math.random() * 1.5 + 3.5).toFixed(1)
  const reviewCount = Math.floor(Math.random() * 100) + 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true, margin: "-50px" }}
      whileHover={{ y: -5 }}
      className="overflow-hidden transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-2xl product-card group"
    >
      <div className="relative overflow-hidden">
        {/* Image Container with Loading State */}
        <div className="relative w-full h-48 overflow-hidden bg-gray-100">
          {!isImageLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 rounded-full border-3 border-primary-600 border-t-transparent animate-spin"></div>
            </div>
          )}
          <img
            src={product.image}
            alt={product.title}
            className={`w-full h-48 object-contain transition-transform duration-500 group-hover:scale-110 ${
              isImageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setIsImageLoaded(true)}
          />
        </div>

        {/* Overlay Actions */}
        <div className="absolute inset-0 flex items-center justify-center transition-all duration-300 bg-black bg-opacity-0 opacity-0 group-hover:bg-opacity-20 group-hover:opacity-100">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            className="p-3 mx-1 transition-transform duration-300 transform translate-y-4 bg-white rounded-full shadow-lg text-primary-600 group-hover:translate-y-0"
          >
            <FaShoppingCart size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-3 mx-1 text-gray-700 transition-transform duration-300 delay-75 transform translate-y-4 bg-white rounded-full shadow-lg group-hover:translate-y-0"
          >
            <FaEye size={16} />
          </motion.button>
        </div>

        {/* Wishlist Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleLike}
          className="absolute p-2 bg-white rounded-full shadow-md top-3 right-3"
        >
          <FaHeart
            className={`transition-colors duration-300 ${
              isLiked ? 'text-red-500 fill-current' : 'text-gray-400'
            }`}
            size={16}
          />
        </motion.button>

        {/* Discount Badge */}
        {product.price > 100 && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: delay + 0.2 }}
            className="absolute px-2 py-1 text-xs font-bold text-white bg-red-500 rounded-full top-3 left-3"
          >
            -{Math.floor(Math.random() * 30) + 10}%
          </motion.div>
        )}
      </div>
      
      <div className="p-4">
        <h3 className="mb-2 text-lg font-semibold transition-colors duration-300 line-clamp-2 h-14 group-hover:text-primary-600">
          {product.title}
        </h3>
        
        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`${
                  i < Math.floor(rating)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                } text-sm`}
              />
            ))}
          </div>
          <span className="ml-2 text-sm text-gray-600">
            {rating} ({reviewCount})
          </span>
        </div>
        
        {/* Price Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xl font-bold text-primary-600">
              {formatPrice(product.price)}
            </span>
            {product.price > 100 && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.price * 1.3)}
              </span>
            )}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="flex items-center px-4 py-2 text-white transition-all duration-300 rounded-lg shadow-md bg-gradient-to-r from-primary-600 to-primary-700 hover:from-primary-700 hover:to-primary-800 hover:shadow-lg"
          >
            <FaShoppingCart className="mr-2" size={14} />
            Add
          </motion.button>
        </div>
      </div>

      {/* Stock Indicator */}
      <div className="px-4 pb-3">
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.floor(Math.random() * 50) + 50}%` }}
            transition={{ delay: delay + 0.3, duration: 1 }}
            className="h-1.5 rounded-full bg-green-500"
          ></motion.div>
        </div>
        <p className="mt-1 text-xs text-gray-600">
          {Math.floor(Math.random() * 20) + 5} left in stock
        </p>
      </div>
    </motion.div>
  )
}

export default ProductCard