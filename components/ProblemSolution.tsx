
import React from 'react';

const CrossIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

export const ProblemSolution: React.FC = () => {
    const problems = [
        "Falta de opciones saludables para desayunar.",
        "Dificultad para perder peso comiendo bien.",
        "Recetas 'saludables' que no tienen sabor.",
        "Poco tiempo en las mañanas para cocinar.",
        "Dietas que te dejan con hambre y sin energía.",
    ];
    const solutions = [
        "Cardápio creado por una nutricionista certificada.",
        "Más de 200 opciones saludables y deliciosas.",
        "Bajísimas en calorías para perder peso.",
        "Un sabor nuevo cada día sin aburrirte.",
        "Hechas en menos de 15 minutos.",
        "Nutrición completa para empezar el día con todo.",
    ];
    return (
        <section className="py-16 md:py-24 bg-gray-800 text-white">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-start">
                    <div className="bg-gray-700 p-8 rounded-lg">
                        <h3 className="text-2xl font-bold mb-6 text-center">¿Te Suena Familiar?</h3>
                        <ul className="space-y-4">
                            {problems.map(problem => (
                                <li key={problem} className="flex items-center text-lg"><CrossIcon /> {problem}</li>
                            ))}
                        </ul>
                    </div>
                     <div className="bg-green-600 p-8 rounded-lg">
                        <h3 className="text-2xl font-bold mb-6 text-center">La Solución Definitiva Para Tus Mañanas</h3>
                        <ul className="space-y-4">
                            {solutions.map(solution => (
                                <li key={solution} className="flex items-center text-lg"><CheckIcon /> {solution}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
};
