import React from 'react';
import { Section } from './ui/Section';
import { Calendar, ClipboardList, Stethoscope, Activity, Trophy, CheckCircle, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    id: 1,
    title: "Afspraak Maken",
    description: "Plan eenvoudig online of telefonisch je eerste afspraak in. Geen verwijsbrief nodig.",
    icon: <Calendar className="w-5 h-5 text-white" />,
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "Screening & Intake",
    description: "Een uitgebreid gesprek en eerste check om jouw klachten en hulpvraag helder te krijgen.",
    icon: <ClipboardList className="w-5 h-5 text-white" />,
    color: "bg-emerald-500"
  },
  {
    id: 3,
    title: "Diagnose",
    description: "Grondig lichamelijk onderzoek om de oorzaak van de pijn vast te stellen.",
    icon: <Stethoscope className="w-5 h-5 text-white" />,
    color: "bg-blue-600"
  },
  {
    id: 4,
    title: "Behandeling",
    description: "Een mix van manuele therapie, oefeningen en advies, specifiek voor jouw lichaam.",
    icon: <Activity className="w-5 h-5 text-white" />,
    color: "bg-emerald-600"
  },
  {
    id: 5,
    title: "Return to Play",
    description: "Functionele training om weer op je oude niveau (of beter) te presteren.",
    icon: <Trophy className="w-5 h-5 text-white" />,
    color: "bg-blue-700"
  },
  {
    id: 6,
    title: "Einde Traject",
    description: "Je bent hersteld! We evalueren het proces en je krijgt tips voor preventie.",
    icon: <CheckCircle className="w-5 h-5 text-white" />,
    color: "bg-slate-900"
  }
];

export const Process: React.FC = () => {
  return (
    <Section id="werkwijze" className="py-24 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Jouw weg naar herstel
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Een helder stappenplan, zodat je precies weet waar je aan toe bent.
          </p>
        </div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-200 via-emerald-200 to-slate-200 md:-translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-0">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={step.id} className={`relative flex items-center md:justify-between ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  
                  {/* Spacer for desktop layout to push content to side */}
                  <div className="hidden md:block w-5/12"></div>

                  {/* Icon Node */}
                  <div className="absolute left-0 md:left-1/2 w-8 h-8 md:w-10 md:h-10 rounded-full border-4 border-white shadow-md flex items-center justify-center z-10 md:-translate-x-1/2 transform translate-x-0 bg-white">
                    <div className={`w-full h-full rounded-full flex items-center justify-center ${step.color} transform transition-transform duration-500 hover:scale-110`}>
                        {step.icon}
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className="ml-12 md:ml-0 w-full md:w-5/12 pl-4 md:pl-0">
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className={`p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow duration-300 relative group`}
                    >
                      {/* Little arrow pointing to center (desktop only for simplicity logic) */}
                      <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-4 h-4 bg-white border-b border-l border-slate-100 transform rotate-45 ${isEven ? '-right-2 border-r-0 border-t-0' : '-left-2 border-b-0 border-l-0 border-t border-r'}`}></div>
                      
                      <div className="flex items-center gap-3 mb-2">
                         <span className={`text-xs font-bold px-2 py-1 rounded text-white ${step.color} bg-opacity-90`}>
                             Stap {step.id}
                         </span>
                         <h3 className="text-lg font-bold text-slate-900">{step.title}</h3>
                      </div>
                      <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                        {step.description}
                      </p>
                    </motion.div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* End CTA */}
          <div className="mt-16 flex justify-center relative z-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth'})}
                className="bg-slate-900 text-white px-8 py-3 rounded-full font-medium shadow-lg shadow-blue-900/10 flex items-center gap-2 group"
              >
                Start jouw traject
                <ArrowDown className="w-4 h-4 group-hover:translate-y-1 transition-transform" />
              </motion.button>
          </div>
        </div>
      </div>
    </Section>
  );
};