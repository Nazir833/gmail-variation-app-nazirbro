
import React from 'react';
import Icon from './Icon';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-4 shadow-lg sticky top-0 z-10">
      <div className="container mx-auto flex items-center justify-between">
        <div className="flex items-center text-2xl font-bold">
          <Icon name="logo" className="w-8 h-8 mr-2" />
          <h1>NazirBro</h1>
        </div>
      </div>
    </header>
  );
};

export default Header;
