
import React from 'react';

interface IconProps {
  name: 'clipboard' | 'download' | 'logo' | 'developer';
  className?: string;
}

const Icon: React.FC<IconProps> = ({ name, className = '' }) => {
  const iconClasses = `inline-block align-middle ${className}`;

  switch (name) {
    case 'clipboard':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={iconClasses}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75m1.5 0h7.5A2.25 2.25 0 0118 9v6.75m-1.5 0l-1.5-1.5m1.5 1.5l1.5 1.5m-1.5-1.5V9.75m-3 0h-3v-2.25m3 0H12v2.25"
          />
        </svg>
      );
    case 'download':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={iconClasses}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3"
          />
        </svg>
      );
    case 'logo':
      return (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className={iconClasses}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 17.25V6.75m18 0A2.25 2.25 0 0019.5 4.5h-15A2.25 2.25 0 003 6.75m18 0v.75m0 3V12m0 3.75V18M15 12a3 3 0 11-6 0 3 3 0 016 0zm3-2.25H6V7.5a.75.75 0 01.75-.75h10.5c.414 0 .75.336.75.75v2.25z" />
        </svg>
      );
    case 'developer': // Placeholder for 'Developed by NazirBro' icon
        return (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClasses}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
        );
    default:
      return null;
  }
};

export default Icon;
