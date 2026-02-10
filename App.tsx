import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Process } from './components/Process';
import { Testimonials } from './components/Testimonials';
import { Specialties } from './components/Specialties';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Logo } from './components/ui/Logo';
import { Menu, X } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Over mij', id: 'about' },
    { name: 'Werkwijze', id: 'werkwijze' },
    { name: 'Ervaringen', id: 'ervaringen' },
    { name: 'Expertises', id: 'specialisaties' },
    { name: 'Contact', id: 'contact' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-200 selection:text-blue-900">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'bg-white/90 backdrop-blur-md border-b border-slate-200/50 py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <Logo />
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-slate-200/50 shadow-sm gap-8">
               {navItems.map((item) => (
                   <button 
                      key={item.name}
                      onClick={() => scrollToSection(item.id)}
                      className="text-sm font-medium text-slate-600 hover:text-blue-600 transition-colors relative group"
                   >
                      {item.name}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
                   </button>
               ))}
            </div>

            {/* CTA & Mobile Toggle */}
            <div className="flex items-center gap-4">
              <button 
                  onClick={() => scrollToSection('contact')}
                  className={`hidden sm:block px-6 py-2.5 rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95 ${scrolled || mobileMenuOpen ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'bg-white text-slate-900 shadow-md'}`}
              >
                  Afspraak maken
              </button>

              <button 
                className="lg:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-100 shadow-xl p-6 flex flex-col gap-4 animate-in slide-in-from-top-5 duration-200">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-lg font-medium text-slate-600 hover:text-blue-600 hover:bg-slate-50 p-4 rounded-xl transition-all"
                >
                  {item.name}
                </button>
              ))}
              <button 
                  onClick={() => scrollToSection('contact')}
                  className="w-full mt-2 bg-blue-600 text-white py-4 rounded-xl font-semibold shadow-lg shadow-blue-600/20 active:scale-[0.98] transition-transform"
              >
                  Direct een afspraak maken
              </button>
            </div>
          )}
        </div>
      </nav>

      <main>
        <Hero />
        <About />
        <Process />
        <Testimonials />
        <Specialties />
        <Contact />
      </main>

      <Footer />
      {/* @ts-ignore */}
      <elevenlabs-convai agent-id="agent_8701kh2562ree8gv26za2wd5q548"></elevenlabs-convai>
    </div>
  );
};

export default App;