import { motion } from 'framer-motion'
import { Heart, Calendar, MapPin } from 'lucide-react'

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-20">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <Heart className="w-16 h-16 text-rose-400 mx-auto mb-6" />
          <h1 className="text-5xl md:text-6xl font-serif text-gray-800 mb-6">Our Love Story</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From college sweethearts to life partners, here's how our journey began and led us to this beautiful moment.
          </p>
        </motion.div>

        {/* Story Timeline */}
        <div className="space-y-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            <div className="flex-1">
              <h3 className="text-3xl font-serif text-gray-800 mb-4">How We Met</h3>
              <p className="text-lg text-gray-600 mb-4">
                It was a crisp autumn day in 2019 when Sarah and Michael first crossed paths at the university library. 
                Sarah was studying for her psychology exam, and Michael was working on his engineering project. 
                A spilled coffee and an apologetic smile later, they were inseparable.
              </p>
              <div className="flex items-center text-rose-600">
                <Calendar className="w-5 h-5 mr-2" />
                <span className="font-medium">October 2019</span>
              </div>
            </div>
            <div className="w-full md:w-96 h-64 bg-gradient-to-br from-rose-200 to-pink-300 rounded-lg flex items-center justify-center">
              <Heart className="w-16 h-16 text-rose-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row-reverse items-center gap-8"
          >
            <div className="flex-1">
              <h3 className="text-3xl font-serif text-gray-800 mb-4">The Proposal</h3>
              <p className="text-lg text-gray-600 mb-4">
                On a romantic getaway to the mountains, Michael surprised Sarah with a sunset proposal at their favorite hiking spot. 
                With the city lights twinkling below and the stars beginning to appear above, it was a moment straight out of a fairy tale.
              </p>
              <div className="flex items-center text-rose-600">
                <MapPin className="w-5 h-5 mr-2" />
                <span className="font-medium">Blue Ridge Mountains, June 2023</span>
              </div>
            </div>
            <div className="w-full md:w-96 h-64 bg-gradient-to-br from-blue-200 to-purple-300 rounded-lg flex items-center justify-center">
              <Heart className="w-16 h-16 text-purple-500" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center gap-8"
          >
            <div className="flex-1">
              <h3 className="text-3xl font-serif text-gray-800 mb-4">Today</h3>
              <p className="text-lg text-gray-600 mb-4">
                After 5 years of love, laughter, and countless adventures together, we're excited to celebrate our union 
                with all the people who have supported us along the way. We can't wait to start this new chapter of our lives together.
              </p>
              <div className="flex items-center text-rose-600">
                <Calendar className="w-5 h-5 mr-2" />
                <span className="font-medium">June 15, 2024</span>
              </div>
            </div>
            <div className="w-full md:w-96 h-64 bg-gradient-to-br from-rose-300 to-pink-400 rounded-lg flex items-center justify-center">
              <Heart className="w-16 h-16 text-rose-600" />
            </div>
          </motion.div>
        </div>

        {/* Fun Facts */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-20 bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-serif text-gray-800 text-center mb-8">Fun Facts About Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-gray-800 mb-4">Sarah's Favorites</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Coffee enthusiast (especially lattes)</li>
                <li>• Loves hiking and outdoor adventures</li>
                <li>• Psychology graduate, now a therapist</li>
                <li>• Obsessed with golden retrievers</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-gray-800 mb-4">Michael's Favorites</h4>
              <ul className="space-y-2 text-gray-600">
                <li>• Engineering nerd and problem solver</li>
                <li>• Guitar player and music lover</li>
                <li>• Loves cooking (especially Italian food)</li>
                <li>• Always up for a good board game</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
