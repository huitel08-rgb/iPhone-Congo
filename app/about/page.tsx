'use client';
import Link from 'next/link';
import { ShieldCheck, Wrench, MapPin, Users, Award, ArrowRight } from 'lucide-react';

export default function About() {
  const whatsappNumber = "243972685669";

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      
      {/* 1. EN-TÊTE HERO */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-16 text-center">
        <div className="inline-flex items-center gap-2 badge-blue mb-4">
          <span>Qui sommes-nous ?</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold text-gradient-brand mb-6 tracking-tight">
          L'Histoire d'iPhone Congo
        </h1>
        <p className="text-lg text-[var(--color-text-light)] max-w-3xl mx-auto leading-relaxed">
          Fondé avec la vision de transformer l'accès à la technologie de pointe en République Démocratique du Congo, 
          iPhone Congo est bien plus qu'une simple boutique : c'est un gage de confiance, d'authenticité et d'excellence technique.
        </p>
      </section>

      {/* 2. NOTRE HISTOIRE (Le récit) */}
      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-zinc-900/30 border border-[var(--color-border)]/20 rounded-3xl p-8 md:p-12 space-y-6">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users className="text-[var(--blue-fonce)] w-6 h-6" /> Notre Parcours
          </h2>
          <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
            Au départ, constatant la difficulté de trouver des smartphones d'origine garantis et un service après-vente fiable à Lubumbashi, nous avons décidé de créer une structure transparente. Nous avons compris que l'achat d'un téléphone haut de gamme est un investissement important pour vous.
          </p>
          <p className="text-sm text-[var(--color-text-light)] leading-relaxed">
            C'est pourquoi nous avons bâti un réseau d'approvisionnement strict pour ne proposer que des appareils 100% authentiques, certifiés et rigoureusement testés. Aujourd'hui, notre croissance nous permet de vous accueillir dans nos agences de **Lubumbashi** et **Kolwezi**, avec la même obsession : votre satisfaction.
          </p>
        </div>
      </section>

      {/* 3. NOS VALEURS & EXPERTISE (Grille moderne avec icônes) */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-2">Pourquoi nous faire confiance ?</h2>
          <p className="text-sm text-[var(--color-text-light)]">Les piliers qui font la réputation d'iPhone Congo chaque jour.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Carte 1: Authenticité */}
          <div className="relative overflow-hidden bg-zinc-900/60 border border-[var(--color-border)]/20 p-8 rounded-2xl group hover:border-[var(--blue-fonce)] transition-all">
            <Award className="absolute -right-4 -bottom-4 w-24 h-24 text-blue-500/5 group-hover:scale-110 transition-transform" />
            <div className="p-3 bg-blue-500/10 rounded-xl w-fit border border-blue-500/20 mb-6">
              <ShieldCheck className="w-6 h-6 text-blue-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Qualité Certifiée</h3>
            <p className="text-xs text-[var(--color-text-light)] leading-relaxed">
              Chaque smartphone, qu'il soit neuf ou reconditionné, passe par un protocole de test strict. Zéro contrefaçon, uniquement de l'origine.
            </p>
          </div>

          {/* Carte 2: Micro-soudure & Labo */}
          <div className="relative overflow-hidden bg-zinc-900/60 border border-[var(--color-border)]/20 p-8 rounded-2xl group hover:border-[var(--blue-fonce)] transition-all">
            <Wrench className="absolute -right-4 -bottom-4 w-24 h-24 text-emerald-500/5 group-hover:scale-110 transition-transform" />
            <div className="p-3 bg-emerald-500/10 rounded-xl w-fit border border-emerald-500/20 mb-6">
              <Wrench className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Savoir-Faire Technique</h3>
            <p className="text-xs text-[var(--color-text-light)] leading-relaxed">
              Notre laboratoire est spécialisé dans le diagnostic avancé de cartes mères et la micro-soudure. Nous réparons ce que les autres abandonnent.
            </p>
          </div>

          {/* Carte 3: Proximité locale */}
          <div className="relative overflow-hidden bg-zinc-900/60 border border-[var(--color-border)]/20 p-8 rounded-2xl group hover:border-[var(--blue-fonce)] transition-all">
            <MapPin className="absolute -right-4 -bottom-4 w-24 h-24 text-red-500/5 group-hover:scale-110 transition-transform" />
            <div className="p-3 bg-red-500/10 rounded-xl w-fit border border-red-500/20 mb-6">
              <MapPin className="w-6 h-6 text-red-400" />
            </div>
            <h3 className="text-lg font-bold text-white mb-2">Présence en RDC</h3>
            <p className="text-xs text-[var(--color-text-light)] leading-relaxed">
              Avec 3 agences physiques à Lubumbashi et Kolwezi, nous assurons un service de proximité et un support après-vente toujours accessible.
            </p>
          </div>

        </div>
      </section>

      {/* 4. APPEL À L'ACTION (CTA) */}
      <section className="max-w-4xl mx-auto px-6 py-12 mb-16 text-center">
        <div className="bg-gradient-to-b from-zinc-900 to-black border border-[var(--color-border)]/20 rounded-3xl p-8 md:p-12">
          <h3 className="text-2xl font-bold text-white mb-4">Prêt à trouver votre prochain smartphone ?</h3>
          <p className="text-sm text-[var(--color-text-light)] mb-8 max-w-xl mx-auto">
            Explorez notre boutique en ligne ou contactez directement nos techniciens pour un service sur-mesure.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/boutique" className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm">
              Visiter la Boutique <ArrowRight className="w-4 h-4" />
            </Link>
            <a 
              href={`https://wa.me/${whatsappNumber}?text=Bonjour%20iPhone%20Congo,%20je%20souhaite%20en%20savoir%20plus%20sur%20vos%20services.`}
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-outline w-full sm:w-auto px-6 py-3 rounded-xl font-semibold text-sm"
            >
              Nous écrire sur WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}