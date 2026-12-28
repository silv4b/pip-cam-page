"use client";

import CopyButton from "./CopyButton";
import useVersion from "./useVersion";

const PS_CMD =
  "irm https://raw.githubusercontent.com/silv4b/pip-cam/main/install.ps1 | iex";

const CtaSection = () => {
  const { version, url } = useVersion();

  return (
    <section className="py-20 sm:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-[640px] mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-xl sm:text-2xl font-bold text-[var(--color-text-strong)]">
          Experimente o <span className="text-[var(--color-primary)]">PiP Cam</span> agora
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[var(--color-text-muted)]">
          Rode a versão portátil em um comando no PowerShell ou baixe o instalador
          completo para Windows.
        </p>

        <div className="mt-8 bg-[var(--color-code-bg)] border border-[var(--color-border)] rounded-[var(--radius-lg)] px-4 py-3 text-xs sm:text-sm flex sm:inline-flex items-center gap-3 overflow-x-auto whitespace-nowrap max-w-full">
          <span className="font-mono text-[var(--color-text-muted)] select-none">PS&gt;</span>
          <code className="font-mono text-[var(--color-text-strong)]">{PS_CMD}</code>
          <CopyButton text={PS_CMD} />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-12 px-6 w-full sm:w-auto rounded-[var(--radius-lg)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-medium text-sm transition-colors duration-[140ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            Baixar Instalador v{version}
          </a>
          <a
            href="https://github.com/silv4b/pip-cam"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center h-12 px-6 w-full sm:w-auto rounded-[var(--radius-lg)] border border-[var(--color-border)] text-[var(--color-text-strong)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] font-medium text-sm transition-colors duration-[140ms]"
          >
            Código Fonte no GitHub
          </a>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;
