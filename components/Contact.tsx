
import React, { useState, useEffect } from 'react';
import { getCompanyLocation } from '../services/geminiService';
import { GroundingChunk } from '../types';

const Contact: React.FC = () => {
  const [locationData, setLocationData] = useState<{ text: string, chunks?: GroundingChunk[] } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLocation = async () => {
      try {
        navigator.geolocation.getCurrentPosition(
          async (pos) => {
            const data = await getCompanyLocation(pos.coords.latitude, pos.coords.longitude);
            setLocationData(data);
            setLoading(false);
          },
          async () => {
            const data = await getCompanyLocation();
            setLocationData(data);
            setLoading(false);
          }
        );
      } catch (e) {
        setLoading(false);
      }
    };
    fetchLocation();
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <h1 className="text-4xl font-bold mb-12">Контакты</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-xl font-bold mb-4 text-orange-600">Свяжитесь с нами</h2>
            <div className="space-y-4">
              <div className="flex items-start space-x-4">
                <div className="text-orange-600 mt-1">📍</div>
                <div>
                  <p className="font-semibold text-slate-900 text-lg">Наш офис</p>
                  <p className="text-slate-600">г. Москва, ул. Машиностроителей, д. 42</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-orange-600 mt-1">📞</div>
                <div>
                  <p className="font-semibold text-slate-900 text-lg">Телефон</p>
                  <p className="text-slate-600">+7 (495) 000-00-00</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="text-orange-600 mt-1">✉️</div>
                <div>
                  <p className="font-semibold text-slate-900 text-lg">Email</p>
                  <p className="text-slate-600">info@metaltech.ru</p>
                </div>
              </div>
            </div>
          </div>

          <form className="bg-slate-900 p-8 rounded-2xl text-white shadow-xl">
            <h2 className="text-xl font-bold mb-6">Оставить заявку</h2>
            <div className="space-y-4">
              <input type="text" placeholder="Ваше имя" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 outline-none" />
              <input type="email" placeholder="Email" className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 outline-none" />
              <textarea placeholder="Ваш запрос" rows={4} className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-orange-500 outline-none"></textarea>
              <button className="w-full bg-orange-600 hover:bg-orange-700 py-3 rounded-lg font-bold transition">Отправить</button>
            </div>
          </form>
        </div>

        <div className="flex flex-col h-full">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex-grow min-h-[400px]">
            <h3 className="text-lg font-bold mb-4">Карта и геолокация (AI Инфо)</h3>
            {loading ? (
              <div className="h-full flex items-center justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-slate-600 italic">"{locationData?.text}"</p>
                {locationData?.chunks && (
                  <div className="space-y-2 mt-4">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Ссылки на карты:</p>
                    {locationData.chunks.map((chunk, i) => (
                      chunk.maps && (
                        <a 
                          key={i} 
                          href={chunk.maps.uri} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center space-x-2 text-orange-600 hover:underline font-medium"
                        >
                          <span>🗺️</span>
                          <span>{chunk.maps.title}</span>
                        </a>
                      )
                    ))}
                  </div>
                )}
              </div>
            )}
            <div className="mt-8 bg-slate-100 rounded-xl overflow-hidden h-[300px] flex items-center justify-center text-slate-400">
              <p>Интерактивная карта (Заглушка)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
