const reasons = [
  {
    title: "Sem suítes pesadas para tarefas simples",
    description:
      "Aulas, apresentações e gravações rápidas não deveriam exigir cenas complexas só para manter sua webcam visível.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path strokeLinecap="round" d="M8 21h8m-4-4v4" />
        <circle cx="15" cy="10" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Sempre no topo, sem atrapalhar",
    description:
      "Encaixe magnético nas bordas de múltiplos monitores, Modo Slim sem barra flutuante e Click-Through (Alt+T) para clicar através do overlay.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3l8 4.5-8 4.5-8-4.5L12 3Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" />
      </svg>
    ),
  },
  {
    title: "Controle total sem perder o foco",
    description:
      "Atalhos globais nativos no Windows (RegisterHotKey), alternância instantânea para foto de perfil com cross-fade e memória independente por câmera.",
    icon: (
      <svg className="w-5 h-5 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <path strokeLinecap="round" d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8" />
      </svg>
    ),
  },
];

const WhySection = () => {
  return (
    <section className="py-20 sm:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-[var(--color-text-strong)]">
          Por que o <span className="text-[var(--color-primary)]">PiP Cam</span>?
        </h2>

        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          {reasons.map((item) => (
            <div
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card-bg)] p-6 hover:border-[var(--color-primary)]/40 hover:shadow-md hover:shadow-[var(--color-primary)]/10 transition-all duration-[140ms]"
            >
              <div className="w-10 h-10 rounded-[var(--radius-base)] bg-[var(--color-primary)]/10 flex items-center justify-center mb-4">
                {item.icon}
              </div>
              <h3 className="font-semibold text-[var(--color-text-strong)] mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhySection;
