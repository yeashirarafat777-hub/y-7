import { Link } from 'react-router-dom'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    shop: [
      { name: 'All Products', path: '/shop' },
      { name: 'New Arrivals', path: '/shop?filter=new' },
      { name: 'Best Sellers', path: '/shop?filter=bestsellers' },
      { name: 'Sale', path: '/shop?filter=sale' },
    ],
    company: [
      { name: 'About Us', path: '/about' },
      { name: 'Careers', path: '/careers' },
      { name: 'Press', path: '/press' },
      { name: 'Blog', path: '/blog' },
    ],
    support: [
      { name: 'Contact Us', path: '/contact' },
      { name: 'FAQ', path: '/faq' },
      { name: 'Shipping', path: '/shipping' },
      { name: 'Returns', path: '/returns' },
    ],
    legal: [
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Cookie Policy', path: '/cookies' },
    ],
  }

  return (
    <footer className="pt-16 pb-8 text-white bg-gray-900">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 gap-8 mb-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand info */}
          <div className="lg:col-span-2">
            <Link to="/" className="block mb-4 text-2xl font-bold text-white">
              ShopEase
            </Link>
            <p className="max-w-md mb-6 text-gray-400">
              Your premium destination for quality products. We offer the best prices and customer service to ensure your shopping experience is exceptional.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-gray-400 transition-colors hover:text-white">
                <FaLinkedin size={20} />
              </a>
            </div>
          </div>

          {/* Footer links */}
          <div>
            <h3 className="mb-4 text-lg font-semibold">Shop</h3>
            <ul className="space-y-2">
              {footerLinks.shop.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 transition-colors hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Company</h3>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 transition-colors hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Support</h3>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-gray-400 transition-colors hover:text-white">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact info */}
        <div className="pt-8 mb-8 border-t border-gray-800">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="flex items-center">
              <FaPhone className="mr-3 text-primary-500" />
              <div>
                <p className="text-gray-400">Phone</p>
                <p className="text-white">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-center">
              <FaEnvelope className="mr-3 text-primary-500" />
              <div>
                <p className="text-gray-400">Email</p>
                <p className="text-white">support@shopease.com</p>
              </div>
            </div>
            <div className="flex items-center">
              <FaMapMarkerAlt className="mr-3 text-primary-500" />
              <div>
                <p className="text-gray-400">Address</p>
                <p className="text-white">123 Commerce St, New York, NY 10001</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between pt-8 border-t border-gray-800 md:flex-row">
          <p className="text-sm text-gray-400">
            © {currentYear} ShopEase. All rights reserved.
          </p>
          <div className="flex mt-4 space-x-6 md:mt-0">
            {footerLinks.legal.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="text-sm text-gray-400 transition-colors hover:text-white"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer