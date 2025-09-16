// Updated Hero.jsx with enhanced UI/UX
import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "Summer Collection 2023",
      subtitle: "Discover the latest trends in fashion",
      description: "Get up to 50% off on selected items. Limited time offer.",
      image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      buttonText: "Shop Now",
      buttonLink: "/shop?collection=summer2023",
      color: "from-blue-500/70 to-purple-600/70"
    },
    {
      title: "Electronics Sale",
      subtitle: "Cutting-edge technology at amazing prices",
      description: "Upgrade your gadgets with our special electronics sale.",
      image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      buttonText: "Explore Electronics",
      buttonLink: "/shop?category=electronics",
      color: "from-green-500/70 to-blue-600/70"
    },
    {
      title: "New Arrivals",
      subtitle: "Fresh products just for you",
      description: "Be the first to discover our newest additions to the store.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
      buttonText: "View New Arrivals",
      buttonLink: "/shop?filter=new",
      color: "from-orange-500/70 to-red-600/70"
    }
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(interval)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative h-screen overflow-hidden">
      <AnimatePresence mode="wait">
        {slides.map((slide, index) => (
          index === currentSlide && (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0"
            >
              <div className="absolute inset-0">
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="object-cover w-full h-full"
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${slide.color}`}></div>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="container px-4 mx-auto text-center text-white">
                  <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-4 text-4xl font-bold md:text-6xl drop-shadow-lg"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.h2
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="mb-6 text-xl md:text-2xl drop-shadow-lg"
                  >
                    {slide.subtitle}
                  </motion.h2>
                  <motion.p
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="max-w-2xl mx-auto mb-8 text-lg drop-shadow-lg"
                  >
                    {slide.description}
                  </motion.p>
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                  >
                    <Link
                      to={slide.buttonLink}
                      className="inline-block px-8 py-4 font-bold text-gray-900 transition-all duration-300 transform bg-white rounded-full shadow-2xl hover:bg-gray-100 hover:scale-105"
                    >
                      {slide.buttonText}
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )
        ))}
      </AnimatePresence>
      
      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute p-3 text-white transition-all duration-300 transform -translate-y-1/2 rounded-full left-4 top-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm"
      >
        ←
      </button>
      <button
        onClick={nextSlide}
        className="absolute p-3 text-white transition-all duration-300 transform -translate-y-1/2 rounded-full right-4 top-1/2 bg-white/20 hover:bg-white/30 backdrop-blur-sm"
      >
        →
      </button>
      
      {/* Indicators */}
      <div className="absolute left-0 right-0 flex justify-center space-x-2 bottom-8">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white w-8' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute transform -translate-x-1/2 bottom-4 left-1/2"
      >
        <div className="flex flex-col items-center">
          <span className="mb-2 text-sm text-white">Scroll Down</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex justify-center w-6 h-10 border-2 border-white rounded-full"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-3 mt-2 bg-white rounded-full"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero