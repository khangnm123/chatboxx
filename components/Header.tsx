import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="bg-red-800 text-white shadow-lg z-10 sticky top-0">
      <div className="container mx-auto px-4 py-4 flex flex-col items-center justify-center text-center">
        <div className="uppercase font-bold tracking-wide">
            <h2 className="text-sm md:text-base text-yellow-400 mb-1">
              Trung tâm Phục vụ hành chính công
            </h2>
            <h1 className="text-xl md:text-2xl text-white leading-tight">
              Phường Bình Tân
            </h1>
        </div>
      </div>
      <div className="h-1 bg-yellow-400 w-full"></div>
    </header>
  );
};