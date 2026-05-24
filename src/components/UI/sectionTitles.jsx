import React from 'react';

/**
 * Composant pour les titres de section standardisés
 * @param {string} title - Le titre principal
 * @param {string} subtitle - Le texte descriptif optionnel
 * @param {boolean} light - Si vrai, le texte s'adapte aux fonds sombres
 */
const SectionTitle = ({ title, subtitle, light = false }) => (
  <div className="mb-16 text-center">
    <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 uppercase tracking-tighter ${
      light ? 'text-white' : 'text-slate-900'
    }`}>
      {title}
    </h2>
    <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full mb-6"></div>
    {subtitle && (
      <p className={`max-w-2xl mx-auto text-lg leading-relaxed ${
        light ? 'text-slate-300' : 'text-slate-600'
      }`}>
        {subtitle}
      </p>
    )}
  </div>
);

export default SectionTitle;