import React from 'react';

interface CTAButtonProps {
  text: string;
  subtext?: string;
  className?: string;
}

export const CTAButton: React.FC<CTAButtonProps> = ({ text, subtext, className = '' }) => {
  return (
    <a
      href="https://www.directoalpaladar.com/recetario/comidas-ricas-101-recetas-muy-sabrosas-para-disfrutar-a-grande"
      className={`block w-full max-w-md mx-auto text-center bg-green-500 text-white font-bold py-4 px-8 rounded-lg shadow-lg hover:bg-green-600 transform hover:-translate-y-1 transition-all duration-300 ease-in-out ${className}`}
    >
      <span className="text-xl md:text-2xl uppercase tracking-wider">{text}</span>
      {subtext && <span className="block text-sm font-normal mt-1 opacity-90">{subtext}</span>}
    </a>
  );
};