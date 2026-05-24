import React from 'react';
import { CheckCircle2 } from 'lucide-react';

/**
 * Carte de service avec icône et liste de fonctionnalités
 * @param {lucide-icon} icon - L'icône Lucide à afficher
 * @param {string} title - Nom du service
 * @param {string} description - Description courte
 * @param {string[]} items - Liste des points clés
 * @param {boolean} dark - Style sombre pour la variante Hardware
 */
const ServiceCard = ({ icon: Icon, title, description, items, dark = false }) => (
  <div className={`group p-10 rounded-[2.5rem] border transition-all duration-500 hover:-translate-y-2 ${
    dark 
    ? 'bg-slate-900 border-slate-800 text-white shadow-2xl hover:shadow-blue-900/20' 
    : 'bg-white border-slate-100 text-slate-900 shadow-xl shadow-slate-200/50 hover:shadow-slate-300'
  }`}>
    {/* Conteneur d'icône */}
    <div className={`w-16 h-16 flex items-center justify-center rounded-2xl mb-8 shadow-lg transition-transform group-hover:scale-110 ${
      dark ? 'bg-blue-500 text-white' : 'bg-blue-600 text-white'
    }`}>
      <Icon size={32} />
    </div>

    <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">{title}</h3>
    
    <p className={`mb-8 leading-relaxed ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
      {description}
    </p>

    {/* Liste des caractéristiques */}
    <ul className="space-y-4">
      {items.map((item, idx) => (
        <li key={idx} className="flex items-center text-sm font-bold uppercase tracking-wide">
          <CheckCircle2 size={20} className="text-blue-500 mr-4 flex-shrink-0" />
          <span className={dark ? 'text-slate-300' : 'text-slate-700'}>{item}</span>
        </li>
      ))}
    </ul>
  </div>
);

export default ServiceCard;