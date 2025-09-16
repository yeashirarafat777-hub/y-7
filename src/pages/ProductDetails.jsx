import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addItem } from '../redux/cartSlice'
import { productsApi } from '../api/productsApi'
import { formatPrice } from '../utils/formatPrice'
import { FaStar, FaShoppingCart, FaArrowLeft, FaHeart, FaShare } from 'react-icons/fa'
import toast from 'react-hot-toast'

const ProductDetails = () => {
  const { id } = useParams()
  const dispatch = useDispatch()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productData = await productsApi.getProduct(id)
        setProduct(productData)
      } catch (error) {
        console.error('Error fetching product:', error)
        toast.error('Failed to load product details')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addItem({
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.image,
      }))
    }
    toast.success(`Added ${quantity} item(s) to cart!`)
  }

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1)
  }

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(prev => prev - 1)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="loading-spinner"></div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h2 className="mb-4 text-2xl font-bold">Product not found</h2>
          <Link to="/shop" className="text-primary-600 hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    )
  }

  // Generate random rating and reviews
  const rating = (Math.random() * 1.5 + 3.5).toFixed(1)
  const reviewCount = Math.floor(Math.random() * 100) + 1

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4 mx-auto">
        {/* Breadcrumb */}
        <nav className="flex mb-8" aria-label="Breadcrumb">
          <ol className="flex items-center space-x-2">
            <li>
              <Link to="/" className="text-gray-500 hover:text-primary-600">Home</Link>
            </li>
            <li className="flex items-center">
              <span className="mx-2 text-gray-400">/</span>
              <Link to="/shop" className="text-gray-500 hover:text-primary-600">Shop</Link>
            </li>
            <li className="flex items-center">
              <span className="mx-2 text-gray-400">/</span>
              <span className="text-gray-600">{product.title}</span>
            </li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* Product Images */}
          <div>
            <div className="p-6 mb-4 bg-white rounded-lg shadow-md">
              <img
                src={product.image}
                alt={product.title}
                className="object-contain w-full h-80"
              />
            </div>
            <div className="flex space-x-4 overflow-x-auto">
              {[1, 2, 3].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-20 h-20 bg-white p-2 rounded border-2 ${
                    selectedImage === index ? 'border-primary-600' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={product.image}
                    alt={`${product.title} ${index + 1}`}
                    className="object-contain w-full h-full"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <h1 className="mb-4 text-3xl font-bold">{product.title}</h1>
            
            <div className="flex items-center mb-6">
              <div className="flex items-center mr-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`${
                      i < Math.floor(rating)
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    } text-sm`}
                  />
                ))}
              </div>
              <span className="text-gray-600">
                {rating} ({reviewCount} reviews)
              </span>
            </div>

            <div className="mb-6">
              <span className="text-3xl font-bold text-primary-600">
                {formatPrice(product.price)}
              </span>
              {product.price > 50 && (
                <span className="ml-2 text-green-600">Free Shipping</span>
              )}
            </div>

            <p className="mb-8 leading-relaxed text-gray-700">
              {product.description}
            </p>

            <div className="mb-8">
              <h3 className="mb-2 font-semibold">Quantity</h3>
              <div className="flex items-center">
                <button
                  onClick={decreaseQuantity}
                  className="flex items-center justify-center w-10 h-10 bg-gray-200 rounded-l-md"
                >
                  -
                </button>
                <span className="flex items-center justify-center w-12 h-10 bg-gray-100">
                  {quantity}
                </span>
                <button
                  onClick={increaseQuantity}
                  className="flex items-center justify-center w-10 h-10 bg-gray-200 rounded-r-md"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex mb-8 space-x-4">
              <button
                onClick={handleAddToCart}
                className="flex items-center justify-center flex-1 px-6 py-3 text-white transition-colors rounded-md bg-primary-600 hover:bg-primary-700"
              >
                <FaShoppingCart className="mr-2" />
                Add to Cart
              </button>
              <button className="flex items-center justify-center w-12 h-12 transition-colors border border-gray-300 rounded-md hover:border-primary-600">
                <FaHeart className="text-gray-600 hover:text-red-500" />
              </button>
              <button className="flex items-center justify-center w-12 h-12 transition-colors border border-gray-300 rounded-md hover:border-primary-600">
                <FaShare className="text-gray-600 hover:text-primary-600" />
              </button>
            </div>

            <div className="pt-6 border-t">
              <h3 className="mb-2 font-semibold">Product Details</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p><strong>Category:</strong> {product.category}</p>
                <p><strong>SKU:</strong> {product.id}</p>
                <p><strong>Availability:</strong> In Stock</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        <div className="mt-16">
          <h2 className="mb-8 text-2xl font-bold">You May Also Like</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {/* This would typically fetch related products */}
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="p-4 bg-white rounded-lg shadow-md">
                <div className="animate-pulse">
                  <div className="h-48 mb-4 bg-gray-300 rounded-md"></div>
                  <div className="h-4 mb-2 bg-gray-300 rounded-md"></div>
                  <div className="w-3/4 h-4 bg-gray-300 rounded-md"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails