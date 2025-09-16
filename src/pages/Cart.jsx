import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { removeItem, deleteItem, clearCart } from '../redux/cartSlice'
import { formatPrice } from '../utils/formatPrice'
import { FaTrash, FaPlus, FaMinus, FaShoppingBag } from 'react-icons/fa'
import toast from 'react-hot-toast'

const Cart = () => {
  const { items, totalQuantity, totalAmount } = useSelector(state => state.cart)
  const dispatch = useDispatch()

  const handleRemoveItem = (id) => {
    dispatch(removeItem(id))
    toast.success('Item quantity decreased')
  }

  const handleDeleteItem = (id, name) => {
    dispatch(deleteItem(id))
    toast.success(`${name} removed from cart`)
  }

  const handleClearCart = () => {
    dispatch(clearCart())
    toast.success('Cart cleared')
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen py-12">
        <div className="container px-4 mx-auto">
          <div className="text-center">
            <FaShoppingBag className="mx-auto mb-6 text-6xl text-gray-300" />
            <h2 className="mb-4 text-2xl font-bold">Your cart is empty</h2>
            <p className="mb-8 text-gray-600">Start shopping to add items to your cart</p>
            <Link
              to="/shop"
              className="px-8 py-3 font-bold text-white transition-colors rounded-md bg-primary-600 hover:bg-primary-700"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container px-4 mx-auto">
        <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>
        
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="p-6 bg-white rounded-lg shadow-md">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold">
                  Cart Items ({totalQuantity})
                </h2>
                <button
                  onClick={handleClearCart}
                  className="text-sm font-medium text-red-600 hover:text-red-700"
                >
                  Clear Cart
                </button>
              </div>

              <div className="space-y-6">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center pb-6 border-b last:border-b-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="object-contain w-20 h-20 rounded-md"
                    />
                    
                    <div className="flex-1 ml-4">
                      <h3 className="mb-1 font-semibold">{item.name}</h3>
                      <p className="font-bold text-primary-600">{formatPrice(item.price)}</p>
                    </div>
                    
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center border rounded-md">
                        <button
                          onClick={() => handleRemoveItem(item.id)}
                          className="flex items-center justify-center w-8 h-8"
                        >
                          <FaMinus className="text-sm" />
                        </button>
                        <span className="flex items-center justify-center w-8 h-8 text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => dispatch({
                            type: 'cart/addItem',
                            payload: {
                              id: item.id,
                              name: item.name,
                              price: item.price,
                              image: item.image,
                            }
                          })}
                          className="flex items-center justify-center w-8 h-8"
                        >
                          <FaPlus className="text-sm" />
                        </button>
                      </div>
                      
                      <p className="w-20 font-bold text-right">
                        {formatPrice(item.totalPrice)}
                      </p>
                      
                      <button
                        onClick={() => handleDeleteItem(item.id, item.name)}
                        className="ml-4 text-red-600 hover:text-red-700"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="sticky p-6 bg-white rounded-lg shadow-md top-24">
              <h2 className="mb-6 text-xl font-semibold">Order Summary</h2>
              
              <div className="mb-6 space-y-4">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatPrice(totalAmount)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{totalAmount > 50 ? 'Free' : formatPrice(5.99)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>{formatPrice(totalAmount * 0.08)}</span>
                </div>
                <div className="flex justify-between pt-4 text-lg font-bold border-t">
                  <span>Total</span>
                  <span>{formatPrice(totalAmount + (totalAmount > 50 ? 0 : 5.99) + totalAmount * 0.08)}</span>
                </div>
              </div>

              <Link
                to="/checkout"
                className="block w-full px-6 py-3 font-bold text-center text-white transition-colors rounded-md bg-primary-600 hover:bg-primary-700"
              >
                Proceed to Checkout
              </Link>
              
              <Link
                to="/shop"
                className="block w-full px-6 py-3 mt-4 font-bold text-center transition-colors border rounded-md border-primary-600 text-primary-600 hover:bg-primary-50"
              >
                Continue Shopping
              </Link>

              {totalAmount < 50 && (
                <div className="p-3 mt-4 text-sm text-yellow-800 border border-yellow-200 rounded-md bg-yellow-50">
                  Add {formatPrice(50 - totalAmount)} more to get free shipping!
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart