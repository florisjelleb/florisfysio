import React, { useState } from 'react';
import { Section } from './ui/Section';

export const About: React.FC = () => {
  // We use state to manage the image source. 
  // It tries the local file first, but falls back to a placeholder if it fails to load.
  const [imgSrc, setImgSrc] = useState("/floris-outdoor.jpg");

  const timeline = [
    {
      year: "2016",
      title: "Start Opleiding Fysiotherapie",
      desc: "Start van de 4,5-jarige bacheloropleiding aan de Hogeschool Utrecht, inclusief 2 jaar intensieve stage en specialisatie in onderste extremiteit."
    },
    {
      year: "2019",
      title: "Praktijkervaring & Topsport",
      desc: "Verdieping in het werkveld door stages bij praktijken gespecialiseerd in (top)sport, waar de passie voor sportrevalidatie ontstond."
    },
    {
      year: "2021",
      title: "Diploma Behaald",
      desc: "Succesvolle afronding van de studie en startklaar om de theoretische kennis om te zetten in professionele zorg."
    },
    {
      year: "2021",
      title: "MTP Fysiotherapie",
      desc: "Start van de carrière in Alphen aan den Rijn. Directe doorontwikkeling via cursussen in echografie, shockwave en dry needling."
    },
    {
      year: "2024",
      title: "Fysioklein",
      desc: "Werkzaam in Hazerswoude-Rijndijk. Focus op orthopedische revalidatie en verdere specialisatie."
    }
  ];

  return (
    <Section id="about" className="py-24 sm:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Text Content */}
          <div className="order-2 lg:order-1 space-y-12">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-6">
                Hallo, ik ben Floris. <br />
                <span className="text-slate-400">Jouw partner in topsport en herstel.</span>
              </h2>
              
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  Floris is een therapeut die zijn uitgebreide ervaring als fanatiek sporter inzet om zijn patiënten te inspireren en te motiveren.
                  Zijn missie is om jou naar een nog hoger niveau van gezondheid en fitheid te brengen dan voor je blessure.
                </p>
                <p>
                  Hij gelooft sterk in een samenwerkingsgerichte aanpak, waarbij jullie samen de kern van het probleem identificeren en aanpakken met een actieve en uitgebreide behandelstrategie.
                  Floris is zich ervan bewust dat echte, blijvende genezing meer vereist dan alleen een snelle oplossing.
                </p>
                <p>
                  Zijn betrokkenheid bij topsport, met name flag football, heeft zijn passie voor fysiotherapie aangewakkerd. 
                  In zijn vrije tijd is Floris-Jelle een enthousiaste beoefenaar van diverse activiteiten, variërend van fitness en flag football tot golf, padel, wielrennen, skaten en hardlopen.
                </p>
              </div>
            </div>

            {/* Timeline */}
            <div className="space-y-8 relative pl-8 border-l-2 border-slate-100">
               {timeline.map((item, idx) => (
                   <div key={idx} className="relative">
                       <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-white bg-blue-500 shadow-sm" />
                       <span className="text-xs font-bold text-blue-600 uppercase tracking-wider bg-blue-50 px-2 py-1 rounded inline-block mb-1">{item.year}</span>
                       <h4 className="text-lg font-bold text-slate-900">{item.title}</h4>
                       <p className="text-slate-600 text-sm mt-1">{item.desc}</p>
                   </div>
               ))}
            </div>
          </div>

          {/* Image Card */}
          <div className="order-1 lg:order-2 lg:sticky lg:top-32">
            <div className="relative group perspective-1000">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-100 to-emerald-100 rounded-2xl transform rotate-3 scale-105 opacity-20 group-hover:rotate-6 transition-transform duration-500 ease-out"></div>
                {/* Adjusted aspect ratio to be wider (4:3) to fit the landscape outdoor photo better */}
                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 transform transition-transform duration-500 group-hover:-translate-y-2 bg-slate-100 aspect-square sm:aspect-[4/3]">
                {/* 
                    Image handling:
                    1. Tries to load src="/floris-outdoor.jpg"
                    2. If that file doesn't exist (onError), it switches to the Unsplash URL.
                    3. object-[50%_15%] shifts the image down further (from 25%) to ensure the head is visible.
                */}
                <img 
                    src={imgSrc}
                    onError={() => setImgSrc("https://framerusercontent.com/images/wgKYUiK02FwIYasPjVlpkZpdlc.jpg")}
                    alt="Floris-Jelle Berkhout - Fysiotherapeut" 
                    className="object-cover w-full h-full hover:scale-105 transition-transform duration-700 object-[50%_15%]"
                />
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent text-white backdrop-blur-[2px]">
                    <p className="font-bold text-xl">Floris-Jelle Berkhout</p>
                    <p className="text-slate-200 text-sm">Fysiotherapeut & Topsport Specialist</p>
                </div>
                </div>
            </div>
          </div>

        </div>
      </div>
    </Section>
  );
};