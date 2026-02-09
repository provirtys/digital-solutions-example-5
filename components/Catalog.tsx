
import React from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface CatalogProps {
  limit?: number;
}

const Catalog: React.FC<CatalogProps> = ({ limit }) => {
  const displayedProducts = limit ? PRODUCTS.slice(0, limit) : PRODUCTS;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {displayedProducts.map((product) => (
        <div key={product.id} className="group bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-2xl transition duration-300 flex flex-col">
          <div className="relative h-48 overflow-hidden">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
            />
            <div className="absolute top-2 right-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-1 rounded">
              {product.category.toUpperCase()}
            </div>
          </div>
          <div className="p-5 flex-grow">
            <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition">
              {product.name}
            </h3>
            <p className="text-sm text-slate-500 mb-4 line-clamp-2">
              {product.description}
            </p>
            <div className="space-y-1">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="flex justify-between text-xs">
                  <span className="text-slate-400">{key}:</span>
                  <span className="font-medium text-slate-700">{value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="p-5 border-t border-slate-100 mt-auto">
            <button className="w-full bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-700 font-semibold py-2 rounded-md transition">
              Запросить КП
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Catalog;
