"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const showcaseItems = [
  {
    id: "camera-enquadramento",
    badge: "Câmera e Enquadramento",
    title: "Enquadramento preciso com pré-visualização ao vivo",
    description:
      "Selecione o dispositivo de vídeo, escolha entre 5 formatos geométricos (Círculo, 1:1, 4:3, 16:9 e 9:16), ajuste tamanho base de 120 a 2000 px, espelhe o feed e calibre Zoom e Alinhamento X/Y vendo o resultado instantaneamente.",
    highlights: ["5 formatos geométricos", "Zoom 1.0x–5.0x e Pan X/Y", "Scroll para tamanho · Ctrl+Scroll para zoom"],
    image: "/images/screenshots/camera-sidebar-expandida.png",
    alt: "Tela Câmera e Enquadramento do PiP Cam com barra lateral expandida e pré-visualização circular",
  },
  {
    id: "aparencia-avatar",
    badge: "Aparência e Avatar",
    title: "Bordas personalizáveis e Modo Avatar instantâneo",
    description:
      "Escolha entre 7 cores pré-definidas ou qualquer código hex, ajuste a espessura em pixels e alterne com Alt+A entre sua webcam ao vivo e uma foto de perfil PNG/JPG com cross-fade suave e enquadramento dedicado.",
    highlights: ["Seletor de cor + código hex", "Cross-fade suave (Alt+A)", "Zoom e alinhamento próprios do Avatar"],
    image: "/images/screenshots/aparencia-avatar.png",
    alt: "Tela Aparência e Avatar do PiP Cam mostrando seletor de cor #2ECC71 e controles do Modo Avatar",
  },
  {
    id: "audio-microfone",
    badge: "Microfone e Sinalizador",
    title: "Borda reativa à voz com Noise Gate em 60 FPS",
    description:
      "Calibre a detecção de áudio em tempo real com o medidor de Nível de Voz, ajuste a sensibilidade e defina visualmente o limiar de Noise Gate para ignorar ruídos de fundo — com opção de iniciar mutado via Alt+M.",
    highlights: ["VU meter animado em 60 FPS", "Limiar visual de Noise Gate", "Iniciar mutado (Alt+M)"],
    image: "/images/screenshots/audio-microfone.png",
    alt: "Tela Áudio e Sistema mostrando calibração de microfone, nível de voz, sensibilidade 5.0x e Noise Gate",
  },
  {
    id: "sistema-comportamento",
    badge: "Comportamento do Widget",
    title: "Multi-câmeras, Modo Slim e bandeja do sistema",
    description:
      "Adapte o comportamento ao seu fluxo de trabalho: abra múltiplos overlays simultâneos, oculte a barra flutuante no Modo Slim, minimize automaticamente para a bandeja e ative encaixe magnético em setups multi-monitor.",
    highlights: ["Multi-Câmeras independentes", "Encaixe magnético multi-monitor", "Minimizar para a bandeja (System Tray)"],
    image: "/images/screenshots/sistema-comportamento.png",
    alt: "Tela Comportamento do Widget mostrando switches para Modo Multi-Câmeras, Modo Slim, bandeja e encaixe magnético",
  },
  {
    id: "sidebar-recolhida",
    badge: "Interface Studio Dark",
    title: "Barra lateral recolhível para foco total no palco",
    description:
      "Recolha a navegação lateral com um clique para liberar espaço em telas menores, mantendo acesso direto aos Atalhos Globais, filtragem de dispositivos indesejados e pré-visualização em escala real.",
    highlights: ["Sidebar recolhível", "Filtragem de câmeras e mics", "Atalhos Globais personalizáveis"],
    image: "/images/screenshots/camera-sidebar-recolhida.png",
    alt: "Tela do PiP Cam com barra lateral recolhida exibindo navegação por ícones e controles de câmera",
  },
];

const FeatureShowcase = () => {
  const [zoomedItem, setZoomedItem] = useState<(typeof showcaseItems)[number] | null>(null);

  useEffect(() => {
    if (!zoomedItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomedItem]);

  return (
    <div id="showcase">
      {showcaseItems.map((item, index) => {
        const imageFirst = index % 2 === 1;
        return (
          <section
            key={item.id}
            className="py-12 sm:py-16 border-t border-[var(--color-border)]"
          >
            <div
              className={`max-w-[1024px] mx-auto px-4 sm:px-6 grid ${
                imageFirst ? "lg:grid-cols-[1.35fr_1fr]" : "lg:grid-cols-[1fr_1.35fr]"
              } gap-8 lg:gap-10 items-center`}
            >
              <div>
                <span className="inline-block font-mono text-xs text-[var(--color-primary)] mb-2.5">
                  0{index + 1} · {item.badge}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-[var(--color-text-strong)] leading-snug">
                  {item.title}
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] text-[var(--color-text-muted)] leading-relaxed">
                  {item.description}
                </p>
                <ul className="mt-5 space-y-2">
                  {item.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--color-text)]"
                    >
                      <svg
                        className="w-4 h-4 shrink-0 text-[var(--color-secondary)]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className={imageFirst ? "lg:order-first" : undefined}>
                <button
                  type="button"
                  onClick={() => setZoomedItem(item)}
                  aria-label={`Ampliar captura: ${item.title}`}
                  className="group relative block w-full rounded-[var(--radius-lg)] overflow-hidden border border-[var(--color-border)] bg-[#0F1117] shadow-lg shadow-black/15 hover:border-[var(--color-primary)]/60 transition-all duration-[140ms] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={948}
                    height={571}
                    sizes="(max-width: 1024px) 100vw, 580px"
                    className="w-full h-auto block"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/70 text-white text-xs font-mono opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-[140ms]">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607ZM10.5 7.5v6m3-3h-6" />
                    </svg>
                    Ampliar
                  </span>
                </button>
              </div>
            </div>
          </section>
        );
      })}

      {zoomedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedItem.alt}
          onClick={() => setZoomedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-[var(--radius-lg)] overflow-hidden border border-white/15 bg-[#0F1117] shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#13161F] border-b border-white/10">
              <span className="text-xs font-mono text-slate-300">
                {zoomedItem.badge} — {zoomedItem.title}
              </span>
              <button
                type="button"
                onClick={() => setZoomedItem(null)}
                aria-label="Fechar ampliação"
                className="px-2.5 py-1 rounded-md text-xs font-mono text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
              >
                Esc
              </button>
            </div>
            <Image
              src={zoomedItem.image}
              alt={zoomedItem.alt}
              width={948}
              height={571}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FeatureShowcase;
