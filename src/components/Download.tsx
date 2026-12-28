"use client";

import { useState } from "react";
import CopyButton from "./CopyButton";
import useVersion from "./useVersion";

type TabId = "installer" | "powershell" | "uv" | "build";

const tabs: { id: TabId; label: string }[] = [
  { id: "installer", label: "Instalador Windows" },
  { id: "powershell", label: "PowerShell (Portátil)" },
  { id: "uv", label: "Executar com uv" },
  { id: "build", label: "Compilar (.exe)" },
];

const Download = () => {
  const { version, url } = useVersion();
  const [activeTab, setActiveTab] = useState<TabId>("installer");

  const psCommand =
    "irm https://raw.githubusercontent.com/silv4b/pip-cam/main/install.ps1 | iex";
  const uvCommands = [
    "git clone https://github.com/silv4b/pip-cam.git && cd pip-cam",
    "uv sync",
    "uv run main.py",
  ];
  const buildCommands = [
    { label: "Executável padrão", cmd: "uv run poe build" },
    { label: "Versão portátil", cmd: "uv run poe build-portable" },
  ];

  return (
    <section id="install" className="py-20 sm:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-[var(--color-text-strong)]">
          Instale em segundos
        </h2>
        <p className="mt-3 text-sm sm:text-base text-center text-[var(--color-text-muted)] max-w-xl mx-auto">
          Escolha o instalador Windows, execute a versão portátil via PowerShell
          ou rode diretamente do código fonte com{" "}
          <a
            href="https://docs.astral.sh/uv/getting-started/installation/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--color-primary)] hover:underline"
          >
            uv
          </a>
          .
        </p>

        <div className="mt-12 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-card-bg)] overflow-hidden">
          <div
            role="tablist"
            aria-label="Métodos de instalação"
            className="flex overflow-x-auto no-scrollbar border-b border-[var(--color-border)]"
          >
            {tabs.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`install-tab-${tab.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="install-tabpanel"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors duration-[140ms] cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-primary)] ${
                    selected
                      ? "text-[var(--color-primary)] border-b-2 border-[var(--color-primary)] bg-[var(--color-bg-alt)]/50"
                      : "text-[var(--color-text-muted)] hover:text-[var(--color-text-strong)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div
            id="install-tabpanel"
            role="tabpanel"
            aria-labelledby={`install-tab-${activeTab}`}
            className="p-5 sm:p-6"
          >
            {activeTab === "installer" && (
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-semibold text-[var(--color-text-strong)]">
                      Instalador Windows (Inno Setup)
                    </h3>
                    <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-[var(--color-secondary)]/15 text-[var(--color-secondary)]">
                      v{version}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-[var(--color-text-muted)] leading-relaxed max-w-xl">
                    Instalador completo pronto para uso no Windows 10/11 (~89 MB),
                    com atalho no Menu Iniciar e suporte nativo a Dark Titlebar e
                    atalhos globais.
                  </p>
                </div>

                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-6 rounded-[var(--radius-base)] bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-white font-medium text-sm transition-colors duration-[140ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3" />
                  </svg>
                  Baixar v{version}
                </a>
              </div>
            )}

            {activeTab === "powershell" && (
              <div>
                <p className="text-sm text-[var(--color-text-muted)] mb-4">
                  Baixa e executa a versão portátil diretamente no PowerShell do Windows, sem precisar de instalador:
                </p>
                <div className="flex items-center gap-3 bg-[var(--color-code-bg)] border border-[var(--color-border)] rounded-[var(--radius-base)] p-4 text-sm overflow-x-auto whitespace-nowrap">
                  <span className="font-mono text-[var(--color-text-muted)] select-none">PS&gt;</span>
                  <code className="font-mono text-[var(--color-text-strong)] flex-1">
                    {psCommand}
                  </code>
                  <CopyButton text={psCommand} />
                </div>
              </div>
            )}

            {activeTab === "uv" && (
              <div>
                <p className="text-sm text-[var(--color-text-muted)] mb-4">
                  Execute diretamente da branch principal com Python 3.10+ e{" "}
                  <a
                    href="https://docs.astral.sh/uv/getting-started/installation/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--color-primary)] hover:underline"
                  >
                    uv
                  </a>{" "}
                  (compatível com Windows, Linux e macOS):
                </p>
                <div className="space-y-2.5">
                  {uvCommands.map((cmd, index) => (
                    <div
                      key={cmd}
                      className="flex items-center gap-3 bg-[var(--color-code-bg)] border border-[var(--color-border)] rounded-[var(--radius-base)] px-4 py-3 text-sm overflow-x-auto whitespace-nowrap"
                    >
                      <span className="font-mono text-xs text-[var(--color-primary)] select-none">
                        0{index + 1}
                      </span>
                      <code className="font-mono text-[var(--color-text-strong)] flex-1">
                        {cmd}
                      </code>
                      <CopyButton text={cmd} />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "build" && (
              <div>
                <p className="text-sm text-[var(--color-text-muted)] mb-4">
                  Gere executáveis independentes com PyInstaller (saída em{" "}
                  <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--color-code-bg)] text-[var(--color-text-strong)]">
                    dist/
                  </code>
                  ):
                </p>
                <div className="space-y-2.5">
                  {buildCommands.map((item) => (
                    <div
                      key={item.cmd}
                      className="flex items-center gap-3 bg-[var(--color-code-bg)] border border-[var(--color-border)] rounded-[var(--radius-base)] px-4 py-3 text-sm overflow-x-auto whitespace-nowrap"
                    >
                      <span className="text-xs text-[var(--color-text-muted)] w-32 shrink-0">
                        {item.label}
                      </span>
                      <code className="font-mono text-[var(--color-text-strong)] flex-1">
                        {item.cmd}
                      </code>
                      <CopyButton text={item.cmd} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Download;
