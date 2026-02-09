
import React from 'react';

interface HeroProps {
  onExplore: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExplore }) => {
  return (
    <section className="relative h-[80vh] flex items-center overflow-hidden bg-slate-900">
      {/* Background Image Placeholder with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/seed/industrial/1920/1080" 
          alt="Industrial machinery" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full">
        <div className="max-w-2xl">
          <span className="inline-block px-3 py-1 bg-orange-600 text-white text-xs font-bold uppercase tracking-wider rounded mb-4">
            Надежный поставщик с 2010 года
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6">
            Инновации в <span className="text-orange-500">металлообработке</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 leading-relaxed">
            Поставляем высокотехнологичные станки, оснастку и инструмент от ведущих мировых производителей. Полный цикл сервиса и техподдержки.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button 
              onClick={onExplore}
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-bold text-lg transition shadow-xl"
            >
              Смотреть каталог
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-lg font-bold text-lg transition">
              Наши услуги
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
