
import React from 'react';

export const Guarantee: React.FC = () => {
    return (
        <section className="py-16 bg-green-50">
            <div className="container mx-auto px-6 text-center">
                 <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center gap-8">
                     <img src="https://img.icons8.com/plasticine/100/000000/guarantee.png" alt="Sello de Garantía" className="w-32 h-32"/>
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Tu Compra es 100% Sin Riesgo</h2>
                        <p className="text-lg text-gray-700 mt-4">
                           Esta es nuestra garantía: prueba las recetas durante 7 días completos. Si por cualquier motivo no estás absolutamente encantado/a, te devolvemos el 100% de tu dinero de inmediato. <strong>Sin preguntas. Y aún así, te quedas con el producto como nuestro regalo.</strong>
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};
