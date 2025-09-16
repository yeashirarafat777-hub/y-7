import { motion } from 'framer-motion'
import { FaQuoteLeft, FaStar } from 'react-icons/fa'

const Testimonial = ({ testimonial, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="p-6 bg-white rounded-lg shadow-md"
    >
      <FaQuoteLeft className="mb-4 text-2xl opacity-50 text-primary-600" />
      
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <FaStar key={i} className="text-yellow-400" />
        ))}
      </div>
      
      <p className="mb-6 italic text-gray-700">"{testimonial.content}"</p>
      
      <div className="flex items-center">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="object-cover w-12 h-12 mr-4 rounded-full"
        />
        <div>
          <h4 className="font-semibold">{testimonial.name}</h4>
          <p className="text-sm text-gray-600">{testimonial.position}</p>
        </div>
      </div>
    </motion.div>
  )
}

export default Testimonial