"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import useVersion from "./useVersion";

const previewTabs = [
  {
    id: "camera",
    label: "Câmera",
    tag: "camera-enquadramento",
    src: "/images/screenshots/camera-sidebar-expandida.png",
    alt: "Tela Câmera e Enquadramento do PiP Cam com barra lateral expandida e pré-visualização ao vivo",
  },
  {
    id: "compact",
    label: "Sidebar Recolhida",
    tag: "modo-compacto",
    src: "/images/screenshots/camera-sidebar-recolhida.png",
    alt: "Tela Câmera e Enquadramento com barra lateral recolhida para mais espaço de trabalho",
  },
  {
    id: "appearance",
    label: "Aparência & Avatar",
    tag: "aparencia-avatar",
    src: "/images/screenshots/aparencia-avatar.png",
    alt: "Tela Aparência e Avatar com seletor de cores de borda, espessura e enquadramento da foto de perfil",
  },
  {
    id: "audio",
    label: "Microfone",
    tag: "audio-microfone",
    src: "/images/screenshots/audio-microfone.png",
    alt: "Tela Áudio e Sistema com medidor de voz em tempo real, sensibilidade e limiar de Noise Gate",
  },
  {
    id: "system",
    label: "Comportamento",
    tag: "sistema-widget",
    src: "/images/screenshots/sistema-comportamento.png",
    alt: "Tela Comportamento do Widget com Multi-Câmeras, Modo Slim, bandeja do sistema e encaixe magnético",
  },
];

const Hero = () => {
  const { version } = useVersion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const activeTab = previewTabs[activeIndex];

  useEffect(() => {
    if (!lightboxOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % previewTabs.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + previewTabs.length) % previewTabs.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen]);

  return (
    <section id="top" className="py-12 sm:py-16 lg:py-20">
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6 text-center">
        <a
          href="#install"
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[var(--color-border)] bg-[var(--color-card-bg)] text-xs font-mono text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-text-strong)] transition-colors duration-[140ms]"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--color-secondary)]" aria-hidden="true" />
          <span>v{version}</span>
          <span className="opacity-40">·</span>
          <span>Windows 10/11</span>
          <span className="opacity-40 hidden sm:inline">·</span>
          <span className="hidden sm:inline">Python 3.10+ &amp; PyQt6</span>
        </a>

        <h1 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight text-[var(--color-text-strong)] text-balance">
          Sua webcam, sempre visível
          <br />
          <span className="text-[var(--color-primary)]">sobre qualquer janela</span>
        </h1>

        <p className="mt-5 text-sm sm:text-base text-[var(--color-text-muted)] max-w-2xl mx-auto leading-relaxed">
          Widget de câmera flutuante Picture-in-Picture com interface Studio Dark,
          5 formatos geométricos, borda reativa ao áudio, modo Avatar e atalhos globais
          para streams, aulas e apresentações.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href="#install"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 w-full sm:w-auto sm:min-w-[170px] rounded-[var(--radius-lg)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-medium text-sm transition-colors duration-[140ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Baixar v{version}
          </a>
          <a
            href="https://github.com/silv4b/pip-cam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 w-full sm:w-auto sm:min-w-[170px] rounded-[var(--radius-lg)] border border-[var(--color-primary)] text-[var(--color-primary)] font-medium text-sm hover:border-[var(--color-text-strong)] hover:text-[var(--color-text-strong)] transition-all duration-[140ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
            </svg>
            Ver no GitHub
          </a>
        </div>

        <div className="mt-12 max-w-[900px] mx-auto rounded-[var(--radius-lg)] overflow-hidden shadow-xl shadow-[var(--color-primary)]/10 border border-[var(--color-border)] bg-[var(--color-card-bg)] text-left">
          <div className="flex items-center justify-between gap-2 px-3 py-2 bg-[var(--color-bg-alt)] border-b border-[var(--color-border)]">
            <div
              role="tablist"
              aria-label="Telas do aplicativo PiP Cam"
              className="flex items-center gap-1 overflow-x-auto no-scrollbar"
            >
              {previewTabs.map((tab, index) => {
                const selected = index === activeIndex;
                return (
                  <button
                    key={tab.id}
                    id={`hero-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls="hero-preview-panel"
                    onClick={() => setActiveIndex(index)}
                    className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors duration-[140ms] cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                      selected
                        ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]"
                        : "text-[var(--color-text-muted)] hover:text-[var(--color-text-strong)] hover:bg-[var(--color-surface)]/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label="Ampliar captura de tela"
              title="Ampliar imagem"
              className="inline-flex items-center justify-center w-8 h-8 shrink-0 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)]/60 transition-colors duration-[140ms] cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--color-primary)]"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15" />
              </svg>
            </button>
          </div>

          <div
            id="hero-preview-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${activeTab.id}`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              aria-label={`Ampliar tela: ${activeTab.label}`}
              className="group relative block w-full bg-[#0F1117] cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-primary)]"
            >
              <Image
                src={activeTab.src}
                alt={activeTab.alt}
                width={948}
                height={571}
                preload={true}
                fetchPriority="high"
                sizes="(max-width: 960px) 100vw, 900px"
                className="w-full h-auto block"
              />
            </button>
          </div>

          <div className="flex items-center whitespace-nowrap overflow-hidden bg-[var(--color-bg-alt)] border-t border-[var(--color-border)] font-mono text-xs">
            <span className="bg-[var(--color-primary)] text-white font-bold px-2.5 py-1.5">
              PiP Cam
            </span>
            <span className="bg-[var(--color-surface)] text-[var(--color-text-strong)] px-2.5 py-1.5">
              {activeTab.tag}
            </span>
            <span className="text-[var(--color-secondary)] bg-[var(--color-secondary)]/10 px-2.5 py-1.5">
              ● studio dark
            </span>
            <span className="text-[var(--color-text-muted)] px-3 py-1.5 truncate hidden md:inline">
              Alt+S ocultar · Alt+A avatar · Alt+F formato · Alt+M mute · Alt+T click-through
            </span>
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeTab.alt}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full rounded-[var(--radius-lg)] overflow-hidden border border-white/15 bg-[#0F1117] shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-2.5 bg-[#13161F] border-b border-white/10">
              <span className="text-xs font-mono text-slate-300">
                {activeTab.label} ({activeIndex + 1}/{previewTabs.length})
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + previewTabs.length) % previewTabs.length)
                  }
                  aria-label="Captura anterior"
                  className="px-2.5 py-1 rounded-md text-xs font-mono text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  ←
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % previewTabs.length)}
                  aria-label="Próxima captura"
                  className="px-2.5 py-1 rounded-md text-xs font-mono text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  →
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Fechar visualização"
                  className="px-2.5 py-1 rounded-md text-xs font-mono text-slate-300 hover:bg-white/10 transition-colors cursor-pointer"
                >
                  Esc
                </button>
              </div>
            </div>
            <Image
              src={activeTab.src}
              alt={activeTab.alt}
              width={948}
              height={571}
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
