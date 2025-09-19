import React, { useState } from 'react';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import HomePage from './components/HomePage';
import ProductsPage from './components/ProductsPage';
import ProductDetailPage from './components/ProductDetailPage';
import CartPage from './components/CartPage';
import WishlistPage from './components/WishlistPage';
import AuthPages from './components/AuthPages';
import UserProfilePage from './components/UserProfilePage';
import { Product } from './types';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (page: string, product?: Product) => {
    setCurrentPage(page);
    if (product) {
      setSelectedProduct(product);
    }
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'products':
        return <ProductsPage onNavigate={handleNavigate} searchQuery={searchQuery} />;
      case 'product-detail':
        return selectedProduct ? (
          <ProductDetailPage 
            product={selectedProduct} 
            onNavigate={handleNavigate} 
          />
        ) : <HomePage onNavigate={handleNavigate} />;
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      case 'wishlist':
        return <WishlistPage onNavigate={handleNavigate} />;
      case 'login':
        return <AuthPages mode="login" onNavigate={handleNavigate} />;
      case 'register':
        return <AuthPages mode="register" onNavigate={handleNavigate} />;
      case 'profile':
      case 'orders':
        return <UserProfilePage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          <Header 
            onNavigate={handleNavigate} 
            onSearch={handleSearch} 
            currentPage={currentPage}
          />
          <main>
            {renderCurrentPage()}
          </main>
          
          {/* Footer */}
          <footer className="bg-gray-800 text-white py-12 mt-16">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center mr-2">
                      <span className="text-white font-bold">S</span>
                    </div>
                    <h3 className="text-xl font-bold">Saree Elegance</h3>
                  </div>
                  <p className="text-gray-400 mb-4">
                    Your trusted destination for authentic and beautiful sarees. 
                    Traditional craftsmanship meets modern convenience.
                  </p>
                  <div className="flex space-x-4">
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-amber-600 transition-colors">
                      <span className="text-sm">f</span>
                    </div>
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-amber-600 transition-colors">
                      <span className="text-sm">t</span>
                    </div>
                    <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-amber-600 transition-colors">
                      <span className="text-sm">i</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-4">Categories</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-amber-400 transition-colors">Silk Sarees</a></li>
                    <li><a href="#" className="hover:text-amber-400 transition-colors">Cotton Sarees</a></li>
                    <li><a href="#" className="hover:text-amber-400 transition-colors">Designer Sarees</a></li>
                    <li><a href="#" className="hover:text-amber-400 transition-colors">Bridal Sarees</a></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-4">Customer Care</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-amber-400 transition-colors">Contact Us</a></li>
                    <li><a href="#" className="hover:text-amber-400 transition-colors">Size Guide</a></li>
                    <li><a href="#" className="hover:text-amber-400 transition-colors">Shipping Info</a></li>
                    <li><a href="#" className="hover:text-amber-400 transition-colors">Return Policy</a></li>
                  </ul>
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
                  <div className="space-y-2 text-gray-400">
                    <p>📞 +91 1800-123-4567</p>
                    <p>✉️ support@sareeelegance.com</p>
                    <p>📍 Mumbai, Maharashtra, India</p>
                    <p>🕐 Mon-Sat: 10AM-7PM</p>
                  </div>
                </div>
              </div>
              
              <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
                <p>&copy; 2024 Saree Elegance. All rights reserved. | Privacy Policy | Terms of Service</p>
              </div>
            </div>
          </footer>
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;