import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDecorationImagesByDecorationTypeId, generatePdf, type DecorationImage, type PdfGenerationRequest } from '../services/api';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowLeft, Download, Loader2 } from 'lucide-react';
import { useSelectedImages } from '../context/SelectedImagesContext';

const ImageGalleryPage: React.FC = () => {
  const { decorationTypeId } = useParams<{ decorationTypeId: string }>();
  const { selectedImages, addOrUpdateImage, getSelectedImageForDecorationType } = useSelectedImages();

  const [images, setImages] = useState<DecorationImage[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [decorationTypeName, setDecorationTypeName] = useState<string>('Selected Decoration');
  const [eventId, setEventId] = useState<number | null>(null);
  const [eventName, setEventName] = useState<string>('Event');
  const [pdfLoading, setPdfLoading] = useState<boolean>(false);
  const [pdfError, setPdfError] = useState<string | null>(null);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        setLoading(true);
        setError(null);
        
        if (!decorationTypeId) {
          setError('Decoration type ID is required');
          return;
        }

        const imagesData = await getDecorationImagesByDecorationTypeId(Number(decorationTypeId));
        setImages(imagesData);
        
        // Set decoration type name from the first image if available
        if (imagesData.length > 0) {
          setDecorationTypeName(imagesData[0].decorationTypeName);
        }
        
        // For now, we'll use default values for event info
        // In a real implementation, you'd get this from the URL params or context
        setEventId(1);
        setEventName("Wedding Ceremony");
        
      } catch (err) {
        console.error('Error fetching images:', err);
        setError('Failed to load images. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, [decorationTypeId]);

  const handleImageSelect = (image: DecorationImage) => {
    addOrUpdateImage(image);
  };

  const handleGeneratePdf = async () => {
    if (selectedImages.length === 0) {
      alert('Please select at least one image to generate PDF.');
      return;
    }

    if (!eventId || !eventName) {
      alert('Event information is missing for PDF generation.');
      return;
    }

    setPdfLoading(true);
    setPdfError(null);
    try {
      // Prepare PDF generation request
      const pdfRequest: PdfGenerationRequest = {
        eventId: eventId,
        eventName: eventName,
        selectedImages: selectedImages
      };

      // Call backend API to generate PDF
      const pdfBlob = await generatePdf(pdfRequest);
      
      // Create download link
      const url = window.URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${eventName.toLowerCase().replace(/\s/g, '_')}_customization.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      alert('PDF generated and downloaded successfully!');
    } catch (err) {
      setPdfError('Failed to generate PDF. Please try again.');
      console.error('Error generating PDF:', err);
    } finally {
      setPdfLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-pink-500"></div>
        <p className="ml-4 text-lg text-gray-600">Loading images...</p>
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
        <Link to={`/events/${eventId}/decorations`} className="text-gray-600 hover:text-pink-500 transition-colors font-medium">
          {eventName}
        </Link>
        <span className="mx-3 text-gray-400">/</span>
        <span className="text-pink-600 font-medium">{decorationTypeName}</span>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-serif font-bold text-center text-gray-800 mb-10"
      >
        Select Images for {decorationTypeName}
      </motion.h1>

      <div className="flex justify-between items-center mb-8">
        <p className="text-lg text-gray-700">
          Selected Images: <span className="font-bold text-pink-600">{selectedImages.length}</span>
        </p>
        <button
          onClick={handleGeneratePdf}
          disabled={pdfLoading || selectedImages.length === 0}
          className="flex items-center px-6 py-3 bg-gold-500 text-primary-950 rounded-full font-semibold shadow-md hover:bg-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {pdfLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" /> Generating PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5 mr-2" /> Generate PDF
            </>
          )}
        </button>
      </div>
      {pdfError && (
        <p className="text-red-600 text-center mb-4">{pdfError}</p>
      )}

      {images.length === 0 && (
        <p className="text-center text-gray-600 text-lg mt-8">No images found for this decoration type.</p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map((image) => {
          const isSelectedForType = getSelectedImageForDecorationType(image.decorationTypeId)?.id === image.id;

          return (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              whileHover={{ scale: 1.03, boxShadow: "0 10px 20px rgba(0,0,0,0.1)" }}
              className={`relative bg-white rounded-xl shadow-lg overflow-hidden border-2 ${
                isSelectedForType ? 'border-pink-500 ring-2 ring-pink-300' : 'border-gray-100'
              } cursor-pointer transition-all duration-300`}
              onClick={() => handleImageSelect(image)}
            >
              <img
                src={image.imageUrl}
                alt={image.name}
                className="w-full h-48 object-cover"
                onError={(e) => {
                  // Fallback to a placeholder image if the original fails to load
                  const target = e.target as HTMLImageElement;
                  target.src = `https://via.placeholder.com/400x300/f3f4f6/9ca3af?text=${encodeURIComponent(image.name)}`;
                }}
              />
              {isSelectedForType && (
                <div className="absolute top-2 right-2 bg-pink-500 rounded-full p-1">
                  <CheckCircle className="w-5 h-5 text-white" />
                </div>
              )}
              <div className="p-4">
                <h3 className="text-xl font-serif font-semibold text-gray-800 mb-1">
                  {image.name}
                </h3>
                <p className="text-gray-600 text-sm">
                  {image.description || 'No description available.'}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default ImageGalleryPage;
