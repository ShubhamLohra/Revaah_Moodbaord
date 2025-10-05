import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, ShoppingCart, Download, X, Check } from 'lucide-react';
import { useSelectedImages } from '../context/SelectedImagesContext';
import { getEvents, getAllDecorationTypes, getAllDecorationImages, type Event, type DecorationType, type DecorationImage } from '../services/api';
import { ProfessionalPDFGenerator, type CoupleDetails } from '../utils/pdfGenerator';

const DecorationBrowsePage: React.FC = () => {
  const { selectedImages, addOrUpdateImage, clearSelectedImages, isImageSelected } = useSelectedImages();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEventType, setSelectedEventType] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [decorationTypes, setDecorationTypes] = useState<DecorationType[]>([]);
  const [decorationImages, setDecorationImages] = useState<DecorationImage[]>([]);
  const [showCoupleDetails, setShowCoupleDetails] = useState(false);
  const [coupleDetails, setCoupleDetails] = useState<CoupleDetails>({
    coupleName: '',
    venue: '',
    dateRange: ''
  });

  // Load data from APIs
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [eventsData, decorationTypesData, decorationImagesData] = await Promise.all([
          getEvents(),
          getAllDecorationTypes(),
          getAllDecorationImages()
        ]);
        
        setEvents(eventsData);
        setDecorationTypes(decorationTypesData);
        setDecorationImages(decorationImagesData);
        setError(null);
      } catch (err) {
        console.error('Error fetching data:', err);
        setError('Failed to load data. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Set default selections when data loads
  useEffect(() => {
    if (events.length > 0 && !selectedEventType) {
      // Find Cocktail Party event or use first event
      const cocktailParty = events.find(event => event.name.toLowerCase().includes('cocktail'));
      const defaultEvent = cocktailParty || events[0];
      setSelectedEventType(defaultEvent.name);
      
      // Set default categories for the selected event
      if (decorationTypes.length > 0) {
        const eventDecorationTypes = decorationTypes.filter(type => 
          type.eventId === defaultEvent.id
        );
        if (eventDecorationTypes.length > 0) {
          setSelectedCategories([eventDecorationTypes[0].name]);
        }
      }
    }
  }, [events, decorationTypes, selectedEventType]);

  // Get decoration categories for the selected event
  const decorationCategories = decorationTypes
    .filter(type => {
      const event = events.find(e => e.id === type.eventId);
      return event?.name === selectedEventType;
    })
    .map(type => type.name);

  // Filter categories based on search
  const filteredCategories = decorationCategories.filter(category =>
    category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Get decoration images for selected categories
  const filteredItems = decorationImages.filter(image => {
    const decorationType = decorationTypes.find(type => type.id === image.decorationTypeId);
    return decorationType && selectedCategories.includes(decorationType.name);
  });

  const handleItemSelect = (image: DecorationImage) => {
    addOrUpdateImage(image);
  };

  const isItemSelected = (imageId: number) => {
    return isImageSelected(imageId);
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  const handleGeneratePDF = async () => {
    if (selectedImages.length === 0) {
      alert('Please select at least one decoration item to generate PDF');
      return;
    }

    setPdfLoading(true);
    try {
      // Find the selected event
      const selectedEvent = events.find(event => event.name === selectedEventType);
      if (!selectedEvent) {
        alert('Selected event not found');
        return;
      }

      // Group images by decoration type
      const imagesByType = selectedImages.reduce((acc, image) => {
        const typeName = image.decorationTypeName;
        if (!acc[typeName]) {
          acc[typeName] = [];
        }
        acc[typeName].push(image);
        return acc;
      }, {} as Record<string, DecorationImage[]>);

      // Generate professional PDF
      await ProfessionalPDFGenerator.generatePDFAdvanced({
        event: selectedEvent,
        imagesByType,
        coupleDetails: coupleDetails.coupleName || coupleDetails.venue || coupleDetails.dateRange ? coupleDetails : undefined
      });
      
      alert('Professional moodboard PDF generated successfully!');
    } catch (error) {
      console.error('PDF generation error:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setPdfLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-500"></div>
        <p className="ml-4 text-lg text-gray-600">Loading decorations...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-center">
          <p className="text-red-600 text-lg mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="bg-pink-500 text-white px-4 py-2 rounded-lg hover:bg-pink-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-gray-800">Revaah</h1>
              <div className="flex space-x-2">
                {events.map(event => (
                  <button
                    key={event.id}
                    onClick={() => setSelectedEventType(event.name)}
                    className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                      selectedEventType === event.name
                        ? 'bg-pink-500 text-white'
                        : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'
                    }`}
                  >
                    {event.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                <span className="text-gray-600 text-sm">👤</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar */}
        <div className="w-64 bg-white shadow-lg min-h-screen p-4">
          {/* Search */}
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search decoration categories..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent text-sm"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Decoration Categories */}
          <div className="mb-4">
            <h3 className="text-base font-semibold text-gray-800 mb-3">Decoration Categories</h3>
            <div className="space-y-2">
              {filteredCategories.map(category => (
                <div key={category} className="flex items-center justify-between">
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleCategory(category)}
                      className="w-4 h-4 text-pink-500 border-gray-300 rounded focus:ring-pink-500"
                    />
                    <span className="text-gray-700">{category}</span>
                  </label>
                </div>
              ))}
              {filteredCategories.length === 0 && searchTerm && (
                <p className="text-gray-500 text-sm text-center py-2">No categories found matching "{searchTerm}"</p>
              )}
            </div>
          </div>

        </div>

        {/* Main Content */}
        <div className="flex-1 p-4">
          {/* Results Header */}
          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-800 mb-1">
              {filteredItems.length} Decoration Options
            </h2>
            <p className="text-sm text-gray-600">
              Showing decorations for {selectedEventType || 'Select an event'} • {selectedCategories.length > 0 ? selectedCategories.join(', ') : 'All categories'}
            </p>
          </div>

          {/* Decoration Grid - Optimized for space usage */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3">
            {filteredItems.map((image) => {
              const decorationType = decorationTypes.find(type => type.id === image.decorationTypeId);
              return (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
                >
                  <div className="relative aspect-square">
                    <img
                      src={image.imageUrl}
                      alt={image.name}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        // Fallback to a placeholder image if the original fails to load
                        const target = e.target as HTMLImageElement;
                        target.src = `https://via.placeholder.com/400x400/f3f4f6/9ca3af?text=${encodeURIComponent(image.name)}`;
                      }}
                    />
                    <button
                      onClick={() => handleItemSelect(image)}
                      className={`absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        isItemSelected(image.id) 
                          ? 'bg-pink-500 text-white' 
                          : 'bg-white text-gray-600 hover:bg-pink-50'
                      } transition-colors`}
                    >
                      {isItemSelected(image.id) ? <Check className="w-3 h-3" /> : '+'}
                    </button>
                  </div>
                  
                  <div className="p-2">
                    <h3 className="font-medium text-gray-800 text-sm mb-1 truncate">{image.name}</h3>
                    <p className="text-xs text-gray-600 line-clamp-2">{image.description}</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {decorationType?.name || 'Unknown Category'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No decorations found</p>
              <p className="text-gray-400 text-sm mt-2">
                Try selecting different categories or events
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Couple Details Modal */}
      {showCoupleDetails && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-w-md mx-4">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Add Couple Details</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Couple Name
                </label>
                <input
                  type="text"
                  value={coupleDetails.coupleName}
                  onChange={(e) => setCoupleDetails(prev => ({ ...prev, coupleName: e.target.value }))}
                  placeholder="e.g., ANUSHKA"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Venue
                </label>
                <input
                  type="text"
                  value={coupleDetails.venue}
                  onChange={(e) => setCoupleDetails(prev => ({ ...prev, venue: e.target.value }))}
                  placeholder="e.g., LE MERIDIEN JAIPUR"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Range
                </label>
                <input
                  type="text"
                  value={coupleDetails.dateRange}
                  onChange={(e) => setCoupleDetails(prev => ({ ...prev, dateRange: e.target.value }))}
                  placeholder="e.g., 20TH 21ST NOV 2025"
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex justify-between mt-6">
              <button
                onClick={() => {
                  setCoupleDetails({ coupleName: '', venue: '', dateRange: '' });
                  setShowCoupleDetails(false);
                  handleGeneratePDF();
                }}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Skip Details
              </button>
              <div className="space-x-3">
                <button
                  onClick={() => setShowCoupleDetails(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setShowCoupleDetails(false);
                    handleGeneratePDF();
                  }}
                  className="px-4 py-2 bg-pink-500 text-white rounded-md hover:bg-pink-600"
                >
                  Generate PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Action Button */}
      {selectedImages.length > 0 && (
        <div className="fixed bottom-6 right-6">
          <div className="bg-white rounded-full shadow-lg p-4 flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <ShoppingCart className="w-5 h-5 text-pink-500" />
              <span className="text-sm font-medium text-gray-700">
                {selectedImages.length} selected
              </span>
            </div>
            <button
              onClick={() => setShowCoupleDetails(true)}
              disabled={pdfLoading}
              className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-full flex items-center space-x-2 disabled:opacity-50"
            >
              {pdfLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              <span>{pdfLoading ? 'Generating...' : 'Generate PDF'}</span>
            </button>
            <button
              onClick={clearSelectedImages}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DecorationBrowsePage;
