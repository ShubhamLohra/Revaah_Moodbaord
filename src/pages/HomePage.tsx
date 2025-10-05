import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, Palette, Download } from 'lucide-react';

const HomePage: React.FC = () => {
  const featureVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center text-white overflow-hidden rounded-b-3xl shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 opacity-90"></div>
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80')" }}></div>
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center p-6 bg-white bg-opacity-10 backdrop-filter backdrop-blur-sm rounded-xl shadow-2xl border border-white border-opacity-20"
        >
          <h1 className="text-4xl md:text-6xl font-serif font-extrabold mb-4 drop-shadow-lg">
            Your Dream Wedding, Designed by You
          </h1>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto font-light">
            Customize every detail of your special day with our intuitive event planning tool.
          </p>
          <Link to="/decorations">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-gold-500 text-primary-950 font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:bg-gold-400 transition-all duration-300"
            >
              Start Planning Now
            </motion.button>
          </Link>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-4xl font-serif font-bold text-center text-gray-800 mb-12">
          How It Works
        </h2>
        <div className="grid md:grid-cols-3 gap-10">
          <motion.div
            variants={featureVariants}
            initial="hidden"
            animate="visible"
            className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center text-center border border-gray-100 hover:shadow-xl transition-shadow duration-300"
          >
            <Sparkles className="w-12 h-12 text-pink-500 mb-4" />
            <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-3">
              Choose Your Event
            </h3>
            <p className="text-gray-600">
              Select from a variety of events like Wedding, Haldi, Mehandi, and more.
            </p>
          </motion.div>
          <motion.div
            variants={featureVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.2 }}
            className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center text-center border border-gray-100 hover:shadow-xl transition-shadow duration-300"
          >
            <Palette className="w-12 h-12 text-rose-500 mb-4" />
            <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-3">
              Customize Decorations
            </h3>
            <p className="text-gray-600">
              Browse through stunning decoration types and select your favorite images.
            </p>
          </motion.div>
          <motion.div
            variants={featureVariants}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.4 }}
            className="bg-white p-8 rounded-xl shadow-lg flex flex-col items-center text-center border border-gray-100 hover:shadow-xl transition-shadow duration-300"
          >
            <Download className="w-12 h-12 text-gold-500 mb-4" />
            <h3 className="text-2xl font-serif font-semibold text-gray-800 mb-3">
              Generate PDF
            </h3>
            <p className="text-gray-600">
              Instantly generate a beautiful PDF with all your selected customizations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-pink-500 to-rose-500 text-white py-16 text-center rounded-t-3xl shadow-xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="container mx-auto px-4"
        >
          <h2 className="text-4xl font-serif font-bold mb-6">
            Ready to Plan Your Perfect Day?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of happy couples who designed their dream wedding with us.
          </p>
          <Link to="/decorations">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 8px 20px rgba(0,0,0,0.2)" }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-pink-600 font-bold py-3 px-8 rounded-full text-lg shadow-lg hover:bg-gray-100 transition-all duration-300"
            >
              Explore Decorations
            </motion.button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
