
import React from 'react';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: any) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const navItems = [
    { id: 'home', label: 'Главная' },
    { id: 'catalog', label: 'Каталог' },
    { id: 'consultant', label: 'ИИ-Консультант' },
    { id: 'contact', label: 'Контакты' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-slate-200 z-50">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center space-x-2 cursor-pointer"
          onClick={() => onNavigate('home')}
        >
          <div className="w-8 h-8 bg-orange-600 flex items-center justify-center rounded-sm font-bold text-white">M</div>
          <span className="text-xl font-bold tracking-tight text-slate-800">METALTECH</span>
        </div>
        
        <div className="hidden md:flex space-x-8">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-sm font-medium transition-colors ${
                currentPage === item.id ? 'text-orange-600' : 'text-slate-600 hover:text-orange-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <a href="tel:+74950000000" className="hidden sm:block text-sm font-semibold text-slate-900">
            +7 (495) 000-00-00
          </a>
          <button 
            onClick={() => onNavigate('consultant')}
            className="bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-orange-700 transition shadow-sm"
          >
            Запрос
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
