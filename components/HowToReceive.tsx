
import React from 'react';

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

export const HowToReceive: React.FC = () => {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2 text-center md:text-left">
                         <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">¿Cómo Recibiré las Recetas?</h2>
                         <ul className="space-y-3 text-lg text-gray-700">
                             <li className="flex items-start"><CheckIcon /> <div><strong>Acceso Inmediato:</strong> Recibes el acceso por E-mail y WhatsApp justo después de confirmar tu compra.</div></li>
                             <li className="flex items-start"><CheckIcon /> <div><strong>Multiplataforma:</strong> Puedes ver las recetas en tu celular, tablet o computadora.</div></li>
                             <li className="flex items-start"><CheckIcon /> <div><strong>Para Siempre:</strong> El acceso es vitalicio. ¡Nunca lo perderás!</div></li>
                             <li className="flex items-start"><CheckIcon /> <div><strong>Opcional:</strong> Si lo prefieres, también puedes imprimir el recetario.</div></li>
                         </ul>
                    </div>
                    <div className="md:w-1/2">
                         <img src="https://picsum.photos/seed/devices/600/400" alt="Recetas en varios dispositivos" className="rounded-lg shadow-xl" />
                    </div>
                </div>
            </div>
        </section>
    );
};
