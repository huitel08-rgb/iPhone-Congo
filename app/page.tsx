// src/app/page.tsx
import Link from 'next/link';
import { iphonesData } from '@/data/products';
import { MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { Smartphone, Tablet, Plug2 } from 'lucide-react';

export default function Home() {
  const whatsappNumber = "243972685669";

  // On extrait uniquement les 3 premiers produits phares pour l'accueil
  const featuredProducts = iphonesData.slice(0, 3);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      
      {/* 1. SECTION HERO (En-tête percutant) */}
      <section className="section-padding max-w-7xl mx-auto px-6 text-center pt-20 pb-16">
        <div className="inline-flex items-center gap-2 badge-blue mb-6">
          <span className="w-2 h-2 rounded-full bg-[var(--green-accent)] animate-pulse"></span>
          <span>Lubumbashi & Kolwezi 🇨🇩</span>
        </div>
        
        <h1 className="text-hero text-gradient-brand max-w-4xl mx-auto mb-6 font-extrabold tracking-tight">
          Mieux vous servir est notre devoir.
        </h1>
        
        <p className="text-[var(--text-lead)] text-[var(--color-text-light)] max-w-2xl mx-auto mb-10 leading-relaxed">
          Découvrez notre sélection de smartphones d'origine et d'accessoires certifiés. 
          Bénéficiez d'un service de vente de confiance et d'un support technique de pointe en RDC.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/boutique" className="btn-primary w-full sm:w-auto text-center px-8 py-4 rounded-[var(--radius-default)] font-semibold shadow-lg shadow-[var(--blue-fonce)]/20 hover:scale-102 transition-all">
            Explorer le Catalogue
          </Link>
          <a 
            href={`https://wa.me/${whatsappNumber}?text=Bonjour%20iPhone%20Congo,%20je%20souhaite%20avoir%20des%20informations.`}
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-outline w-full sm:w-auto text-center flex items-center justify-center gap-2 px-8 py-4 rounded-[var(--radius-default)] font-semibold transition-all"
          >
            Discuter sur WhatsApp →
          </a>
        </div>
      </section>

      {/* 2. SECTION CHIFFRES ET GARANTIES */}
      <section className="max-w-7xl mx-auto px-6 py-8 border-y border-[var(--color-border)]/20 bg-zinc-900/30 backdrop-blur">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <ShieldCheck className="w-8 h-8 text-blue-500"/>
            <div>
              <h4 className="font-bold text-white mb-0.5">100% Authentique</h4>
              <p className="text-xs text-[var(--color-text-light)] mb-0">Appareils d'origine testés et certifiés</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
           <Wrench className="w-8 h-8 text-emerald-500"/>
            <div>
              <h4 className="font-bold text-white mb-0.5">Support Expert</h4>
              <p className="text-xs text-[var(--color-text-light)] mb-0">Diagnostics précis et service après-vente dédié</p>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <MapPin className="w-8 h-8 text-amber-500"/>
            <div>
              <h4 className="font-bold text-white mb-0.5">Proximité Totale</h4>
              <p className="text-xs text-[var(--color-text-light)] mb-0">3 Agences à Lubumbashi et Kolwezi</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECTION PARCOURIR PAR MARQUE / CATÉGORIE */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-2">Achetez par Catégorie</h2>
          <p className="text-[var(--color-text-light)]">Trouvez rapidement le produit qui correspond à vos besoins.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          
          {/* Carte iPhone */}
          <Link href="/boutique?categorie=iphone" className="group relative overflow-hidden bg-zinc-900 border border-[var(--color-border)]/30 p-8 rounded-3xl hover:border-[var(--blue-fonce)] transition-all">
            <div className="absolute -right-4 -bottom-4 text-8xl text-zinc-800 font-bold group-hover:scale-110 transition-transform"></div>
            <h3 className="text-xl font-bold text-white mb-2">Gamme iPhone</h3>
            <p className="text-xs text-[var(--color-text-light)] max-w-[200px]">Du modèle XR au dernier iPhone 17 Pro Max.</p>
            <span className="inline-block mt-6 text-xs font-semibold text-[var(--blue-fonce)] group-hover:underline">Découvrir {"→"}</span>
          </Link>

          {/* Carte Samsung */}
          <Link href="/boutique?categorie=samsung" className="group relative overflow-hidden bg-zinc-900 border border-[var(--color-border)]/30 p-8 rounded-3xl hover:border-[var(--blue-fonce)] transition-all">
            <div className="absolute -right-2 -bottom-2 text-7xl opacity-15 font-black tracking-tighter text-white group-hover:scale-110 transition-transform">SAMSUNG</div>
            <h3 className="text-xl font-bold text-white mb-2">Séries Samsung</h3>
            <p className="text-xs text-[var(--color-text-light)] max-w-[200px]">Performances Ultra et designs pliables d'exception.</p>
            <span className="inline-block mt-6 text-xs font-semibold text-[var(--blue-fonce)] group-hover:underline">Découvrir {"→"}</span>
          </Link>

          {/* Carte Accessoires */}
          <Link href="/boutique?categorie=accessoires" className="group relative overflow-hidden bg-zinc-900 border border-[var(--color-border)]/30 p-8 rounded-3xl hover:border-[var(--blue-fonce)] transition-all">
            <Smartphone className="absolute -right-4 -bottom-4 w-28 h-28 text-zinc-800/40" />
            <h3 className="text-xl font-bold text-white mb-2">Accessoires</h3>
            <p className="text-xs text-[var(--color-text-light)] max-w-[200px]">Boîtiers de charge rapide, câbles d'origine et AirPods.</p>
            <span className="inline-block mt-6 text-xs font-semibold text-[var(--blue-fonce)] group-hover:underline">Découvrir {"→"}</span>
          </Link>

        </div>
      </section>

      {/* 4. SECTION ARRIVAGES RÉCENTS */}
      <section className="max-w-7xl mx-auto px-6 py-12 border-t border-[var(--color-border)]/20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between pb-6 mb-12">
          <div>
            <h2 className="text-2xl font-bold text-white">Arrivages Vedettes</h2>
            <p className="text-sm text-[var(--color-text-light)] mt-1">
              Une sélection exclusive de nos derniers modèles disponibles.
            </p>
          </div>
          <Link href="/boutique" className="mt-4 sm:mt-0 font-semibold text-[var(--blue-fonce)] hover:underline flex items-center gap-1 text-sm">
            Voir le catalogue complet {"→"}
          </Link>
        </div>

        {/* Grille des cartes produits */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <div key={product.id} className="card flex flex-col justify-between p-5 bg-zinc-900/40 rounded-2xl border border-[var(--color-border)]/20">
              
              {/* Image & Tag d'état */}
              <div className="relative w-full aspect-square bg-zinc-900/80 rounded-xl overflow-hidden mb-6 flex items-center justify-center border border-[var(--color-border)]/20">
                <span className={`absolute top-3 left-3 z-10 text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-md ${
                  product.condition === 'Neuf' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                }`}>
                  {product.condition}
                </span>
                
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-4/5 w-4/5 object-contain transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Contenu et Prix */}
              <div>
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-white mb-0">{product.name}</h3>
                  <p className="text-lg font-extrabold text-[var(--blue-fonce)] mb-0">
                    ${product.priceUSD}
                  </p>
                </div>
                
                <div className="flex items-center gap-2 text-xs text-[var(--color-text-light)]">
                  <span>Mémoire : {product.storage}</span>
                  <span>•</span>
                  <span className={product.available ? "text-[var(--green-accent)] font-medium" : "text-red-500 font-medium"}>
                    {product.available ? "Disponible" : "Rupture"}
                  </span>
                </div>
              </div>

              {/* Action exclusive WhatsApp */}
              <div className="mt-6">
                <a
                  href={`https://wa.me/${whatsappNumber}?text=Bonjour%20iPhone%20Congo,%20je%20suis%20intéressé(e)%20par%20l'${encodeURIComponent(product.name)}%20(${product.storage})%20affiché%20à%20$${product.priceUSD}.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full text-center block bg-zinc-900 hover:bg-[var(--blue-fonce)] hover:text-white text-white text-sm font-semibold py-3 px-4 rounded-xl border border-[var(--color-border)]/40 transition-all"
                >
                  Commander via WhatsApp
                </a>
              </div>

            </div>
          ))}
        </div>
      </section>

      {/* 5. SECTION NOTRE EXPERTISE TECHNIQUE */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t border-[var(--color-border)]/20 mb-12">
        <div className="bg-gradient-to-r from-zinc-900 to-black border border-[var(--color-border)]/20 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Besoin d'un diagnostic ou d'une réparation ?</h3>
            <p className="text-sm text-[var(--color-text-light)] leading-relaxed mb-0">
              Chez iPhone Congo, nous ne faisons pas que de la vente. Nos techniciens experts 
              maîtrisent la micro-soudure et le diagnostic de cartes mères. Acheter chez nous, 
              c'est s'assurer d'un support technique irréprochable et durable.
            </p>
          </div>
          <a 
            href={`https://wa.me/${whatsappNumber}?text=Bonjour%20iPhone%20Congo,%20j'ai%20besoin%20d'un%20support%20technique%20ou%20d'une%20réparation.`}
            target="_blank" 
            rel="noopener noreferrer" 
            className="btn-primary whitespace-nowrap px-6 py-4 rounded-xl font-semibold shadow-md text-sm text-center w-full md:w-auto"
          >
            Contacter le Labo Technique
          </a>
        </div>
      </section>

    </div>
  );
}