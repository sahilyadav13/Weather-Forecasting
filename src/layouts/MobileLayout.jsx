import React from 'react';

export const MobileLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-black">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }}></div>
      </div>
      <div className="px-4 py-4 relative z-10">
        {children}
      </div>
    </div>
  );
};

