'use client';

import React from 'react';

export function UkPopularCities() {
  const cities = {
    birmingham: {
      name: 'Birmingham',
      image: 'https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1000&q=85',
      caption: 'Gas Street Basin & historic waterways',
    },
    london: {
      name: 'London',
      image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=800&q=85',
      caption: 'Tower Bridge & Westminster skyline',
    },
    bristol: {
      name: 'Bristol',
      image: 'https://images.unsplash.com/photo-1543832923-44667a44c804?auto=format&fit=crop&w=800&q=85',
      caption: 'Clifton Suspension Bridge & Avon Gorge',
    },
    manchester: {
      name: 'Manchester',
      image: 'https://images.unsplash.com/photo-1515586838455-8f8f940d6853?auto=format&fit=crop&w=800&q=85',
      caption: 'Castlefield basin & cultural hub',
    },
    liverpool: {
      name: 'Liverpool',
      image: 'https://images.unsplash.com/photo-1582234372722-50d7ccc30ebd?auto=format&fit=crop&w=800&q=85',
      caption: 'Royal Albert Dock & maritime heritage',
    },
  };

  return (
    <section id="uk-popular-cities" className="space-y-6 scroll-mt-24">
      {/* Header exactly*/}
      <div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Popular Cities
        </h2>
        <div className="w-12 h-1 bg-[#585CE5] rounded-full mt-2" />
      </div>

      {/* Asymmetric 3-Column Masonry Mosaic*/}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Column 1: Birmingham (Tall Card spanning full height) */}
        <div className="group relative h-[320px] md:h-[424px] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer select-none">
          <img
            src={cities.birmingham.image}
            alt={cities.birmingham.name}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent transition-opacity group-hover:from-black/90" />
          
          <div className="absolute bottom-5 left-5 right-5">
            <h3 className="text-2xl font-black text-white tracking-tight drop-shadow-md">
              {cities.birmingham.name}
            </h3>
            <p className="text-xs text-white/75 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {cities.birmingham.caption}
            </p>
          </div>
        </div>

        {/* Column 2: London (Top) & Bristol (Bottom) */}
        <div className="flex flex-col gap-4 h-full">
          {/* London */}
          <div className="group relative h-[204px] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer select-none">
            <img
              src={cities.london.image}
              alt={cities.london.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity group-hover:from-black/90" />
            
            <div className="absolute bottom-4 left-5 right-5">
              <h3 className="text-xl font-black text-white tracking-tight drop-shadow-md">
                {cities.london.name}
              </h3>
              <p className="text-xs text-white/75 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {cities.london.caption}
              </p>
            </div>
          </div>

          {/* Bristol */}
          <div className="group relative h-[204px] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer select-none">
            <img
              src={cities.bristol.image}
              alt={cities.bristol.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity group-hover:from-black/90" />
            
            <div className="absolute bottom-4 left-5 right-5">
              <h3 className="text-xl font-black text-white tracking-tight drop-shadow-md">
                {cities.bristol.name}
              </h3>
              <p className="text-xs text-white/75 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {cities.bristol.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Column 3: Manchester (Top) & Liverpool (Bottom) */}
        <div className="flex flex-col gap-4 h-full">
          {/* Manchester */}
          <div className="group relative h-[204px] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer select-none">
            <img
              src={cities.manchester.image}
              alt={cities.manchester.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity group-hover:from-black/90" />
            
            <div className="absolute bottom-4 left-5 right-5">
              <h3 className="text-xl font-black text-white tracking-tight drop-shadow-md">
                {cities.manchester.name}
              </h3>
              <p className="text-xs text-white/75 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {cities.manchester.caption}
              </p>
            </div>
          </div>

          {/* Liverpool */}
          <div className="group relative h-[204px] rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer select-none">
            <img
              src={cities.liverpool.image}
              alt={cities.liverpool.name}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent transition-opacity group-hover:from-black/90" />
            
            <div className="absolute bottom-4 left-5 right-5">
              <h3 className="text-xl font-black text-white tracking-tight drop-shadow-md">
                {cities.liverpool.name}
              </h3>
              <p className="text-xs text-white/75 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {cities.liverpool.caption}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
