
import { Product } from './types';

export const CATEGORIES = [
  { id: 'machine', name: 'Станки', icon: '🔧' },
  { id: 'tooling', name: 'Оснастка', icon: '🔩' },
  { id: 'tool', name: 'Инструмент', icon: '📐' },
  { id: 'consumable', name: 'Расходные материалы', icon: '📦' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Токарный станок с ЧПУ MT-500',
    category: 'machine',
    description: 'Высокоточный токарный центр для серийного производства.',
    specs: { 'Макс. диаметр': '500мм', 'Мощность': '15кВт', 'ЧПУ': 'Fanuc' },
    imageUrl: 'https://picsum.photos/seed/lathe/600/400'
  },
  {
    id: '2',
    name: 'Фрезерный центр VMC-850',
    category: 'machine',
    description: 'Вертикально-фрезерный обрабатывающий центр.',
    specs: { 'Перемещение X/Y/Z': '850/500/550', 'Шпиндель': '12000 об/мин' },
    imageUrl: 'https://picsum.photos/seed/milling/600/400'
  },
  {
    id: '3',
    name: 'Твердосплавные фрезы ProCut',
    category: 'tool',
    description: 'Высокопроизводительные фрезы для закаленной стали.',
    specs: { 'Материал': 'ВК8', 'Покрытие': 'TiAlN' },
    imageUrl: 'https://picsum.photos/seed/cutter/600/400'
  },
  {
    id: '4',
    name: 'Прецизионные тиски 150мм',
    category: 'tooling',
    description: 'Станочные тиски повышенной точности.',
    specs: { 'Ширина губок': '150мм', 'Усилие зажима': '40кН' },
    imageUrl: 'https://picsum.photos/seed/vice/600/400'
  }
];
