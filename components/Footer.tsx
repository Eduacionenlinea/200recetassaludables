
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} Nutri Recetas. Todos los derechos reservados.</p>
        <p className="text-sm text-gray-400 mt-2">
          Este sitio no está afiliado a Facebook ni a ninguna entidad de Facebook. Una vez que sales de Facebook, la responsabilidad no es de ellos sino de nuestro sitio.
        </p>
      </div>
    </footer>
  );
};
