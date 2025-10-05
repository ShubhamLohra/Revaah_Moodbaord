import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, Camera, Music, Utensils } from 'lucide-react'

export default function Events() {
  const events = [
    {
      title: "Welcome Cocktails",
      time: "3:00 PM - 4:00 PM",
      location: "Garden Terrace",
      description: "Join us for welcome drinks and light appetizers as guests arrive.",
      icon: <Users className="w-8 h-8 text-rose-500" />,
      details: ["Complimentary valet parking", "Cocktail attire", "Outdoor setting"]
    },
    {
      title: "Ceremony",
      time: "4:00 PM - 4:30 PM",
      location: "Garden Pavilion",
      description: "The main event! Watch us exchange vows in a beautiful outdoor ceremony.",
      icon: <Camera className="w-8 h-8 text-rose-500" />,
      details: ["Seating provided", "Ceremony will be photographed", "Weather permitting"]
    },
    {
      title: "Cocktail Hour",
      time: "4:30 PM - 6:00 PM",
      location: "Garden Terrace",
      description: "Enjoy drinks, appetizers, and mingling while we take photos.",
      icon: <Utensils className="w-8 h-8 text-rose-500" />,
      details: ["Open bar", "Hors d'oeuvres", "Live acoustic music"]
    },
    {
      title: "Reception Dinner",
      time: "6:00 PM - 8:00 PM",
      location: "Grand Ballroom",
      description: "Sit down for a delicious three-course dinner and toasts.",
      icon: <Utensils className="w-8 h-8 text-rose-500" />,
      details: ["Plated dinner", "Wine service", "Dietary restrictions accommodated"]
    },
    {
      title: "Dancing & Celebration",
      time: "8:00 PM - 11:00 PM",
      location: "Grand Ballroom",
      description: "Let's dance the night away! DJ and live music will keep the party going.",
      icon: <Music className="w-8 h-8 text-rose-500" />,
      details: ["Open dance floor", "DJ and live band", "Late night snacks"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-pink-100 pt-20">
      <div className="max-w-6xl mx-auto px-4 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-serif text-gray-800 mb-6">Wedding Day Schedule</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Join us for a day filled with love, laughter, and celebration. Here's what to expect on our special day.
          </p>
          
          {/* Key Info */}
          <div className="bg-white rounded-2xl p-6 shadow-lg max-w-2xl mx-auto">
            <div className="grid md:grid-cols-3 gap-4 text-center">
              <div className="flex flex-col items-center">
                <Calendar className="w-6 h-6 text-rose-500 mb-2" />
                <span className="font-semibold text-gray-800">Date</span>
                <span className="text-gray-600">June 15, 2024</span>
              </div>
              <div className="flex flex-col items-center">
                <Clock className="w-6 h-6 text-rose-500 mb-2" />
                <span className="font-semibold text-gray-800">Start Time</span>
                <span className="text-gray-600">3:00 PM</span>
              </div>
              <div className="flex flex-col items-center">
                <MapPin className="w-6 h-6 text-rose-500 mb-2" />
                <span className="font-semibold text-gray-800">Location</span>
                <span className="text-gray-600">Garden Venue, NY</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Events Timeline */}
        <div className="space-y-8">
          {events.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex flex-col md:flex-row items-start gap-6">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center">
                    {event.icon}
                  </div>
                </div>
                
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-2xl font-serif text-gray-800 mb-2 md:mb-0">{event.title}</h3>
                    <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-2 text-rose-500" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-2 text-rose-500" />
                        <span>{event.location}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-4 text-lg">{event.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {event.details.map((detail, detailIndex) => (
                      <span
                        key={detailIndex}
                        className="bg-rose-50 text-rose-700 px-3 py-1 rounded-full text-sm"
                      >
                        {detail}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-16 bg-white rounded-2xl p-8 shadow-lg"
        >
          <h2 className="text-3xl font-serif text-gray-800 text-center mb-8">Important Information</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Dress Code</h3>
              <p className="text-gray-600 mb-4">
                Cocktail attire is requested. Think elegant and comfortable for an outdoor ceremony and indoor reception.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Women: Cocktail dresses, dressy separates, or jumpsuits</li>
                <li>• Men: Suits or dress pants with dress shirts</li>
                <li>• Comfortable shoes for dancing!</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Parking & Transportation</h3>
              <p className="text-gray-600 mb-4">
                Complimentary valet parking is available. The venue is also accessible via rideshare services.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li>• Valet parking: Complimentary</li>
                <li>• Self-parking: Available on-site</li>
                <li>• Rideshare: Drop-off at main entrance</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
