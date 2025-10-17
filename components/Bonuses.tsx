import React from 'react';
// Fix: Imported CTAButton component to resolve 'Cannot find name' error.
import { CTAButton } from './CTAButton';

interface BonusCardProps {
    imgSrc: string;
    title: string;
    description: string;
    value: string;
}

const BonusCard: React.FC<BonusCardProps> = ({ imgSrc, title, description, value }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg text-center border-t-4 border-green-500">
        <img src={imgSrc} alt={title} className="w-full h-40 object-cover rounded-md mb-4" />
        <h3 className="font-bold text-xl text-green-700">{title}</h3>
        <p className="text-gray-600 my-2">{description}</p>
        <p className="text-gray-500 line-through">{value}</p>
        <p className="text-xl font-bold text-red-500">¡HOY ES GRATIS!</p>
    </div>
);


export const Bonuses: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-green-50">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Recibe Además <span className="text-green-600">3 Bonos Exclusivos</span></h2>
                    <p className="text-lg text-gray-600 mt-2">Al comprar hoy, te llevas estos regalos para acelerar tus resultados.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                   <BonusCard 
                        imgSrc="https://picsum.photos/seed/dessert/400/300"
                        title="BONO 1: 200 Postres Cero Azúcar"
                        description="Satisface tus antojos sin culpa con estas delicias saludables."
                        value="Valor: $29.00"
                   />
                   <BonusCard 
                        imgSrc="https://picsum.photos/seed/fitmeal/400/300"
                        title="BONO 2: 30 Comidas Fit para Congelar"
                        description="Organiza tus semanas y come saludable sin esfuerzo."
                        value="Valor: $15.00"
                   />
                   <BonusCard 
                        imgSrc="https://picsum.photos/seed/juice/400/300"
                        title="BONO 3: 60 Jugos Detox"
                        description="Limpia tu cuerpo y llénate de energía con estas bebidas revitalizantes."
                        value="Valor: $29.00"
                   />
                </div>
                <div className="mt-12 text-center">
                    <CTAButton text="¡QUIERO TODO ESTO AHORA!" />
                </div>
            </div>
        </section>
    );
};
