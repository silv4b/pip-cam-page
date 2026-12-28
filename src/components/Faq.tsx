"use client";

import { useState } from "react";

const faqs = [
  {
    question: "Quais sistemas operacionais o PiP Cam suporta?",
    answer:
      "O alvo principal é Windows 10/11, com barra de título escura nativa, instalador Inno Setup, versão portátil e atalhos globais via RegisterHotKey. Também é possível rodar a partir do código fonte com Python 3.10+ e uv no Linux e macOS (no Linux, adicione seu usuário ao grupo input para habilitar atalhos globais).",
  },
  {
    question: "Posso personalizar ou desativar os atalhos globais?",
    answer:
      "Sim. Clique em \"Atalhos Globais\" na barra lateral do Launcher para gravar novas combinações ou desativar qualquer atalho individualmente. Você também pode limitar os atalhos apenas ao widget focado no modo Multi-Câmeras.",
  },
  {
    question: "Como funciona o Modo Avatar sem atraso?",
    answer:
      "Pressione Alt+A para alternar entre o vídeo ao vivo e sua foto de perfil (PNG, JPG ou JPEG) com transição cross-fade suave. Caso queira retorno instantâneo sem reiniciar a webcam, ative a opção \"Manter câmera ligada no Avatar\" em Áudio e Sistema.",
  },
  {
    question: "Onde ficam salvas as minhas configurações?",
    answer:
      "No Windows, todas as preferências (inclusive zoom, pan, posição e tamanho por câmera e formato) são gravadas atomicamente em %APPDATA%/PiP_Cam/pip_config.json, com logs rotativos em %APPDATA%/PiP_Cam/logs/pipcam.log.",
  },
  {
    question: "O PiP Cam é gratuito e open source?",
    answer:
      "Sim. O projeto é totalmente open source sob a licença MIT, desenvolvido em Python e PyQt6 com mais de 230 testes automatizados e código disponível no GitHub.",
  },
];

const Faq = () => {
  const [openIndices, setOpenIndices] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenIndices((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  return (
    <section id="faq" className="py-20 sm:py-28 border-t border-[var(--color-border)]">
      <div className="max-w-[1024px] mx-auto px-4 sm:px-6">
        <h2 className="text-xl sm:text-2xl font-bold text-center text-[var(--color-text-strong)]">
          Perguntas Frequentes
        </h2>

        <div className="mt-12 space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndices.includes(index);
            const triggerId = `faq-trigger-${index}`;
            const panelId = `faq-panel-${index}`;

            return (
              <div
                key={item.question}
                className={`rounded-[var(--radius-lg)] border bg-[var(--color-card-bg)] overflow-hidden transition-colors duration-200 ${
                  isOpen
                    ? "border-[var(--color-primary)]/40"
                    : "border-[var(--color-border)]"
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center justify-between gap-4 text-left cursor-pointer p-5 text-[var(--color-text-strong)] font-medium hover:bg-[var(--color-bg-alt)] transition-colors duration-[140ms] focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                >
                  <span>{item.question}</span>
                  <svg
                    className={`w-4 h-4 shrink-0 text-[var(--color-text-muted)] transition-transform duration-300 ease-out ${
                      isOpen ? "rotate-180 text-[var(--color-primary)]" : "rotate-0"
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 pb-5 text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;
