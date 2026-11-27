import React from 'react';
import { m } from 'framer-motion';
import { Clock, ShieldCheck, CreditCard } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Clock,
      title: "Chegamos Rápido",
      description: "Nossa central de despacho inteligente envia o técnico mais próximo de você imediatamente.",
      color: "bg-brand-orange/10 text-brand-orange border border-brand-orange/20 glow-orange"
    },
    {
      icon: ShieldCheck,
      title: "Segurança Total",
      description: "Trabalhamos com transparência e profissionais de confiança devidamente identificados.",
      color: "bg-brand-blue/10 text-brand-blue border border-brand-blue/20 glow-blue"
    },
    {
      icon: CreditCard,
      title: "Facilidade de Pagamento",
      description: "Aceitamos cartões de crédito, débito e PIX direto com o técnico no local.",
      color: "bg-brand-green/10 text-brand-green border border-brand-green/20"
    }
  ];

  return (
    <section id="features" className="py-24 bg-transparent relative">
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        <div className="text-center mb-16">
          <span className="text-brand-orange text-xs sm:text-sm font-black uppercase tracking-[0.25em] block mb-2">
            Chaveiro de Confiança em Cajamar
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white uppercase tracking-tight mb-4">
            Por que escolher a Mizael Chaveiro?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-medium">
            Atendimento residencial, comercial e automotivo com equipamentos de alta tecnologia e plantão 24h em toda a região de Cajamar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <m.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-slate-950/40 border border-white/5 backdrop-blur-sm hover:bg-slate-900/60 hover:border-brand-orange/40 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)] transition-all duration-300 text-center flex flex-col items-center group"
            >
              <div className={`w-20 h-20 ${feature.color} rounded-3xl flex items-center justify-center mb-8 transform -rotate-3 group-hover:rotate-0 transition-transform`}>
                <feature.icon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 uppercase tracking-tight">{feature.title}</h3>
              <p className="text-gray-300 leading-relaxed font-medium">{feature.description}</p>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;