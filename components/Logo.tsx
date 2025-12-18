import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => {
  return (
    <div className={`${className} flex items-center justify-center relative`}>
        {/* Simple CSS composition to look like a VN Gov Emblem */}
        <div className="w-full h-full rounded-full bg-red-600 border-2 border-yellow-400 flex items-center justify-center shadow-md">
            <div className="text-yellow-400">
                <i className="fas fa-star text-2xl"></i>
            </div>
        </div>
    </div>
  );
};