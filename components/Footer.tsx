
import React from 'react';
import Icon from './Icon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-gray-300 p-4 text-center mt-auto shadow-inner">
      <div className="container mx-auto flex items-center justify-center text-sm">
        <Icon name="developer" className="w-5 h-5 mr-1" />
        <span>Developed with NazirBro</span>
      </div>
    </footer>
  );
};

export default Footer;
