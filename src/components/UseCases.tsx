const useCases = [
  {
    title: "Lives e Streams",
    description:
      "Mantenha sua webcam circular com borda reativa à voz sobre qualquer jogo ou tela, sem sobrecarregar a CPU.",
    hint: "Alt+D · Borda reativa ao áudio",
  },
  {
    title: "Aulas e Apresentações",
    description:
      "Grave tutoriais ou compartilhe slides com encaixe magnético nos cantos e modo Click-Through para não bloquear menus.",
    hint: "Alt+T · Modo Click-Through",
  },
  {
    title: "Calls e Pair Programming",
    description:
      "Alterne para o Modo Avatar com cross-fade instantâneo quando precisar de privacidade sem fechar o overlay.",
    hint: "Alt+A · Troca câmera ↔ avatar",
  },
];

const UseCases = () => {
  return (
    <section className="py-20 sm:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-[var(--color-text-strong)]">
          Feito para criadores, devs e apresentadores
        </h2>

        <div className="mt-12 grid sm:grid-cols-3 gap-6">
          {useCases.map((item) => (
            <div
              key={item.title}
              className="flex flex-col justify-between rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card-bg)] p-6 hover:border-[var(--color-primary)]/40 hover:shadow-md hover:shadow-[var(--color-primary)]/10 transition-all duration-[140ms]"
            >
              <div>
                <h3 className="font-semibold text-[var(--color-text-strong)] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-4">
                  {item.description}
                </p>
              </div>
              <div className="bg-[var(--color-code-bg)] border border-[var(--color-border)] rounded-[var(--radius-base)] px-3 py-2 font-mono text-xs text-[var(--color-text)]">
                <span className="text-[var(--color-primary)] select-none">&gt; </span>
                {item.hint}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
