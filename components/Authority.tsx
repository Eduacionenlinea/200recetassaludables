
import React from 'react';

export const Authority: React.FC = () => {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/id/1025/500/500" 
              alt="Nutricionista Maria Aguiar" 
              className="rounded-full mx-auto w-64 h-64 md:w-80 md:h-80 object-cover shadow-2xl border-4 border-green-200"
            />
          </div>
          <div className="md:w-1/2 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Un Menú Creado por la Experta <span className="text-green-600">Maria Aguiar</span></h2>
            <p className="text-lg text-gray-600 mt-4">
              Maria Aguiar, nutricionista especializada en alimentación funcional, ha creado más de 200 recetas de desayunos saludables que son genuinamente deliciosos y se preparan en menos de 15 minutos.
            </p>
            <p className="text-lg text-gray-600 mt-4">
              Cada receta fue cuidadosamente diseñada para ofrecer todos los nutrientes que tu cuerpo necesita al inicio del día, con un enfoque principal en el sabor, la saciedad y la practicidad.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
