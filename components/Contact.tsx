import React, { useState } from 'react';
import { Section } from './ui/Section';
import { Button } from './ui/Button';
import { MapPin, Mail, Clock, Send, MessageSquare, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // Use FormSubmit.co for backend-less form submission
      // This sends the email to fysiofloris@gmail.com and an auto-reply to the user
      const response = await fetch("https://formsubmit.co/ajax/fysiofloris@gmail.com", {
        method: "POST",
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email, // Required for auto-response to user
          message: formState.message,
          _subject: `Nieuwe aanvraag via website: ${formState.name}`,
          _template: 'table',
          _autoresponse: 'Bedankt voor je bericht. We hebben je aanvraag ontvangen en nemen zo spoedig mogelijk contact met je op.' 
        })
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        throw new Error("Er ging iets mis met versturen.");
      }
    } catch (error) {
      console.error("Form error:", error);
      alert("Er is helaas iets misgegaan. Probeer het later opnieuw of stuur direct een mail naar fysiofloris@gmail.com.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <Section id="contact" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
        <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-200/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-200/20 rounded-full blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Info */}
          <div className="space-y-10">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl mb-4">
                Klaar om te beginnen?
              </h2>
              <p className="text-lg text-slate-600">
                Neem contact op voor een intakegesprek of als je vragen hebt over de behandelmethoden.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                    <MapPin className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Locatie</h3>
                  <p className="text-slate-600">Fysioklein</p>
                  <p className="text-slate-600">Frederik van Eedenplein 4</p>
                  <p className="text-slate-600">2394EB Hazerswoude-Rijndijk</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                    <Mail className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">Email</h3>
                  <a href="mailto:fysiofloris@gmail.com" className="text-slate-600 hover:text-blue-600 transition-colors">fysiofloris@gmail.com</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                    <MessageSquare className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">WhatsApp / Telefoon</h3>
                  <a href="https://wa.me/31617437382" className="text-slate-600 hover:text-blue-600 transition-colors">06 1743 7382</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                 <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100">
                    <Clock className="w-6 h-6 text-emerald-500" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">Openingstijden</h3>
                  <ul className="text-sm text-slate-600 space-y-1">
                      <li className="flex justify-between w-48"><span>Maandag:</span> <span>10:30 - 21:00</span></li>
                      <li className="flex justify-between w-48"><span>Dinsdag:</span> <span>07:30 - 17:30</span></li>
                      <li className="flex justify-between w-48"><span>Woensdag:</span> <span>08:00 - 16:00</span></li>
                      <li className="flex justify-between w-48"><span>Donderdag:</span> <span>07:30 - 14:30</span></li>
                      <li className="flex justify-between w-48"><span>Vrijdag:</span> <span>08:00 - 12:00</span></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-8 rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-100">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Bedankt, {formState.name}!</h3>
                <p className="text-slate-600 mb-4">
                  Je bericht is succesvol verzonden naar Floris.
                </p>
                <div className="bg-blue-50 text-blue-800 text-sm px-4 py-3 rounded-lg max-w-xs mx-auto mb-6">
                  We hebben een bevestiging van ontvangst gestuurd naar: <br/>
                  <span className="font-semibold">{formState.email}</span>
                </div>
                <p className="text-slate-500 text-sm">Ik neem zo snel mogelijk contact met je op.</p>
                <button 
                  onClick={resetForm}
                  className="mt-8 text-blue-600 hover:underline"
                >
                  Nog een bericht sturen
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">Naam</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-slate-200 border focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
                    placeholder="Jouw naam"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-slate-200 border focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200"
                    placeholder="jouw@email.nl"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">Bericht / Klacht</label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border-slate-200 border focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all duration-200 resize-none"
                    placeholder="Waar kan ik je mee helpen?"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                  />
                </div>
                <Button 
                    type="submit" 
                    className="w-full justify-center py-4"
                    disabled={isSubmitting}
                >
                  {isSubmitting ? 'Versturen...' : (
                      <>Verstuur Bericht <Send className="w-4 h-4 ml-2" /></>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </Section>
  );
};