
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Catalog from './components/Catalog';
import AIConsultant from './components/AIConsultant';
import Contact from './components/Contact';
import Footer from './components/Footer';

type Page = 'home' | 'catalog' | 'consultant' | 'contact';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onExplore={() => setCurrentPage('catalog')} />
            <div className="max-w-7xl mx-auto py-16 px-4">
              <h2 className="text-3xl font-bold mb-8 border-l-4 border-orange-600 pl-4">Популярные категории</h2>
              <Catalog limit={4} />
              <div className="mt-12 text-center">
                <button 
                  onClick={() => setCurrentPage('catalog')}
                  className="bg-slate-900 text-white px-8 py-3 rounded-lg hover:bg-slate-800 transition shadow-lg"
                >
                  Перейти в полный каталог
                </button>
              </div>
            </div>
          </>
        );
      case 'catalog':
        return (
          <div className="max-w-7xl mx-auto py-12 px-4">
            <h1 className="text-4xl font-bold mb-8">Каталог оборудования и инструмента</h1>
            <Catalog />
          </div>
        );
      case 'consultant':
        return <AIConsultant />;
      case 'contact':
        return <Contact />;
      default:
        return <Hero onExplore={() => setCurrentPage('catalog')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow pt-16">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
