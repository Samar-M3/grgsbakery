import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Award, Users, CheckCircle } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Made with Love',
      description: 'Every item is crafted with passion and dedication to bring joy to your celebrations.',
    },
    {
      icon: Award,
      title: 'Premium Quality',
      description: 'We use only the finest ingredients sourced locally and internationally.',
    },
    {
      icon: Users,
      title: 'Community First',
      description: 'Supporting local farmers and serving our community with excellence.',
    },
  ];

  const commitments = [
    'Fresh ingredients sourced daily',
    'No preservatives or artificial colors',
    'Hygiene certified kitchen',
    'Custom orders welcomed',
    'Vegetarian and vegan options available',
    'Same-day delivery in Kathmandu',
  ];

  return (
    <div className="min-h-screen pt-24">
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-foreground mb-6">
              Our Story
            </h1>
            <p className="text-base md:text-lg font-body text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              GRGS Bakery was born from a passion for creating memorable moments through exceptional baked goods. 
              What started as a small home kitchen in Kathmandu has grown into a beloved local bakery, 
              serving the community with handcrafted cakes, pastries, and desserts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20"
          >
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-6">
                Crafted with Passion
              </h2>
              <p className="text-base font-body text-muted-foreground mb-4 leading-relaxed">
                Every morning, our skilled bakers arrive before dawn to prepare fresh batches of breads, pastries, 
                and cakes. We believe in the art of traditional baking combined with modern techniques to create 
                products that not only taste amazing but look beautiful too.
              </p>
              <p className="text-base font-body text-muted-foreground leading-relaxed">
                Whether it's a birthday celebration, wedding, or just a simple afternoon treat, we pour our heart 
                into every creation. Your special moments deserve something extraordinary, and that's what we deliver.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://images.unsplash.com/photo-1738717201678-412395e65b36?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NTZ8MHwxfHNlYXJjaHwxfHxiYWtlciUyMGtuZWFkaW5nJTIwZG91Z2glMjBjbG9zZSUyMHVwfGVufDB8fHx8MTc2OTg2NzY5NXww&ixlib=rb-4.1.0&q=85"
                alt="Baker at work"
                className="rounded-3xl shadow-xl w-full h-[400px] object-cover"
                data-testid="about-baker-image"
              />
            </div>
          </motion.div>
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
              Our Values
            </h2>
            <p className="text-base md:text-lg font-body text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 border border-border text-center"
                  data-testid={`value-card-${index}`}
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary mb-6">
                    <Icon size={32} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-sm font-body text-muted-foreground leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
                Our Commitment
              </h2>
              <p className="text-base font-body text-muted-foreground mb-8 leading-relaxed">
                We take pride in maintaining the highest standards of quality and hygiene. 
                Our commitment to excellence is reflected in every product we create.
              </p>
              <ul className="space-y-3">
                {commitments.map((commitment, index) => (
                  <li key={index} className="flex items-start space-x-3" data-testid={`commitment-item-${index}`}>
                    <CheckCircle size={20} className="text-accent mt-0.5 flex-shrink-0" />
                    <span className="text-base font-body text-foreground">{commitment}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden shadow-xl"
            >
              <img
                src="https://images.unsplash.com/photo-1672518478295-0e684ead1483?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2OTF8MHwxfHNlYXJjaHwxfHxwYXN0ZWwlMjBjdXBjYWtlcyUyMGRpc3BsYXklMjBiYWtlcnl8ZW58MHx8fHwxNzY5ODY3NjkxfDA&ixlib=rb-4.1.0&q=85"
                alt="Bakery display"
                className="w-full h-[500px] object-cover"
                data-testid="about-display-image"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Join Our Sweet Journey
            </h2>
            <p className="text-lg font-body mb-8 opacity-90">
              Experience the difference that passion and quality make. Visit us today or place your custom order.
            </p>
            <a
              href="/order"
              data-testid="about-order-cta-button"
              className="inline-flex items-center justify-center rounded-full text-base font-medium bg-white text-primary hover:bg-secondary transition-all duration-300 h-14 px-10 shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              Order Your Custom Cake
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;