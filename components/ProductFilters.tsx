'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '@/data/products';

interface ProductFiltersProps {
  products: Product[];
  onFilterChange: (filteredProducts: Product[]) => void;
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({ products, onFilterChange }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');

  // Définition propre des catégories disponibles pour les onglets
  const categories = ['Tous', 'iphone', 'samsung', 'accessoire'];

  useEffect(() => {
    const filtered = products.filter((product) => {
      // Filtrage par texte (nom du produit)
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      // Filtrage par catégorie
      const matchesCategory =
        selectedCategory === 'Tous' || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    onFilterChange(filtered);
  }, [searchQuery, selectedCategory, products, onFilterChange]);

  return (
    <div className="w-full space-y-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
      {/* Barre de recherche textuelle */}
      <div className="relative">
        <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
          <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </span>
        <input
          type="text"
          className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-base focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all text-slate-800"
          placeholder="Rechercher un modèle ou accessoire..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Catégories - Navigation horizontale fluide sur mobile */}
      <div>
        <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
          Filtrer par catégorie
        </label>
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize whitespace-nowrap transition-all active:scale-95 ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {category === 'iphone' ? 'iPhones' : category === 'samsung' ? 'Samsung' : category === 'accessoire' ? 'Accessoires' : 'Tous'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};