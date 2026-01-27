'use client';

import React from 'react';
import { PenIcon } from './icons';

interface FABProps {
  onClick?: () => void;
}

const FAB = ({ onClick }: FABProps) => {
  return (
    <button
      onClick={onClick}
      className="md:hidden fixed bottom-20 right-4 w-14 h-14 bg-[#8B5CF6] hover:bg-[#7C3AED] rounded-full flex items-center justify-center shadow-lg transition-colors duration-200 z-50"
      aria-label="Post Opinion"
    >
      <PenIcon size={24} className="text-white" />
    </button>
  );
};

export default FAB;
