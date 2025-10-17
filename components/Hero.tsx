
import React from 'react';
import { CTAButton } from './CTAButton';

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);


export const Hero: React.FC = () => {
  const images = [
    "https://picsum.photos/id/292/300/200",
    "https://picsum.photos/id/312/300/200",
    "https://picsum.photos/id/431/300/200",
    "https://picsum.photos/id/326/300/200",
    "https://picsum.photos/id/1060/300/200",
    "https://picsum.photos/id/1080/300/200",
  ];

  return (
    <section className="bg-cover bg-center text-white" style={{backgroundImage: "linear-gradient(rgba(45, 66, 52, 0.85), rgba(45, 66, 52, 0.85)), url('https://picsum.photos/seed/breakfast/1200/800')"}}>
      <div className="container mx-auto px-6 py-16 md:py-24 text-center">
        <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4 text-shadow-lg">
          Transforma Tus Mañanas Para Siempre
        </h1>
        <p className="text-lg md:text-2xl mb-8 max-w-3xl mx-auto font-light text-green-100">
          Descubre 200 recetas de desayunos saludables que SÍ son deliciosos, rápidos y te ayudarán a perder peso sin pasar hambre.
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
            {images.map((src, index) => (
                <img key={index} src={src} alt={`Desayuno delicioso ${index + 1}`} className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300" />
            ))}
        </div>

        <CTAButton text="¡QUIERO MIS RECETAS AHORA!" subtext="Acceso inmediato por un pago único" />

        <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4">
            <div className="flex items-center"><CheckIcon /> <span>Bajas en calorías</span></div>
            <div className="flex items-center"><CheckIcon /> <span>Listas en 15 min</span></div>
            <div className="flex items-center"><CheckIcon /> <span>Sabor increíble</span></div>
        </div>
      </div>
    </section>
  );
};
