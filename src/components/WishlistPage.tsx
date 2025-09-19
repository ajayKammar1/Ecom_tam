import React from 'react';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface WishlistPageProps {
  onNavigate: (page: string) => void;
}

const WishlistPage: React.FC<WishlistPageProps> = ({ onNavigate }) => {
  const { wishlistItems, removeFromWishlist, moveToCart } = useCart();

  if (wishlistItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Heart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Your wishlist is empty</h2>
          <p className="text-gray-600 mb-8">Save your favorite sarees for later!</p>
          <button
            onClick={() => onNavigate('products')}
            className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-3 rounded-lg font-semibold hover:from-amber-700 hover:to-amber-800 transition-all"
          >
            Browse Sarees
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">My Wishlist</h1>
          <span className="text-gray-600">{wishlistItems.length} item{wishlistItems.length !== 1 ? 's' : ''}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistItems.map((item) => (
            <div key={item.product.id} className="bg-white rounded-lg shadow-md overflow-hidden group">
              <div className="relative">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="w-full h-64 object-cover"
                />
                
                <button
                  onClick={() => removeFromWishlist(item.product.id)}
                  className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow"
                >
                  <Trash2 className="w-4 h-4 text-red-500" />
                </button>

                {/* Badges */}
                <div className="absolute top-3 left-3 space-y-1">
                  {item.product.discount && item.product.discount > 0 && (
                    <span className="bg-red-500 text-white px-2 py-1 text-xs font-semibold rounded">
                      -{item.product.discount}%
                    </span>
                  )}
                  {item.product.isHotSelling && (
                    <span className="bg-orange-500 text-white px-2 py-1 text-xs font-semibold rounded block">
                      HOT
                    </span>
                  )}
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-semibold text-gray-800 line-clamp-2 mb-2">{item.product.name}</h3>
                
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <span className="text-xl font-bold text-gray-800">
                      ₹{item.product.price.toLocaleString()}
                    </span>
                    {item.product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through ml-2">
                        ₹{item.product.originalPrice.toLocaleString()}
                      </span>
                    )}
                  </div>
                  <span className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded">
                    {item.product.fabric}
                  </span>
                </div>

                <div className="space-y-2">
                  <button
                    onClick={() => moveToCart(item.product.id)}
                    className="w-full bg-gradient-to-r from-amber-600 to-amber-700 text-white py-2 px-4 rounded-lg font-medium hover:from-amber-700 hover:to-amber-800 transition-all duration-200 flex items-center justify-center space-x-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Move to Cart</span>
                  </button>
                  
                  <button
                    onClick={() => removeFromWishlist(item.product.id)}
                    className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:border-gray-400 transition-colors"
                  >
                    Remove
                  </button>
                </div>

                <div className="text-xs text-gray-500 mt-3">
                  Added on {new Date(item.addedAt).toLocaleDateString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WishlistPage;