import React, { useState } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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
      await axios.post(`${API}/contact`, formData);
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
      });
    } catch (error) {
      console.error('Error submitting contact form:', error);
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-24">
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6">
              Get in Touch
            </h1>
            <p className="text-base md:text-lg font-body text-muted-foreground max-w-2xl mx-auto">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-border h-full">
                <h2 className="text-3xl font-heading font-bold text-foreground mb-8">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="contact-name">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      data-testid="contact-form-name-input"
                      className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                      placeholder="Enter your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="contact-email">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      data-testid="contact-form-email-input"
                      className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="contact-phone">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="contact-phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      data-testid="contact-form-phone-input"
                      className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors"
                      placeholder="+977 XXX-XXXXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium font-body text-foreground mb-2" htmlFor="contact-message">
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      data-testid="contact-form-message-textarea"
                      className="w-full px-4 py-3 rounded-2xl border-2 border-border bg-background text-foreground font-body focus:outline-none focus:border-primary transition-colors resize-none"
                      placeholder="Tell us how we can help you..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    data-testid="contact-form-submit-button"
                    className="w-full inline-flex items-center justify-center rounded-full text-base font-medium bg-primary text-white hover:bg-[#755a50] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 h-14 px-10 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-8">
                  Contact Information
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4" data-testid="contact-info-address">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <MapPin size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                        Our Location
                      </h3>
                      <p className="text-base font-body text-muted-foreground">
                        Kathmandu, Nepal
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4" data-testid="contact-info-phone">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <Phone size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                        Phone
                      </h3>
                      <a
                        href="tel:+9779841234567"
                        className="text-base font-body text-muted-foreground hover:text-primary transition-colors"
                      >
                        +977 984-1234567
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4" data-testid="contact-info-email">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <Mail size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                        Email
                      </h3>
                      <a
                        href="mailto:info@grgsbakery.com"
                        className="text-base font-body text-muted-foreground hover:text-primary transition-colors"
                      >
                        info@grgsbakery.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4" data-testid="contact-info-hours">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                      <Clock size={24} className="text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-semibold text-foreground mb-1">
                        Business Hours
                      </h3>
                      <p className="text-base font-body text-muted-foreground">
                        Monday - Saturday: 7 AM - 8 PM
                      </p>
                      <p className="text-base font-body text-muted-foreground">
                        Sunday: 8 AM - 6 PM
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-accent/10 rounded-3xl p-8 border border-accent/20">
                <h3 className="text-xl font-heading font-semibold text-foreground mb-4">
                  Quick Contact
                </h3>
                <p className="text-base font-body text-muted-foreground mb-4">
                  For urgent inquiries or immediate assistance, reach us on WhatsApp.
                </p>
                <a
                  href="https://wa.me/9779841234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="contact-whatsapp-cta"
                  className="inline-flex items-center justify-center rounded-full text-base font-medium bg-[#25D366] text-white hover:bg-[#20BA5A] shadow-lg hover:shadow-xl transition-all duration-300 h-12 px-8"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>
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
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-4">
              Find Us on the Map
            </h2>
            <p className="text-base md:text-lg font-body text-muted-foreground">
              Visit our bakery in Kathmandu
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
              data-testid="contact-google-maps"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;