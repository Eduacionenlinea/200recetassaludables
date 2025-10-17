
import React from 'react';

interface TestimonialCardProps {
    imgSrc: string;
    name: string;
    handle: string;
    text: string;
}

const TestimonialCard: React.FC<TestimonialCardProps> = ({ imgSrc, name, handle, text }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg h-full flex flex-col">
        <div className="flex items-center mb-4">
            <img src={imgSrc} alt={name} className="w-14 h-14 rounded-full mr-4 object-cover" />
            <div>
                <p className="font-bold text-gray-800">{name}</p>
                <p className="text-sm text-gray-500">{handle}</p>
            </div>
        </div>
        <p className="text-gray-600 flex-grow">"{text}"</p>
    </div>
);


export const SocialProof: React.FC = () => {
    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Mira lo que dicen quienes ya lo probaron</h2>
                     <p className="text-lg text-gray-600 mt-2">Más de 5,000 personas felices ya transformaron sus mañanas.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <TestimonialCard 
                        imgSrc="https://picsum.photos/id/1011/100/100"
                        name="Simone Freitas"
                        handle="@simone_f"
                        text="Amé cada receta, ¡ya hice varias! Hoy preparé el pastelito proteico de taza para tomar con un café y quedó increíble."
                    />
                     <TestimonialCard 
                        imgSrc="https://picsum.photos/id/1012/100/100"
                        name="Samantha Alves"
                        handle="@samantha.alves"
                        text="¡Súper tip! Probé las recetas de la Nutri Maria hoy en el desayuno y quedaron espectaculares. Fáciles, saludables y con muchísimo sabor."
                    />
                     <TestimonialCard 
                        imgSrc="https://picsum.photos/id/1013/100/100"
                        name="Mirian Gonçalves"
                        handle="@mirian_goncalves"
                        text="¡La Nutri Maria se luce con las recetas! Estoy amando cada desayuno saludable sin sacrificar el sabor. ¡Es un cambio total!"
                    />
                </div>
            </div>
        </section>
    );
};
