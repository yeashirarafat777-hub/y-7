import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const CTASection = () => {
  return (
    <section className="py-20 bg-primary-600">
      <div className="container px-4 mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold text-white md:text-4xl"
        >
          Ready to Transform Your Shopping Experience?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto mb-8 text-xl text-primary-100"
        >
          Join thousands of satisfied customers who have discovered the joy of shopping with us.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center gap-4 sm:flex-row"
        >
          <Link
            to="/shop"
            className="px-8 py-3 font-bold transition-all duration-300 bg-white rounded-full text-primary-600 hover:bg-gray-100 btn-hover"
          >
            Start Shopping
          </Link>
          <Link
            to="/register"
            className="px-8 py-3 font-bold text-white transition-all duration-300 bg-transparent border-2 border-white rounded-full hover:bg-white hover:text-primary-600 btn-hover"
          >
            Create Account
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default CTASection