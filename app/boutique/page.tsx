// src/app/boutique/page.tsx
'use client';

import { useState } from 'react';
import { iphonesData, Product } from '@/data/products';

export default function Boutique() {
  const whatsappNumber = "243972685669";
  
  // État pour la catégorie sélectionnée ('all', 'iphone', 'samsung', 'accessoire')
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Filtrer les produits selon la catégorie choisie
  const filteredProducts = selectedCategory === 'all' 
    ? iphonesData 
    : iphonesData.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)] py-12">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* En-tête de la page */}
        <div className="text-center mb-12">
          <h1 className="text-[var(--text-display)] font-extrabold text-gradient-brand mb-4">
            Notre Catalogue complet
          </h1>
          <p className="text-[var(--text-lead)] text-[var(--color-text-light)] max-w-xl mx-auto">
            Trouvez les meilleurs smartphones et accessoires d'origine disponibles immédiatement à Lubumbashi et Kolwezi.
          </p>
        </div>

        {/* Barre de Filtres */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all cursor-pointer ${
              selectedCategory === 'all' 
                ? 'bg-[var(--blue-fonce)] text-white' 
                : 'bg-[var(--color-gray-50)] border border-[var(--color-border)] hover:bg-[var(--blue-clair)]'
            }`}
          >
            Tous les produits ({iphonesData.length})
          </button>
          
          <button
            onClick={() => setSelectedCategory('iphone')}
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all cursor-pointer ${
              selectedCategory === 'iphone' 
                ? 'bg-[var(--blue-fonce)] text-white' 
                : 'bg-[var(--color-gray-50)] border border-[var(--color-border)] hover:bg-[var(--blue-clair)]'
            }`}
          >
            iPhones
          </button>

          <button
            onClick={() => setSelectedCategory('samsung')}
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all cursor-pointer ${
              selectedCategory === 'samsung' 
                ? 'bg-[var(--blue-fonce)] text-white' 
                : 'bg-[var(--color-gray-50)] border border-[var(--color-border)] hover:bg-[var(--blue-clair)]'
            }`}
          >
            Samsung
          </button>

          <button
            onClick={() => setSelectedCategory('accessoire')}
            className={`px-5 py-2.5 rounded-full font-semibold text-sm transition-all cursor-pointer ${
              selectedCategory === 'accessoire' 
                ? 'bg-[var(--blue-fonce)] text-white' 
                : 'bg-[var(--color-gray-50)] border border-[var(--color-border)] hover:bg-[var(--blue-clair)]'
            }`}
          >
            Accessoires
          </button>
        </div>

        {/* Grille de Produits dynamique */}
        {filteredProducts.length === 0 ? (
          <p className="text-center text-[var(--color-text-light)] py-12">Aucun produit disponible dans cette catégorie pour le moment.</p>
        ) : (
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div key={product.id} className="card flex flex-col justify-between">
                
                {/* Image & Tag d'état */}
                <div className="relative w-full aspect-square bg-[var(--color-gray-50)] rounded-[var(--radius-default)] overflow-hidden mb-6 flex items-center justify-center border border-[var(--color-border)]/30">
                  {product.condition && (
                    <span className={`absolute top-3 left-3 z-10 ${
                      product.condition === 'Neuf' ? 'badge-blue' : 'badge-green'
                    }`}>
                      {product.condition}
                    </span>
                  )}
                  
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Infos produit */}
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-[var(--text-subtitle)] font-bold mb-0">{product.name}</h3>
                    <p className="text-[var(--text-subtitle)] font-extrabold text-[var(--blue-fonce)] mb-0">
                      ${product.priceUSD}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-2 text-[var(--text-small)] text-[var(--color-text-light)]">
                    {product.storage && (
                      <>
                        <span>{product.storage}</span>
                        <span>•</span>
                      </>
                    )}
                    {product.description && (
                      <>
                        <span className="truncate max-w-[180px]">{product.description}</span>
                        <span>•</span>
                      </>
                    )}
                    <span className={product.available ? "text-[var(--green-accent)] font-medium" : "text-red-500 font-medium"}>
                      {product.available ? "En stock" : "Rupture"}
                    </span>
                  </div>
                </div>

                {/* Bouton Commander */}
                <div className="mt-6">
                  <a
                    href={`https://wa.me/${whatsappNumber}?text=Bonjour%20iPhone%20Congo,%20je%20souhaite%20commander%20l'article%20suivant%20:%20${encodeURIComponent(product.name)}%20au%20prix%20de%20$${product.priceUSD}.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full text-center block bg-[var(--color-gray-50)] hover:bg-[var(--blue-fonce)] hover:text-white text-[var(--color-text)] font-semibold py-3 px-4 rounded-[var(--radius-default)] border border-[var(--color-border)] transition-all"
                  >
                    Commander via WhatsApp
                  </a>
                </div>

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}