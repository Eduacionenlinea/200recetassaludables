
import React, { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-200 py-4">
      <button
        className="w-full flex justify-between items-center text-left text-lg font-semibold text-gray-800"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>{question}</span>
        <span className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
        </span>
      </button>
      {isOpen && (
        <div className="mt-4 text-gray-600">
          {answer}
        </div>
      )}
    </div>
  );
};


export const FAQ: React.FC = () => {
    const faqs = [
        { question: '¿Las recetas tienen de verdad buen sabor?', answer: '¡Absolutamente! Cada receta fue creada por nuestra nutricionista con un doble objetivo: ser saludable y deliciosa. Usamos combinaciones de ingredientes y especias que garantizan un sabor increíble sin añadir calorías extras.' },
        { question: '¿Son recetas realmente saludables?', answer: 'Sí. Todas las recetas están balanceadas, son bajas en calorías y están llenas de nutrientes esenciales. Están diseñadas para ayudarte a perder peso, ganar energía y sentirte bien.' },
        { question: '¿Las recetas sirven para toda la familia?', answer: '¡Por supuesto! Son desayunos deliciosos y nutritivos que le encantarán a todos en casa, incluyendo a los niños. Es una excelente manera de mejorar los hábitos alimenticios de toda la familia.' },
        { question: '¿Son fáciles de hacer?', answer: 'Extremadamente fáciles. Fueron pensadas para personas con poco tiempo o sin experiencia en la cocina. Los pasos son claros, sencillos y rápidos.' },
        { question: '¿Necesito ser un experto en la cocina?', answer: 'Para nada. Si sabes usar una sartén y una licuadora, ya tienes todo lo necesario para preparar el 99% de las recetas. ¡No se requieren habilidades de chef!' },
        { question: '¿La lista de ingredientes es accesible?', answer: 'Sí, utilizamos ingredientes comunes que puedes encontrar en cualquier supermercado. No tendrás que buscar en tiendas especializadas ni gastar una fortuna.' },
    ];
    return (
        <section className="py-16 md:py-24 bg-[#F9F7F3]">
            <div className="container mx-auto px-6 max-w-3xl">
                <div className="text-center mb-12">
                     <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Preguntas Frecuentes</h2>
                </div>
                <div>
                    {faqs.map(faq => <FAQItem key={faq.question} {...faq} />)}
                </div>
            </div>
        </section>
    );
};
