import React from 'react';
import { Section } from './ui/Section';
import { Star } from 'lucide-react';
import { Testimonial } from '../../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sanne de Vries",
    role: "Marathonloper",
    text: "Dankzij Joost kan ik weer pijnvrij hardlopen na een slepende knieblessure. Zijn analyse was spot-on en de oefeningen waren heel effectief.",
    rating: 5
  },
  {
    id: 2,
    name: "Mark Jansen",
    role: "Kantoormedewerker",
    text: "Ik liep al maanden met rugklachten. Na drie behandelingen en een goed advies over mijn werkhouding ben ik van mijn klachten af.",
    rating: 5
  },
  {
    id: 3,
    name: "Lisa Bakker",
    role: "Crossfit Atleet",
    text: "Joost begrijpt sporters. Hij zegt niet 'stop met sporten', maar zoekt naar manieren om verantwoord door te gaan tijdens herstel.",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  return (
    <Section id="ervaringen" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-16 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          Verhalen van cliënten
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Resultaten waar we samen trots op zijn.
        </p>
      </div>

      <div className="relative w-full overflow-x-auto pb-10 hide-scrollbar flex gap-6 px-6 lg:px-[max(2rem,calc((100vw-80rem)/2))] snap-x snap-mandatory">
        {testimonials.map((t) => (
          <div 
            key={t.id} 
            className="snap-center shrink-0 w-[300px] sm:w-[400px] p-8 rounded-2xl bg-white border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 hover:-translate-y-1"
          >
            <div className="flex gap-1 mb-4">
              {[...Array(t.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <p className="text-slate-700 italic mb-6 leading-relaxed">"{t.text}"</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-500">
                {t.name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
                <p className="text-slate-500 text-xs">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
        {/* Spacer for right padding */}
        <div className="w-1 shrink-0" />
      </div>
    </Section>
  );
};