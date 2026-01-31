import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [bestsellers, setBestsellers] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [featuredRes, bestsellersRes, testimonialsRes] = await Promise.all([
        axios.get(`${API}/menu/featured`),
        axios.get(`${API}/menu/bestsellers`),
        axios.get(`${API}/testimonials`),
      ]);
      setFeaturedItems(featuredRes.data);
      setBestsellers(bestsellersRes.data);
      setTestimonials(testimonialsRes.data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1764522234414-4f64d672d422?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzV8MHwxfHNlYXJjaHw0fHxoYXBweSUyMHBlcnNvbiUyMGVhdGluZyUyMHBhc3RyeSUyMGluJTIwY296eSUyMGNhZmV8ZW58MHx8fHwxNzY5ODY3NzI2fDA&ixlib=rb-4.1.0&q=85)',
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/30"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold tracking-tight leading-tight mb-6"
          >
            Freshly Baked with Love
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl font-body mb-8 max-w-2xl mx-auto"
          >
            Custom Cakes, Pastries & Desserts for Every Occasion
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/order"
              data-testid="hero-order-now-button"
              className="inline-flex items-center justify-center rounded-full text-base font-medium bg-primary text-white hover:bg-[#755a50] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 h-14 px-10"
            >
              Order Now
            </Link>
            <a
              href="https://wa.me/9779841234567"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="hero-whatsapp-button"
              className="inline-flex items-center justify-center rounded-full text-base font-medium border-2 border-white text-white hover:bg-white hover:text-primary transition-all duration-300 h-14 px-10"
            >
              WhatsApp Us
            </a>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Featured Products
            </h2>
            <p className="text-base md:text-lg font-body text-muted-foreground max-w-2xl mx-auto">
              Handcrafted delights made fresh daily with premium ingredients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredItems.length > 0 ? (
              featuredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 border border-border"
                  data-testid={`featured-item-${index}`}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm font-body text-muted-foreground mb-3">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-heading font-bold text-primary">
                        NPR {item.price}
                      </span>
                      <Link
                        to="/order"
                        data-testid={`featured-item-order-${index}`}
                        className="text-sm font-medium text-primary hover:text-accent transition-colors"
                      >
                        Order Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground font-body">Loading featured products...</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Best Sellers
            </h2>
            <p className="text-base md:text-lg font-body text-muted-foreground max-w-2xl mx-auto">
              Customer favorites that keep them coming back
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestsellers.length > 0 ? (
              bestsellers.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 border border-border"
                  data-testid={`bestseller-item-${index}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm font-body text-muted-foreground mb-3">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-heading font-bold text-primary">
                        NPR {item.price}
                      </span>
                      <Link
                        to="/menu"
                        data-testid={`bestseller-view-menu-${index}`}
                        className="text-sm font-medium text-primary hover:text-accent transition-colors"
                      >
                        View Menu
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground font-body">Loading bestsellers...</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-base md:text-lg font-body text-muted-foreground">
              Real reviews from real customers
            </p>
          </motion.div>

          {testimonials.length > 0 ? (
            <div className="relative">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl shadow-lg p-8 md:p-12 border border-border"
                data-testid="testimonial-card"
              >
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={24}
                      className={i < testimonials[currentTestimonial].rating ? 'text-accent fill-accent' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <p className="text-lg md:text-xl font-body text-foreground text-center mb-6 leading-relaxed">
                  "{testimonials[currentTestimonial].comment}"
                </p>
                <p className="text-center font-heading font-semibold text-primary">
                  - {testimonials[currentTestimonial].name}
                </p>
              </motion.div>

              <div className="flex justify-center items-center mt-8 space-x-4">
                <button
                  onClick={prevTestimonial}
                  data-testid="testimonial-prev-button"
                  className="p-2 rounded-full bg-secondary hover:bg-secondary/70 transition-colors"
                >
                  <ChevronLeft size={24} className="text-foreground" />
                </button>
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      data-testid={`testimonial-dot-${index}`}
                      className={`w-2 h-2 rounded-full transition-all ${
                        index === currentTestimonial ? 'bg-primary w-8' : 'bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextTestimonial}
                  data-testid="testimonial-next-button"
                  className="p-2 rounded-full bg-secondary hover:bg-secondary/70 transition-colors"
                >
                  <ChevronRight size={24} className="text-foreground" />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground font-body">Loading testimonials...</p>
            </div>
          )}
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Visit Us Today
            </h2>
            <p className="text-base md:text-lg font-body text-muted-foreground">
              Find us in Kathmandu, Nepal
            </p>
          </motion.div>

          <div className="rounded-3xl overflow-hidden shadow-xl border border-border h-96">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.2883573425287!2d85.3239605!3d27.7089603!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19f7c7e2f8d9%3A0x14358e6e0e0b0!2sKathmandu%2044600%2C%20Nepal!5e0!3m2!1sen!2snp!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="GRGS Bakery Location"
              data-testid="google-maps-embed"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;