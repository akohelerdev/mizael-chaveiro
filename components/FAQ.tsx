import React from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data';
import { FaqItem } from '../types';

interface FAQProps {
  isDark?: boolean;
  items?: FaqItem[];
}

const FAQ: React.FC<FAQProps> = ({ isDark = true, items = FAQ_ITEMS }) => {
  return (
    <section className="py-24 bg-transparent relative contain-content-chunk" id="faq" aria-labelledby="faq-heading">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <h2 id="faq-heading" className="text-3xl md:text-5xl font-black uppercase text-center mb-12 text-white tracking-tight">
          Dúvidas <span className="text-brand-orange text-shadow-neon">Frequentes</span>
        </h2>
        
        <div className="space-y-4">
          {items.map((item, index) => (
            <details
              key={index}
              name="rm-faq"
              open={index === 0}
              className="modern-faq border border-white/5 bg-slate-950/40 backdrop-blur-sm rounded-2xl overflow-hidden transition-all duration-300 hover:border-brand-orange/30 group"
            >
              <summary className="w-full flex items-center justify-between p-6 transition-colors text-left cursor-pointer list-none select-none">
                <span className="font-black text-sm md:text-lg uppercase leading-tight text-white tracking-tight pr-4">
                  {item.question}
                </span>
                <div className="flex-shrink-0 p-2 rounded-xl bg-white/5 border border-white/10 text-brand-orange transition-transform duration-300 group-open:rotate-180">
                  <ChevronDown className="w-4 h-4" />
                </div>
              </summary>
              
              <div className="p-6 pt-0 text-sm md:text-base leading-relaxed font-medium text-gray-300">
                <div className="w-full h-px mb-6 bg-white/5" />
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
