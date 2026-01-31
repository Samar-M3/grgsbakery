import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'Cakes', name: 'Cakes' },
    { id: 'Pastries', name: 'Pastries' },
    { id: 'Cupcakes', name: 'Cupcakes' },
    { id: 'Breads', name: 'Breads' },
    { id: 'Special Orders', name: 'Special Orders' },
  ];

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await axios.get(`${API}/menu`);
      setMenuItems(response.data);
    } catch (error) {
      console.error('Error fetching menu items:', error);
    }
  };

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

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
              Our Menu
            </h1>
            <p className="text-base md:text-lg font-body text-muted-foreground max-w-2xl mx-auto">
              Explore our delicious selection of freshly baked goods
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <div className="relative max-w-xl mx-auto mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search for cakes, pastries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                data-testid="menu-search-input"
                className="w-full pl-12 pr-4 py-4 rounded-full border-2 border-border bg-white text-foreground font-body focus:outline-none focus:border-primary transition-colors"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  data-testid={`category-filter-${category.id}`}
                  className={`px-6 py-3 rounded-full font-body text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-white text-foreground border border-border hover:border-primary'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredItems.length > 0 ? (
              filteredItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className="group relative overflow-hidden rounded-3xl bg-white shadow-sm hover:shadow-xl transition-all duration-500 border border-border"
                  data-testid={`menu-item-${index}`}
                >
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {item.is_featured && (
                      <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                        Featured
                      </div>
                    )}
                    {item.is_bestseller && (
                      <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                        Bestseller
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-secondary text-foreground">
                        {item.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                      {item.name}
                    </h3>
                    <p className="text-sm font-body text-muted-foreground mb-4 line-clamp-2">
                      {item.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-heading font-bold text-primary">
                        NPR {item.price}
                      </span>
                      <a
                        href="/order"
                        data-testid={`menu-item-order-${index}`}
                        className="text-sm font-medium text-primary hover:text-accent transition-colors"
                      >
                        Order Now
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="col-span-full text-center py-20">
                <p className="text-lg font-body text-muted-foreground">
                  {searchQuery || selectedCategory !== 'all'
                    ? 'No items found matching your search.'
                    : 'Loading menu items...'}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-secondary/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-6">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-base md:text-lg font-body text-muted-foreground mb-8">
              We specialize in custom orders! Tell us your vision and we'll bring it to life.
            </p>
            <a
              href="/order"
              data-testid="menu-custom-order-cta"
              className="inline-flex items-center justify-center rounded-full text-base font-medium bg-primary text-white hover:bg-[#755a50] shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 h-14 px-10"
            >
              Place Custom Order
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Menu;