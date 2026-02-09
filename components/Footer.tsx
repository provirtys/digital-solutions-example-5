
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-600 flex items-center justify-center rounded-sm font-bold text-white">M</div>
            <span className="text-xl font-bold tracking-tight text-white">METALTECH</span>
          </div>
          <p className="text-sm">
            Комплексное оснащение предприятий оборудованием и инструментом. Высокая точность, надежный сервис.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-bold mb-4">Продукция</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-orange-500">Станки с ЧПУ</a></li>
            <li><a href="#" className="hover:text-orange-500">Токарный инструмент</a></li>
            <li><a href="#" className="hover:text-orange-500">Фрезерный инструмент</a></li>
            <li><a href="#" className="hover:text-orange-500">Оснастка</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Компания</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-orange-500">О нас</a></li>
            <li><a href="#" className="hover:text-orange-500">Сервис</a></li>
            <li><a href="#" className="hover:text-orange-500">Техподдержка</a></li>
            <li><a href="#" className="hover:text-orange-500">Карьера</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-4">Подписка</h4>
          <p className="text-sm mb-4">Получайте технические статьи и акции первыми.</p>
          <div className="flex">
            <input type="email" placeholder="Email" className="bg-slate-800 border-none rounded-l-lg px-4 py-2 text-sm w-full focus:ring-1 focus:ring-orange-500" />
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-r-lg">OK</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-xs">
        <p>© 2024 MetalTech Solutions. Все права защищены. Разработка сайта - AI Studio.</p>
      </div>
    </footer>
  );
};

export default Footer;
