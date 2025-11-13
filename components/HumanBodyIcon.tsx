import React from 'react';

export const HumanBodyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg
        className={className}
        viewBox="0 0 100 250"
        fill="currentColor"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
    >
        <path d="M50,8C40.1,8,32,16.1,32,26s8.1,18,18,18s18-8.1,18-18S59.9,8,50,8z M72.5,56h-45C20.4,56,15,61.4,15,68.5v80 c0,4.4,3.6,8,8,8h14v75c0,4.4,3.6,8,8,8h10c4.4,0,8-3.6,8-8v-75h14c4.4,0,8-3.6,8-8v-80C85,61.4,79.6,56,72.5,56z"/>
    </svg>
);
