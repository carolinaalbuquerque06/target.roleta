import React, { useState } from 'react';

const LogoPlaceholder: React.FC = () => {
  const [imageError, setImageError] = useState(false);
  
  // Caminho da imagem na pasta solicitada
  const logoPath = "logos/logo.png";

  return (
    <div className="flex items-center justify-center p-4 pb-2 w-full">
      <style>{`
        /* DEFINIÇÕES PARA O SVG DE FALLBACK */
        .logo-target {
            display: flex;
            align-items: center;
            font-family: 'Montserrat', 'Arial Black', sans-serif;
            text-transform: uppercase;
        }
        .logo-symbol {
            position: relative;
            width: 100px;
            height: 100px;
            margin-right: 10px;
            flex-shrink: 0;
        }
        .logo-symbol::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border-radius: 50%;
            background: linear-gradient(135deg, #d8d8d8, #a0a0a0);
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
        }
        .logo-symbol::after {
            content: '';
            position: absolute;
            top: 10px;
            left: 10px;
            width: 80px;
            height: 80px;
            border-radius: 50%;
            background: radial-gradient(circle at center, #106ba1 0%, #163f5b 100%);
            border: 4px solid #fff;
        }
        .logo-text {
            position: relative;
            font-size: 55px;
            font-weight: 900;
            letter-spacing: -2px;
            color: #19274c;
            z-index: 10;
            line-height: 1;
        }
        .logo-text::before {
            content: 'TARGET';
            position: absolute;
            top: 0;
            left: 0;
            -webkit-text-stroke: 4px white; 
            text-stroke: 4px white;
            color: transparent;
            z-index: -1;
            clip-path: polygon(0% 0%, 50% 0%, 50% 100%, 0% 100%);
        }
      `}</style>
      
      <div className="w-full max-w-[300px] flex justify-center items-center filter drop-shadow-xl transition-transform duration-500">
        {!imageError ? (
          <img 
            src={logoPath} 
            alt="Logo Target"
            onError={() => setImageError(true)}
            className="w-full h-auto object-contain max-h-[120px]"
          />
        ) : (
          /* FALLBACK: SVG GERADO VIA CÓDIGO SE A IMAGEM NÃO FOR ENCONTRADA */
          <div className="transform scale-75 sm:scale-90 md:scale-100 origin-center">
            <div className="logo-target">
                <div className="logo-symbol"></div>
                <span className="logo-text">TARGET</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LogoPlaceholder;