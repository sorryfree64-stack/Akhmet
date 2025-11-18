
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-8">
      <div className="relative inline-block">
        <h1 className="text-4xl md:text-5xl font-bold text-rose-500 animate-pulse">
          تولدت مبارک خاله عزیزم
        </h1>
        <p className="text-lg text-pink-500 mt-2">
          خورشید منظومه شمسی خانواده ما
        </p>
      </div>
    </header>
  );
};

export default Header;
