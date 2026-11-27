import React from 'react';
import GalleryCarousel from './GalleryCarousel';

interface AutomotiveGalleryProps {
  title?: string;
  subtitle?: string;
}

export const AutomotiveGallery: React.FC<AutomotiveGalleryProps> = ({
  title = "VEJA NOSSOS SERVIÇOS EM AÇÃO",
  subtitle = "TECNOLOGIA E PRECISÃO EM CADA ATENDIMENTO"
}) => {
  const galleryImages1 = [
    "/assets/aistudio/chaveiro__14__81843189.webp",
    "/assets/aistudio/chaveiro__15__dda6cb28.webp",
    "/assets/aistudio/chaveiro__13__366ecc04.webp",
    "/assets/aistudio/chaveiro__12__3470a65c.webp",
    "/assets/aistudio/chaveiro__1__a42b7bff.webp",
    "/assets/aistudio/copia_de_chave_presen_a_e926370f.webp",
    "/assets/aistudio/copia_de_chave_canivete_c32c3b5f.webp",
    "/assets/aistudio/copia_de_chaves_automotivas_9257cbcc.webp"
  ];

  const galleryImages2 = [
    "/assets/aistudio/chave_codificada_61bbf99e.webp",
    "/assets/aistudio/chaveiro_automotivo_d128a69e.webp",
    "/assets/aistudio/chaveiro_perto_de_mim_810bc103.webp",
    "/assets/aistudio/chaveiro_por_perto_a70100ed.webp",
    "/assets/aistudio/chaveiro_urgente_bb7a0916.webp",
    "/assets/aistudio/telefone_de_chaveiro_3353b581.webp",
    "/assets/aistudio/preciso_de_um_chaveiro_deb6c779.webp"
  ];

  return (
    <section className="py-12 md:py-16 bg-[#040812] border-t border-b border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 text-center mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white uppercase italic tracking-tight mb-2">
          {title}
        </h2>
        <p className="text-brand-orange font-bold text-xs uppercase tracking-[0.25em]">
          {subtitle}
        </p>
      </div>

      <div className="space-y-4">
        <GalleryCarousel images={galleryImages1} direction="left" speed={30} />
        <GalleryCarousel images={galleryImages2} direction="right" speed={35} />
      </div>
    </section>
  );
};

export default AutomotiveGallery;
