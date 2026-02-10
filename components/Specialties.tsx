import React from 'react';
import { Section } from './ui/Section';
import { Activity, Zap, Heart, UserCheck, Stethoscope, Dumbbell, Trophy, ScanLine } from 'lucide-react';
import { Service } from '../../types';

const services: Service[] = [
  {
    id: 1,
    title: "Elite Sports Rehab",
    description: "Gespecialiseerde revalidatieprogramma's voor topatleten om terug te keren op het hoogste niveau.",
    icon: <Trophy className="w-6 h-6" />
  },
  {
    id: 2,
    title: "Musculoskeletal Ultrasound",
    description: "Echografie om spieren, pezen en gewrichten in beeld te brengen voor een nauwkeurige diagnose.",
    icon: <ScanLine className="w-6 h-6" />
  },
  {
    id: 3,
    title: "Shockwave Therapy",
    description: "Innovatieve behandeling met geluidsgolven voor chronische peesklachten en pijnvermindering.",
    icon: <Zap className="w-6 h-6" />
  },
  {
    id: 4,
    title: "Dry Needling",
    description: "Het aanprikken van spierknopen (triggerpoints) voor directe ontspanning en functieherstel.",
    icon: <Activity className="w-6 h-6" />
  },
  {
    id: 5,
    title: "Orthopaedic Rehab",
    description: "Uitgebreide revalidatie na operaties of bij orthopedische klachten voor optimaal herstel.",
    icon: <UserCheck className="w-6 h-6" />
  },
  {
    id: 6,
    title: "Personal Training",
    description: "Training van de hoogste kwaliteit met eersteklas materialen en persoonlijke begeleiding.",
    icon: <Dumbbell className="w-6 h-6" />
  },
  {
    id: 7,
    title: "Elite Sports Training",
    description: "High-intensity coaching om kracht, snelheid en agility te optimaliseren voor topcompetitie.",
    icon: <Stethoscope className="w-6 h-6" />
  },
  {
    id: 8,
    title: "Sport- & Fascia Massage",
    description: "Therapeutische technieken gericht op bindweefsel en spieren voor beter herstel en mobiliteit.",
    icon: <Heart className="w-6 h-6" />
  }
];

export const Specialties: React.FC = () => {
  return (
    <Section id="specialisaties" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Mijn Skills & Expertises
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Van topsportrevalidatie tot geavanceerde diagnostiek met echografie.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="group p-8 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-white hover:border-blue-100 transition-all duration-300 hover:shadow-xl hover:shadow-blue-900/5 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform group-hover:translate-x-0 translate-x-4">
                <div className="w-16 h-16 bg-blue-50 rounded-full blur-xl"></div>
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-blue-600 mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300 group-hover:text-blue-500 group-hover:border-blue-200">
                {service.icon}
              </div>
              
              <h3 className="text-xl font-semibold text-slate-900 mb-3">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 text-sm">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="mt-16 flex justify-center">
            <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}
                className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-slate-900 px-8 font-medium text-white transition-all duration-300 hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20"
            >
                <span className="mr-2">Maak nu een afspraak</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">→</span>
            </button>
        </div>
      </div>
    </Section>
  );
};