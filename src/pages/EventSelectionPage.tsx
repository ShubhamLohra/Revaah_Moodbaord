import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getEvents, type Event } from '../services/api';
import { motion } from 'framer-motion';
import { Search, HeartHandshake } from 'lucide-react';

const EventSelectionPage: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const eventsData = await getEvents();
        setEvents(eventsData);
        setError(null);
      } catch (err) {
        console.error('Error fetching events:', err);
        setError('Failed to load events. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const filteredEvents = events.filter(event =>
    event.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-500"></div>
        <p className="ml-4 text-lg text-gray-600">Loading events...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 text-xl mt-8">
        <p>{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="mt-4 px-6 py-2 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-serif font-bold text-center text-gray-800 mb-10"
      >
        Choose Your Event
      </motion.h1>

      <div className="relative mb-8 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Search events..."
          className="w-full p-3 pl-10 rounded-full border border-gray-300 focus:border-pink-500 focus:ring-1 focus:ring-pink-500 transition-all shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
      </div>

      {filteredEvents.length === 0 && (
        <p className="text-center text-gray-600 text-lg mt-8">No events found matching your search.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEvents.map((event) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer"
          >
            <Link to={`/events/${event.id}/decorations`} className="block">
              <div className="p-6">
                <h2 className="text-3xl font-serif font-semibold text-gray-800 mb-2">
                  {event.name}
                </h2>
                <p className="text-gray-600 text-sm mb-4">
                  {event.description || 'No description available.'}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center">
                    <HeartHandshake className="w-4 h-4 mr-1 text-pink-400" /> Active
                  </span>
                  <span>ID: {event.id}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default EventSelectionPage;
