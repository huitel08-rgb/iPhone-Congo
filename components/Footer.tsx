import Link from 'next/link';
import { MapPin, Clock, ShieldCheck, MessageCircle, Smartphone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-zinc-950 border-t border-white/5 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        
        {/* GRILLE PRINCIPALE */}
        {/* Mobile: 1 seule colonne avec un grand espace (gap-10) pour le pouce */}
        {/* Ordinateur: 4 colonnes parfaitement alignées (md:grid-cols-4) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 mb-12">
          
          {/* COLONNE 1: BRAND & MISSION */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 font-bold text-white text-base">
              <div className="p-2 bg-blue-500/10 rounded-xl border border-blue-500/20">
                <Smartphone className="w-4 h-4 text-blue-400" />
              </div>
              <span>iPhone Congo</span>
            </div>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              Votre partenaire de confiance en RDC pour l'acquisition de smartphones 100% authentiques et certifiés. Qualité premium et service après-vente garanti.
            </p>
          </div>

          {/* COLONNE 2: NOS AGENCES (Optimisées pour la RDC) */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider">Nos Agences</h3>
            <ul className="flex flex-col gap-3">
              <li className="flex items-start gap-2 text-xs">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-zinc-200 font-medium">Lubumbashi</p>
                  <p className="text-zinc-500">Centre-ville, Haut-Katanga</p>
                </div>
              </li>
              <li className="flex items-start gap-2 text-xs">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="text-zinc-200 font-medium">Kolwezi</p>
                  <p className="text-zinc-500">Avenue principale, Lualaba</p>
                </div>
              </li>
            </ul>
          </div>

          {/* COLONNE 3: HORAIRES */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider">Disponibilité</h3>
            <div className="flex items-start gap-2 text-xs">
              <Clock className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="flex flex-col gap-1">
                <p className="text-zinc-200 font-medium">Lundi - Samedi</p>
                <p className="text-zinc-500">08h30 - 18h00</p>
                <p className="text-emerald-400/80 text-[11px] font-medium bg-emerald-500/5 border border-emerald-500/10 px-2 py-0.5 rounded-md w-fit mt-1">
                  Service client WhatsApp 24/7
                </p>
              </div>
            </div>
          </div>

          {/* COLONNE 4: LIENS UTILES & SÉCURITÉ */}
          <div className="flex flex-col gap-4">
            <h3 className="text-white font-semibold text-xs uppercase tracking-wider">Confiance</h3>
            <ul className="flex flex-col gap-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-white transition-colors flex items-center gap-1.5 py-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-zinc-500" />
                  Garantie & Authenticité
                </Link>
              </li>
              <li>
                <a 
                  href="https://wa.me/243972685669" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-white transition-colors flex items-center gap-1.5 py-1"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-zinc-500" />
                  Contacter le Manager
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* LIGNE DE SÉPARATION & COPYRIGHT */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left text-xs text-zinc-600">
          <p>© {currentYear} iPhone Congo. Tous droits réservés.</p>
          <p className="text-[11px] bg-zinc-900 px-3 py-1 rounded-full border border-white/5 text-zinc-500">
            Conçu pour le réseau mobile de la RDC 🇨🇩
          </p>
        </div>

      </div>
    </footer>
  );
}