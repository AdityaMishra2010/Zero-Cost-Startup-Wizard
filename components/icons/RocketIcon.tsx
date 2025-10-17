
import React from 'react';

export const RocketIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.3.05-3.18-.65-.87-2.2-.86-3.05.08z" />
        <path d="M12 15.5V13a2 2 0 0 1 2-2h1.5a2 2 0 0 1 2 2v2.5a2 2 0 0 1-2 2h-1.5a2 2 0 0 0-2-2z" />
        <path d="M15 13.5V10.5A2.5 2.5 0 0 0 12.5 8h-1A2.5 2.5 0 0 0 9 10.5v3" />
        <path d="M7 14a2 2 0 0 0-2-2H2.5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h2.5a2 2 0 0 0 2-2z" />
    </svg>
);
