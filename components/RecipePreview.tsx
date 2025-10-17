
import React from 'react';

interface RecipeCardProps {
    imgSrc: string;
    title: string;
    details: string;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ imgSrc, title, details }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-transform duration-300">
        <img src={imgSrc} alt={title} className="w-full h-48 object-cover" />
        <div className="p-6">
            <h3 className="font-bold text-xl mb-2 text-gray-800">{title}</h3>
            <p className="text-gray-600 uppercase text-sm tracking-wider">{details}</p>
        </div>
    </div>
);


export const RecipePreview: React.FC = () => {
    const recipes = [
        { imgSrc: 'https://picsum.photos/id/1022/400/300', title: 'Café de Sartén con Huevos y Jamón', details: '10 MINUTOS / 195 CALORÍAS' },
        { imgSrc: 'https://picsum.photos/id/211/400/300', title: 'Pizza Rápida de Sartén', details: '3 INGREDIENTES / 207 CALORÍAS' },
        { imgSrc: 'https://picsum.photos/id/234/400/300', title: 'Panqueque Fit de Plátano', details: '7 MINUTOS / 183 CALORÍAS' },
        { imgSrc: 'https://picsum.photos/id/342/400/300', title: 'Omelette de Jamón Tostado', details: '9 MINUTOS / 125 CALORÍAS' },
        { imgSrc: 'https://picsum.photos/id/1080/400/300', title: 'Ensalada de Frutas Digestiva', details: '6 FRUTAS / 120 CALORÍAS' },
        { imgSrc: 'https://picsum.photos/id/658/400/300', title: 'Pan Cremoso Gratinado', details: '8 MINUTOS / 170 CALORÍAS' },
    ];
    return (
        <section className="py-16 md:py-24 bg-[#F9F7F3]">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Un Vistazo a Tus Nuevos Desayunos</h2>
                    <p className="text-lg text-gray-600 mt-2">Comer saludable nunca se vio (ni supo) tan bien.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {recipes.map(recipe => <RecipeCard key={recipe.title} {...recipe} />)}
                </div>
                 <div className="text-center mt-12">
                     <p className="text-2xl font-semibold text-gray-700">¡Y más de 200 otras opciones te esperan!</p>
                </div>
            </div>
        </section>
    );
};
