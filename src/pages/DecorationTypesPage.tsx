import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
// import { getDecorationTypesByEventId, DecorationType } from '../services/api';

interface DecorationType {
  id: number;
  name: string;
  description: string;
  isActive: boolean;
  displayOrder: number;
  eventId: number;
  eventName: string;
  createdAt: string;
  updatedAt: string;
}
import { motion } from 'framer-motion';
import { Palette, ArrowLeft } from 'lucide-react';

const DecorationTypesPage: React.FC = () => {
  const { eventId } = useParams<{ eventId: string }>();
  const [decorationTypes, setDecorationTypes] = useState<DecorationType[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error] = useState<string | null>(null);
  const [eventName, setEventName] = useState<string>('Selected Event');

  useEffect(() => {
    // Mock data for now to avoid API dependency
    const mockDecorationTypes: DecorationType[] = [
      {
        id: 1,
        name: "Stage Decoration",
        description: "Beautiful stage setup for the ceremony",
        isActive: true,
        displayOrder: 1,
        eventId: Number(eventId),
        eventName: "Wedding Ceremony",
        createdAt: "2024-01-01T00:00:00Z",
        updatedAt: "2024-01-01T00:00:00Z"
      },
      {
        id: 2,
        name: "Entrance Decoration",
        description: "Welcoming entrance decorations",
        isActive: true,
        displayOrder: 2,
        eventId: Number(eventId),
        eventName: "Wedding Ceremony",
        createdAt: "2024-01-01T00:00:00Z",
        updatedAt: "2024-01-01T00:00:00Z"
      },
      {
        id: 3,
        name: "Table Centerpieces",
        description: "Elegant centerpieces for guest tables",
        isActive: true,
        displayOrder: 3,
        eventId: Number(eventId),
        eventName: "Wedding Ceremony",
        createdAt: "2024-01-01T00:00:00Z",
        updatedAt: "2024-01-01T00:00:00Z"
      }
    ];

    setTimeout(() => {
      setDecorationTypes(mockDecorationTypes);
      setEventName("Wedding Ceremony");
      setLoading(false);
    }, 1000);
  }, [eventId]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-500"></div>
        <p className="ml-4 text-lg text-gray-600">Loading decoration types...</p>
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
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center mb-6"
      >
        <Link to="/events" className="text-gray-600 hover:text-pink-500 transition-colors flex items-center">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Events
        </Link>
        <span className="mx-3 text-gray-400">/</span>
        <span className="text-pink-600 font-medium">{eventName}</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-serif font-bold text-center text-gray-800 mb-10"
      >
        Select Decoration Types for {eventName}
      </motion.h1>

      {decorationTypes.length === 0 && (
        <p className="text-center text-gray-600 text-lg mt-8">No decoration types found for this event.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {decorationTypes.map((type) => (
          <motion.div
            key={type.id}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
            className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 cursor-pointer"
          >
            <Link to={`/decorations/${type.id}/images`} className="block">
              <div className="p-6">
                <h2 className="text-3xl font-serif font-semibold text-gray-800 mb-2">
                  {type.name}
                </h2>
                <p className="text-gray-600 text-sm mb-4">
                  {type.description || 'No description available.'}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center">
                    <Palette className="w-4 h-4 mr-1 text-rose-400" /> Active
                  </span>
                  <span>Order: {type.displayOrder}</span>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default DecorationTypesPage;
