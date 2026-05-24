import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = ({ handleSubmit }) => (
  <section id="contact" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4">
      <div className="bg-slate-900 rounded-[3rem] overflow-hidden flex flex-col lg:flex-row shadow-2xl border border-slate-800">
        {/* Infos de contact */}
        <div className="lg:w-2/5 p-12 lg:p-16 bg-gradient-to-br from-blue-900 to-slate-950 text-white">
          <h2 className="text-4xl font-black mb-8 italic uppercase tracking-tighter">Contactez le groupe<span className="text-blue-500">.</span></h2>
          <p className="text-blue-100/70 mb-12 text-lg">Prêt à sécuriser votre infrastructure ou réparer vos équipements critiques ?</p>
          
          <div className="space-y-10">
            <div className="flex items-start space-x-6">
              <div className="bg-white/10 p-3 rounded-2xl"><Mail className="text-blue-400" /></div>
              <div><div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Email direct</div><div className="text-lg font-medium">hello@visionix.group</div></div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="bg-white/10 p-3 rounded-2xl"><Phone className="text-blue-400" /></div>
              <div><div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Support technique</div><div className="text-lg font-medium">+225 XX XX XX XX XX</div></div>
            </div>
          </div>
        </div>

        {/* Formulaire */}
        <div className="lg:w-3/5 p-12 lg:p-16 bg-white">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input type="text" required placeholder="Votre Nom" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all" />
              <input type="email" required placeholder="Votre Email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all" />
            </div>
            <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-600 outline-none">
              <option>Développement Software</option>
              <option>Réparation Hardware / Micro-soudure</option>
              <option>Audit de Sécurité</option>
            </select>
            <textarea rows="4" required placeholder="Comment pouvons-nous vous aider ?" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-200 focus:border-blue-600 focus:ring-4 focus:ring-blue-50 outline-none transition-all"></textarea>
            <button type="submit" className="w-full bg-slate-900 text-white font-black py-5 rounded-2xl shadow-xl hover:bg-blue-600 transition-all uppercase tracking-[0.2em] active:scale-95">
              Envoyer la requête
            </button>
          </form>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;