
import React from 'react';
import { CTAButton } from './CTAButton';

export const Offer: React.FC = () => {
  return (
    <section id="offer" className="py-16 md:py-24 bg-gray-800">
        <div className="container mx-auto px-6">
            <div className="bg-white max-w-3xl mx-auto rounded-xl shadow-2xl p-8 md:p-12 text-center">
                <img src="https://picsum.photos/seed/ebook/400/250" alt="Libro de recetas" className="mx-auto mb-6 rounded-lg shadow-md w-full max-w-sm" />
                
                <h2 className="text-2xl font-bold text-gray-800">
                    200 Desayunos de Nutri (con Sabor)®
                </h2>
                <p className="text-green-600 font-semibold mt-2 text-lg">
                    + Marmitas Fit + Postres sin Azúcar + Jugos Detox
                </p>

                <div className="my-8">
                    <p className="text-gray-500 text-2xl">De <span className="line-through">$73.00</span></p>
                    <p className="text-gray-800 text-3xl md:text-5xl font-black my-2">
                        por un pago único de
                        <span className="block text-green-600 text-5xl md:text-7xl">
                           $19.99
                        </span>
                    </p>
                </div>

                <CTAButton 
                    text="COMPRAR AHORA" 
                    subtext="Acceso inmediato y de por vida"
                />

                <p className="mt-6 text-red-500 font-semibold animate-pulse">
                    ¡OFERTA EXPIRA PRONTO!
                </p>
            </div>
        </div>
    </section>
  );
};
