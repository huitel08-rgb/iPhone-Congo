"use client"; // Obligatoire pour gérer l'ouverture/fermeture au clic

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Smartphone } from 'lucide-react';

export default function Navbar() {
  // L'état qui sait si le menu mobile est ouvert (true) ou fermé (false)
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { label: "Accueil", href: "/" },
    { label: "Boutique", href: "/boutique" },
    { label: "À Propos", href: "/about" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5 h-16">
      <div className="max-w-7xl mx-auto h-full px-4 flex items-center justify-between">
        
        {/* LOGO & TITRE */}
        <Link href="/" className="flex items-center gap-2 font-bold text-white text-lg">
          <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20">
            <Smartphone className="w-5 h-5 text-blue-400" />
          </div>
          <span>iPhone Congo</span>
        </Link>

        {/* NAVIGATION ORDINATEUR (Cachée sur mobile) */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.href} 
              href={link.href} 
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a 
            href="https://wa.me/243972685669" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="px-4 py-2 text-xs font-semibold bg-emerald-500 text-white rounded-xl hover:bg-emerald-600 transition-colors"
          >
            WhatsApp Line
          </a>
        </div>

        {/* BOUTON BURGER (Visible UNIQUEMENT sur mobile, large zone de clic) */}
        <button 
          onClick={toggleMenu}
          aria-label="Toggle Menu"
          className="block md:hidden p-3 -mr-2 text-zinc-400 hover:text-white transition-colors min-w-[44px] min-h-[44px]"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* RÈGLE PRO : LE MENU COULISSANT MOBILE */}
      {/* On utilise des classes dynamiques pour l'afficher ou le cacher proprement */}
      <div className={`
        fixed inset-0 top-16 bg-zinc-950 z-40 px-6 py-8 transition-all duration-300 ease-in-out md:hidden
        ${isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 -translate-y-4 pointer-events-none'}
      `}>
        <div className="flex flex-col gap-5">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)} // Ferme le menu dès qu'on clique sur un lien
              className="text-xl font-semibold text-zinc-200 hover:text-white py-3 border-b border-white/5 flex items-center justify-between"
            >
              {link.label}
              <span className="text-zinc-600 text-sm">→</span>
            </Link>
          ))}
          
          {/* Bouton WhatsApp exclusif mobile en bas du menu */}
          <a
            href="https://wa.me/243972685669"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 w-full h-12 flex items-center justify-center bg-emerald-500 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/10"
          >
            Discuter sur WhatsApp
          </a>
        </div>
      </div>

    </nav>
  );
}