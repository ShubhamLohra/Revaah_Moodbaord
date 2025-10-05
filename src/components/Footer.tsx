import React from 'react';
import { HeartHandshake } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
      <div className="container mx-auto px-4 text-center">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <HeartHandshake className="w-6 h-6 text-pink-400" />
          <span className="text-xl font-serif font-semibold">Revaah</span>
        </div>
        <p className="text-sm mb-2">
          &copy; {new Date().getFullYear()} Revaah. All rights reserved.
        </p>
        <p className="text-xs">
          Crafting unforgettable moments, one dream wedding at a time.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
