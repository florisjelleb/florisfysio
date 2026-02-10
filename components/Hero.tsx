import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center md:justify-start md:pt-40 lg:justify-center lg:pt-20 overflow-hidden px-6 pt-20 pb-28 sm:pb-0">
      {/* Background Ambience */}
      <div className="absolute inset-0 w-full h-full bg-[#F8FAFC]">
        {/* Soft Animated Gradient Blobs */}
        <motion.div 
          style={{ y: y1 }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-blue-200/20 rounded-full blur-[100px] mix-blend-multiply animate-pulse" 
        />
        <motion.div 
          style={{ y: y2 }}
          className="absolute bottom-[10%] right-[-10%] w-[40vw] h-[40vw] bg-emerald-200/20 rounded-full blur-[100px] mix-blend-multiply" 
        />
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        
        {/* Shooting Star / Beam Effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[1px] h-[100px] bg-gradient-to-b from-transparent via-blue-400 to-transparent opacity-20 rotate-45 animate-[pulse_3s_infinite]" />
          <div className="absolute top-1/3 right-1/3 w-[1px] h-[150px] bg-gradient-to-b from-transparent via-emerald-400 to-transparent opacity-20 -rotate-12 animate-[pulse_4s_infinite]" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-blue-200 bg-blue-50/50 text-blue-700 text-sm font-medium mb-6 backdrop-blur-sm">
            Professionele Fysiotherapie & Revalidatie
          </span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-900 leading-[1.1]"
        >
          Investeer in een <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-emerald-500">
            pijnvrije toekomst.
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed"
        >
          Herstel is meer dan alleen symptoombestrijding. Samen werken we aan duurzame oplossingen zodat jij je weer vrij kunt bewegen en je doelen kunt bereiken.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Button onClick={scrollToContact} className="w-full sm:w-auto text-lg py-4 px-10">
            Maak een afspraak
            <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
          <Button variant="secondary" className="w-full sm:w-auto text-lg py-4 px-10" onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})}>
            Lees meer over Floris
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        style={{ opacity }}
        className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
        onClick={() => document.getElementById('about')?.scrollIntoView({behavior: 'smooth'})}
      >
        <span className="text-sm font-medium text-slate-400 uppercase tracking-widest text-[10px]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="w-5 h-5 text-slate-400" />
        </motion.div>
      </motion.div>
    </div>
  );
};