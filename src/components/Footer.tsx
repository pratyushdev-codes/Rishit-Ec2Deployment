import React from 'react';
import { Heart, Code } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <span className="text-2xl font-bold">RB</span>
            <span className="text-gray-400">|</span>
            <span className="text-gray-300">Rishit Birole</span>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-300">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>and</span>
            <Code className="w-4 h-4 text-blue-400" />
            <span>by Rishit Birole</span>
          </div>
          
          <div className="text-gray-400 mt-4 md:mt-0">
            © 2024 All rights reserved
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;