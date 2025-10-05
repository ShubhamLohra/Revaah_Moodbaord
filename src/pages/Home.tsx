import { motion } from 'framer-motion'
import { Heart, Calendar, MapPin, Users } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-wedding-gradient">
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-200/30 to-pink-200/30"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <Heart className="w-16 h-16 text-secondary-400 mx-auto mb-4" />
            <h1 className="text-6xl md:text-8xl font-serif text-gray-800 mb-4">
              Sarah & Michael
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-2">are getting married</p>
            <p className="text-lg text-gray-500">June 15, 2024</p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <div className="flex items-center text-gray-600">
              <Calendar className="w-5 h-5 mr-2 text-secondary-500" />
              <span>June 15, 2024</span>
            </div>
            <div className="flex items-center text-gray-600">
              <MapPin className="w-5 h-5 mr-2 text-secondary-500" />
              <span>Garden Venue, New York</span>
            </div>
            <div className="flex items-center text-gray-600">
              <Users className="w-5 h-5 mr-2 text-secondary-500" />
              <span>150 Guests</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-6">Our Story</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We met in college and have been inseparable ever since. After 5 years of adventures together, 
              we're excited to celebrate our love with all of you on this special day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-rose-50">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-6">Wedding Events</h2>
          </motion.div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-lg p-8 shadow-lg"
            >
              <h3 className="text-2xl font-serif text-gray-800 mb-4">Ceremony</h3>
              <p className="text-gray-600 mb-4">Join us as we say "I do" in a beautiful garden ceremony.</p>
              <div className="space-y-2 text-sm text-gray-500">
                <p><strong>Time:</strong> 4:00 PM</p>
                <p><strong>Location:</strong> Garden Pavilion</p>
                <p><strong>Dress Code:</strong> Cocktail Attire</p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-white rounded-lg p-8 shadow-lg"
            >
              <h3 className="text-2xl font-serif text-gray-800 mb-4">Reception</h3>
              <p className="text-gray-600 mb-4">Celebrate with dinner, dancing, and lots of love!</p>
              <div className="space-y-2 text-sm text-gray-500">
                <p><strong>Time:</strong> 6:00 PM</p>
                <p><strong>Location:</strong> Grand Ballroom</p>
                <p><strong>Dress Code:</strong> Cocktail Attire</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RSVP Section */}
      <section id="rsvp" className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-serif text-gray-800 mb-6">RSVP</h2>
            <p className="text-lg text-gray-600 mb-8">
              Please let us know if you'll be joining us for our special day!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-3 rounded-full font-medium transition-colors"
            >
              RSVP Now
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
