import { useEffect, useState } from 'react'
import Hero from '../components/Hero'
import FeatureCard from '../components/FeatureCard'
import ProductCard from '../components/ProductCard'
import Testimonial from '../components/Testimonial'
import CTASection from '../components/CTASection'
import AnimationWrapper from '../components/AnimationWrapper'
import { productsApi } from '../api/productsApi'
import { FaTruck, FaShieldAlt, FaHeadset, FaUndo } from 'react-icons/fa'

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        const products = await productsApi.getAllProducts()
        // Get first 8 products as featured
        setFeaturedProducts(products.slice(0, 8))
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchFeaturedProducts()
  }, [])

  const features = [
    {
      icon: <FaTruck />,
      title: 'Free Shipping',
      description: 'Free shipping on orders over $50'
    },
    {
      icon: <FaShieldAlt />,
      title: 'Secure Payment',
      description: 'Your payment information is safe with us'
    },
    {
      icon: <FaHeadset />,
      title: '24/7 Support',
      description: 'Our support team is here to help you'
    },
    {
      icon: <FaUndo />,
      title: 'Easy Returns',
      description: '30-day money-back guarantee'
    }
  ]

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'Fashion Blogger',
      content: 'The quality of products and customer service at ShopEase is exceptional. I always recommend them to my followers!',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Tech Enthusiast',
      content: 'I\'ve purchased multiple electronics from ShopEase and they always arrive quickly and in perfect condition.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1974&q=80'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      position: 'Home Decor Lover',
      content: 'Their home decor selection is amazing and the prices are unbeatable. Five stars!',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1976&q=80'
    }
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  return (
    <div className="home-page">
      <Hero />
      
      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4 mx-auto">
          <AnimationWrapper>
            <h2 className="mb-4 text-3xl font-bold text-center md:text-4xl">Why Choose Us</h2>
            <p className="max-w-2xl mx-auto mb-12 text-center text-gray-600">
              We provide the best shopping experience with premium products and excellent customer service.
            </p>
          </AnimationWrapper>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, index) => (
              <FeatureCard
                key={index}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Featured Products Section */}
      <section className="py-20">
        <div className="container px-4 mx-auto">
          <AnimationWrapper>
            <h2 className="mb-4 text-3xl font-bold text-center md:text-4xl">Featured Products</h2>
            <p className="max-w-2xl mx-auto mb-12 text-center text-gray-600">
              Discover our most popular and trending products
            </p>
          </AnimationWrapper>
          
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="container px-4 mx-auto">
          <AnimationWrapper>
            <h2 className="mb-4 text-3xl font-bold text-center md:text-4xl">What Our Customers Say</h2>
            <p className="max-w-2xl mx-auto mb-12 text-center text-gray-600">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </AnimationWrapper>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Testimonial
                key={testimonial.id}
                testimonial={testimonial}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <CTASection />
    </div>
  )
}

export default Home