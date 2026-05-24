import React from 'react';

const SectionTitle = ({ title, subtitle, light = false }) => (
  <div className="mb-16 text-center">
    <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 ${light ? 'text-white' : 'text-slate-900'}`}>
      {title}
    </h2>
    <div className="h-1.5 w-24 bg-blue-600 mx-auto rounded-full mb-6"></div>
    {subtitle && <p className={`max-w-2xl mx-auto ${light ? 'text-slate-300' : 'text-slate-600'}`}>{subtitle}</p>}
  </div>
);

const Expertise = () => {
  const galleryItems = [
    { img: "https://images.unsplash.com/photo-1544006659-f0b21f04cb1d", label: "Micro-Soudure" },
    { img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97", label: "Dev Ops" },
    { img: "https://images.unsplash.com/photo-1588508065123-287b28e013da", label: "Data Recovery" },
    { img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c", label: "Web Architecture" }
  ];

  return (
    <section id="expertise" className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <SectionTitle light title="Notre Expertise en Action" subtitle="Qualité de soudure millimétrée et code propre." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {galleryItems.map((item, idx) => (
            <div key={idx} className="group relative h-72 rounded-3xl overflow-hidden cursor-pointer">
              <img src={`${item.img}?auto=format&fit=crop&q=80&w=600`} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt={item.label} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 opacity-60"></div>
              <div className="absolute bottom-6 left-6">
                <span className="text-sm font-bold bg-blue-600 px-3 py-1 rounded-full uppercase tracking-widest">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;