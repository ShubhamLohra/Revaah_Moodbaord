import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, Image } from 'lucide-react';
import { useSelectedImages } from '../context/SelectedImagesContext';

const Header: React.FC = () => {
  const { selectedImages } = useSelectedImages();

  return (
    <header className="bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-lg">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2 text-2xl font-serif font-bold">
          <HeartHandshake className="w-8 h-8" />
          <span>Revaah</span>
        </Link>

        <div className="flex items-center space-x-6">
          <Link
            to="/decorations"
            className="text-lg font-medium hover:text-gold-200 transition-colors duration-300"
          >
            Decorations
          </Link>
          <div className="relative">
            <Image className="w-6 h-6" />
            {selectedImages.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold-400 text-primary-950 rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">
                {selectedImages.length}
              </span>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
