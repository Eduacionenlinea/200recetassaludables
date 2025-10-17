import React from 'react';
// Fix: Imported CTAButton component to resolve 'Cannot find name' error.
import { CTAButton } from './CTAButton';

const Feature: React.FC<{ icon: string; title: string; description: string; }> = ({ icon, title, description }) => (
    <div className="flex items-start p-4">
        <div className="text-3xl mr-4 text-green-600">{icon}</div>
        <div>
            <h3 className="font-bold text-lg text-gray-800">{title}</h3>
            <p className="text-gray-600">{description}</p>
        </div>
    </div>
);

export const WhatsInside: React.FC = () => {
    const features = [
        { icon: '📉', title: 'Recetas de hasta 350 calorías', description: 'Controla tu ingesta calórica sin sacrificar el sabor ni la saciedad.' },
        { icon: '😋', title: 'Sabores deliciosos de verdad', description: 'Disfruta de desayunos que te encantarán y te mantendrán en tu plan.' },
        { icon: '💪', title: 'Con proteínas y vitaminas esenciales', description: 'Nutre tu cuerpo desde primera hora para tener energía todo el día.' },
        { icon: '⏱️', title: 'Listas en menos de 15 minutos', description: 'Desayunos rápidos y prácticos para tus mañanas más ocupadas.' },
        { icon: '🛒', title: 'Ingredientes comunes y fáciles de encontrar', description: 'No necesitas ir a tiendas especiales. Usa lo que ya tienes o consigues fácil.' },
        { icon: '🍳', title: 'Usa solo licuadora y sartén', description: 'Olvídate de utensilios complicados. Cocina fácil y limpia rápido.' },
    ];
    
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Esto es lo que Descubrirás Adentro</h2>
                    <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">Un universo de desayunos diseñados para tu éxito.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map(feature => <Feature key={feature.title} {...feature} />)}
                </div>
                <div className="mt-12 text-center">
                    <CTAButton text="¡SÍ, QUIERO EMPEZAR A COMER RICO!" />
                </div>
            </div>
        </section>
    );
};
