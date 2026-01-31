import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Calendar, MessageSquare, Package, Phone, User } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Order = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    whatsapp: '',
    delivery_date: '',
    cake_size: '',
    flavor: '',
    message: '',
    special_instructions: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const cakeSizes = ['Small (1 kg)', 'Medium (2 kg)', 'Large (3 kg)', 'Extra Large (5 kg)', 'Custom Size'];
  const flavors = [
    'Chocolate',
    'Vanilla',
    'Strawberry',
    'Red Velvet',
    'Black Forest',
    'Butterscotch',
    'Pineapple',
    'Mango',
    'Custom Flavor',
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await axios.post(`${API}/orders`, formData);
      
      const whatsappMessage = `Hi! I'd like to order a custom cake:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nDelivery Date: ${formData.delivery_date}\nSize: ${formData.cake_size}\nFlavor: ${formData.flavor}\nMessage on Cake: ${formData.message || 'None'}\nSpecial Instructions: ${formData.special_instructions || 'None'}`;
      
      const whatsappUrl = `https://wa.me/9779841234567?text=${encodeURIComponent(whatsappMessage)}`;
      window.open(whatsappUrl, '_blank');
      
      toast.success('Order submitted successfully! Redirecting to WhatsApp...');
      
      setFormData({
        name: '',
        phone: '',
        whatsapp: '',
        delivery_date: '',
        cake_size: '',
        flavor: '',
        message: '',
        special_instructions: '',
      });
    } catch (error) {
      console.error('Error submitting order:', error);
      toast.error('Failed to submit order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24">
      <section className="py-20 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6">
              Order Custom Cake
            </h1>
            <p className="text-base md:text-lg font-body text-muted-foreground max-w-2xl mx-auto">
              Tell us about your dream cake and we'll make it a reality
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-border"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="name">
                    <User size={16} className="inline mr-2" />
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    data-testid="order-form-name-input"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="phone">
                    <Phone size={16} className="inline mr-2" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    data-testid="order-form-phone-input"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                    placeholder="+977 XXX-XXXXXXX"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="whatsapp">
                  <Phone size={16} className="inline mr-2" />
                  WhatsApp Number *
                </label>
                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                  data-testid="order-form-whatsapp-input"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                  placeholder="+977 XXX-XXXXXXX"
                />
              </div>

              <div>
                <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="delivery_date">
                  <Calendar size={16} className="inline mr-2" />
                  Delivery Date *
                </label>
                <input
                  type="date"
                  id="delivery_date"
                  name="delivery_date"
                  value={formData.delivery_date}
                  onChange={handleChange}
                  required
                  min={new Date().toISOString().split('T')[0]}
                  data-testid="order-form-date-input"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="cake_size">
                    <Package size={16} className="inline mr-2" />
                    Cake Size *
                  </label>
                  <select
                    id="cake_size"
                    name="cake_size"
                    value={formData.cake_size}
                    onChange={handleChange}
                    required
                    data-testid="order-form-size-select"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select size</option>
                    {cakeSizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="flavor">
                    Flavor *
                  </label>
                  <select
                    id="flavor"
                    name="flavor"
                    value={formData.flavor}
                    onChange={handleChange}
                    required
                    data-testid="order-form-flavor-select"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                  >
                    <option value="">Select flavor</option>
                    {flavors.map((flavor) => (
                      <option key={flavor} value={flavor}>
                        {flavor}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="message">
                  <MessageSquare size={16} className="inline mr-2" />
                  Message on Cake
                </label>
                <input
                  type="text"
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  data-testid="order-form-message-input"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                  placeholder="Happy Birthday, Congratulations, etc."
                />
              </div>

              <div>
                <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="special_instructions">
                  Special Instructions
                </label>
                <textarea
                  id="special_instructions"
                  name="special_instructions"
                  value={formData.special_instructions}
                  onChange={handleChange}
                  rows="4"
                  data-testid="order-form-instructions-textarea"
                  className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors resize-none"
                  placeholder="Any special requirements, dietary restrictions, design preferences, etc."
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="order-form-submit-button"
                  className="w-full inline-flex items-center justify-center rounded-full text-base font-medium bg-primary text-white hover:bg-[#755a50] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 h-14 px-10 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Order via WhatsApp'}
                </button>
                <p className="text-sm font-body text-muted-foreground text-center mt-4">
                  By submitting, you'll be redirected to WhatsApp to confirm your order with us directly.
                </p>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center p-8"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                <Calendar size={28} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                Advance Orders
              </h3>
              <p className="text-sm font-body text-muted-foreground">
                Please order at least 48 hours in advance for custom cakes
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center p-8"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                <Package size={28} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                Free Delivery
              </h3>
              <p className="text-sm font-body text-muted-foreground">
                Free delivery within Kathmandu for orders above NPR 2000
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center p-8"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary text-white mb-4">
                <Phone size={28} />
              </div>
              <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                Quick Support
              </h3>
              <p className="text-sm font-body text-muted-foreground">
                Contact us anytime via WhatsApp for instant support
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Order;