
import React from 'react';

export const LightbulbIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M9 14.032a6.49 6.49 0 0 1 6 0" />
    <path d="M12 2a6.49 6.49 0 0 1 6.495 6.495A6.495 6.495 0 0 1 12 15a6.495 6.495 0 0 1-6.495-6.505A6.49 6.49 0 0 1 12 2z" />
  </svg>
);
