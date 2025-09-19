import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Mail, Sparkles, TrendingUp, Siren as Fire, Gift } from 'lucide-react';
import { Product } from '../types';
import { products } from '../data/mockData';
import ProductCard from './ProductCard';

interface HomePageProps {
  onNavigate: (page: string, product?: Product) => void;
}

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [trendingIndex, setTrendingIndex] = useState(0);
  const [email, setEmail] = useState('');

  const heroSlides = [
    {
      image: 'https://images.pexels.com/photos/8471891/pexels-photo-8471891.jpeg',
      title: 'Exquisite Banarasi Collection',
      subtitle: 'Handwoven silk sarees with traditional elegance',
      cta: 'Shop Banarasi'
    },
    {
      image: 'https://images.pexels.com/photos/8471893/pexels-photo-8471893.jpeg',
      title: 'Contemporary Designer Sarees',
      subtitle: 'Modern designs with traditional values',
      cta: 'Explore Collection'
    },
    {
      image: 'https://images.pexels.com/photos/8471895/pexels-photo-8471895.jpeg',
      title: 'Bridal Special Collection',
      subtitle: 'Make your special day unforgettable',
      cta: 'View Bridal'
    }
  ];

  const featuredProducts = products.filter(p => p.isFeatured);
  const hotSellingProducts = products.filter(p => p.isHotSelling);
  const trendingProducts = products.filter(p => p.isTrending);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTrendingIndex((prev) => (prev + 1) % Math.max(1, trendingProducts.length - 2));
    }, 3000);
    return () => clearInterval(timer);
  }, [trendingProducts.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNewsletterSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      alert('Thank you for subscribing to our newsletter!');
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-transform duration-700 ease-in-out ${
              index === currentSlide ? 'translate-x-0' : 'translate-x-full'
            }`}
            style={{ 
              transform: `translateX(${(index - currentSlide) * 100}%)` 
            }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black bg-opacity-40">
              <div className="container mx-auto px-4 h-full flex items-center">
                <div className="text-white max-w-lg">
                  <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                    {slide.title}
                  </h1>
                  <p className="text-xl md:text-2xl mb-8 opacity-90">
                    {slide.subtitle}
                  </p>
                  <button
                    onClick={() => onNavigate('products')}
                    className="bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-200 transform hover:scale-105"
                  >
                    {slide.cta}
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {/* Navigation buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-all"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
        
        {/* Dots indicator */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all ${
                index === currentSlide ? 'bg-white' : 'bg-white bg-opacity-50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Featured Collections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-amber-600 mr-2" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Featured Collections</h2>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover our handpicked selection of premium sarees that blend traditional craftsmanship with contemporary elegance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={(product) => onNavigate('product-detail', product)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Hot Selling Products */}
      <section className="py-16 bg-gradient-to-r from-red-50 to-pink-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <Fire className="w-6 h-6 text-red-500 mr-2" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Hot Selling</h2>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our best-selling sarees loved by customers across the country
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hotSellingProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onViewDetails={(product) => onNavigate('product-detail', product)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products Carousel */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-purple-500 mr-2" />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800">Trending Now</h2>
            </div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Stay ahead of fashion with our trending saree collection
            </p>
          </div>
          
          <div className="relative overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${trendingIndex * 33.333}%)` }}
            >
              {trendingProducts.map(product => (
                <div key={product.id} className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-4">
                  <ProductCard
                    product={product}
                    onViewDetails={(product) => onNavigate('product-detail', product)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-amber-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-6">
            <Gift className="w-8 h-8 mr-3" />
            <h2 className="text-3xl md:text-4xl font-bold">Special Offers</h2>
          </div>
          <p className="text-xl mb-8 opacity-90">
            Get up to 50% off on premium silk sarees | Free shipping on orders above ₹2000
          </p>
          <button
            onClick={() => onNavigate('products')}
            className="bg-white text-amber-700 px-8 py-3 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors transform hover:scale-105"
          >
            Shop Now
          </button>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-gray-100">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Mail className="w-6 h-6 text-amber-600 mr-2" />
              <h2 className="text-2xl font-bold text-gray-800">Stay Updated</h2>
            </div>
            <p className="text-gray-600 mb-6">
              Subscribe to our newsletter for exclusive offers and new arrivals
            </p>
            <form onSubmit={handleNewsletterSignup} className="flex">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <button
                type="submit"
                className="bg-amber-600 text-white px-6 py-3 rounded-r-lg hover:bg-amber-700 transition-colors font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;