const shortcuts = [
  { key: "Alt + S", action: "Alternar visibilidade do widget (fade in/out)" },
  { key: "Alt + C", action: "Navegar pelas câmeras disponíveis" },
  { key: "Alt + M", action: "Alternar mute do microfone" },
  { key: "Alt + A", action: "Alternar modo avatar (câmera ↔ foto)" },
  { key: "Alt + F", action: "Alternar formas (Círculo → 1:1 → 4:3 → 16:9 → 9:16)" },
  { key: "Alt + D", action: "Alternar borda (Cor Sólida ↔ Reativo ao Áudio)" },
  { key: "Alt + B", action: "Exibir ou ocultar borda" },
  { key: "Alt + T", action: "Alternar Click-Through (cliques atravessam)" },
  { key: "Alt + +", action: "Aumentar tamanho do widget (+20px)" },
  { key: "Alt + -", action: "Diminuir tamanho do widget (-20px)" },
  { key: "Esc", action: "Fechar widget e retornar ao launcher" },
];

const Shortcuts = () => {
  return (
    <section id="shortcuts" className="py-20 sm:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text-strong)]">
            Atalhos Globais
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[var(--color-text-muted)] max-w-2xl mx-auto">
            Funcionam em todo o sistema mesmo em segundo plano via{" "}
            <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--color-code-bg)] text-[var(--color-text-strong)]">
              RegisterHotKey
            </code>{" "}
            nativo — e podem ser personalizados ou desativados na interface.
          </p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 gap-3">
          {shortcuts.map((shortcut) => (
            <div
              key={shortcut.key}
              className="flex items-center justify-between gap-4 px-4 py-3.5 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card-bg)] hover:border-[var(--color-primary)]/40 transition-colors duration-[140ms]"
            >
              <span className="text-sm text-[var(--color-text)]">
                {shortcut.action}
              </span>
              <kbd className="shrink-0 px-2.5 py-1 rounded-[var(--radius-base)] bg-[var(--color-code-bg)] text-[var(--color-primary)] text-xs font-mono font-semibold border border-[var(--color-border)]">
                {shortcut.key}
              </kbd>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Shortcuts;
