const features = [
  {
    title: "5 Formas Geométricas",
    description:
      "Círculo com anti-aliasing, Quadrado 1:1, Retângulo 4:3, Widescreen 16:9 e Vertical 9:16 para shorts e reels.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <circle cx="9" cy="9" r="5" />
        <rect x="12" y="12" width="8" height="8" rx="2" />
      </svg>
    ),
  },
  {
    title: "Suporte Multi-Câmera",
    description:
      "Execute múltiplos overlays simultâneos de câmeras diferentes, cada um com posição, formato e zoom independentes.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Modo Avatar com Cross-Fade",
    description:
      "Alterne instantaneamente entre webcam ao vivo e foto de perfil (PNG/JPG) com transição suave e enquadramento próprio.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <circle cx="12" cy="8" r="4" />
        <path strokeLinecap="round" d="M4 20c0-3.314 3.582-6 8-6s8 2.686 8 6" />
      </svg>
    ),
  },
  {
    title: "Borda Reativa ao Áudio",
    description:
      "Análise RMS compartilhada em 60 FPS com VU meter ao vivo, ajuste de sensibilidade e marcador visual de Noise Gate.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18.75a6 6 0 006-6v-1.5m-6 7.5a6 6 0 01-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 01-3-3V4.5a3 3 0 116 0v8.25a3 3 0 01-3 3z" />
      </svg>
    ),
  },
  {
    title: "Memória Inteligente por Câmera",
    description:
      "Salva automaticamente zoom (1.0x–5.0x), alinhamento X/Y, tamanho e posição de janela para cada câmera e formato.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    title: "Click-Through e Modo Slim",
    description:
      "Deixe cliques passarem através do widget (Alt+T) e oculte a barra flutuante para gravar ou jogar sem distrações.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
      </svg>
    ),
  },
  {
    title: "Filtragem de Dispositivos",
    description:
      "Oculte câmeras virtuais ou microfones indesejados da interface sem precisar desativá-los no sistema operacional.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
      </svg>
    ),
  },
  {
    title: "System Tray e Encaixe Magnético",
    description:
      "Minimize o Launcher para a bandeja com acesso rápido e alinhe automaticamente às bordas de múltiplos monitores.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="2" />
        <path strokeLinecap="round" d="M7 20h10M12 16v4" />
      </svg>
    ),
  },
];

const Features = () => {
  return (
    <section id="features" className="py-20 sm:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-[var(--color-text-strong)]">
          Tudo o que você precisa
        </h2>
        <p className="mt-3 text-sm sm:text-base text-center text-[var(--color-text-muted)] max-w-xl mx-auto">
          Captura assíncrona em thread dedicada, reconexão automática e controle
          fino de cada detalhe do seu overlay.
        </p>

        <div className="mt-12 grid sm:grid-cols-2 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex gap-4 p-5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card-bg)] hover:border-[var(--color-primary)]/40 hover:shadow-md hover:shadow-[var(--color-primary)]/10 transition-all duration-[140ms]"
            >
              <div className="shrink-0 w-10 h-10 rounded-full bg-[var(--color-primary)]/10 flex items-center justify-center">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-semibold text-[var(--color-text-strong)]">
                  {feature.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
