import React from 'react';
import { m } from 'framer-motion';
import { PhoneCall, MapPinned, Wrench, CheckCircle } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    { icon: PhoneCall, title: "Você chama", desc: "WhatsApp ou ligação imediata." },
    { icon: MapPinned, title: "Confirmamos", desc: "Endereço e estimativa de tempo." },
    { icon: Wrench, title: "Especialista chega", desc: "Técnico vai até o local." },
    { icon: CheckCircle, title: "Resolvido", desc: "Serviço pronto e seguro." }
  ];

  return (
    <section className="py-24 bg-transparent text-white relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-black mb-4 uppercase tracking-tight">Como Funciona</h2>
             <p className="text-gray-400 font-medium">Processo simples, ágil e totalmente monitorado para sua segurança.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-[2px] bg-white/5 -z-10 transform -translate-y-1/2" />

            {steps.map((step, index) => (
              <m.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-slate-950/80 rounded-full border-2 border-white/15 flex items-center justify-center mb-6 shadow-2xl group-hover:border-brand-orange hover:shadow-[0_0_25px_rgba(245,158,11,0.25)] transition-all z-10 relative">
                  <step.icon className="w-10 h-10 text-white" />
                  <div className="absolute -top-1 -right-1 w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center font-black text-slate-950 text-sm shadow-[0_0_10px_rgba(245,158,11,0.5)]">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-black uppercase tracking-tight mb-2 text-white">{step.title}</h3>
                <p className="text-gray-400 text-sm font-medium max-w-[170px]">{step.desc}</p>
              </m.div>
            ))}
          </div>
        </div>
    </section>
  );
};

export default HowItWorks;