# PiP Cam — Landing Page

Landing page oficial do [PiP Cam](https://github.com/silv4b/pip-cam), um widget de câmera flutuante inteligente (Picture-in-Picture) desenvolvido com Python e PyQt6.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **Geist** & **JetBrains Mono** (`next/font/google`)

## Design System

Suporte a tema **Studio Dark** (padrão, alinhado à interface nativa do PiP Cam) e **Modo Claro** com alternância persistente em `localStorage`:

| Token | Studio Dark | Modo Claro | Uso |
|---|---|---|---|
| `--color-bg` | `#0F1117` | `#F4F7FB` | Fundo principal |
| `--color-card-bg` | `#161A24` | `#FFFFFF` | Cards e painéis |
| `--color-border` | `#23293A` | `#CBD5E1` | Bordas e divisores |
| `--color-primary` | `#5B7CFA` | `#4564E5` | Botões, links e destaques |
| `--color-secondary` | `#2ECC71` | `#1E9E56` | Indicadores ativos e confirmações |

## Seções

- **Navbar** — Barra fixa com links âncora, GitHub, alternador de tema e menu mobile com transição suave
- **Hero** — Apresentação com versão dinâmica da API do GitHub e visualizador interativo em abas das 5 telas reais (com lightbox)
- **Por que o PiP Cam?** — 3 pilares de valor do aplicativo
- **Interface (Showcase)** — 5 seções alternadas destacando as capturas reais da ferramenta
- **Recursos** — Grade com os 8 principais diferenciais
- **Atalhos Globais** — Referência completa dos 11 atalhos nativos (`RegisterHotKey`)
- **Instalação** — Abas para Instalador Windows, PowerShell (Portátil), `uv` e compilação `.exe`
- **Casos de Uso, FAQ & CTA** — Cenários práticos, acordeão animado de perguntas frequentes e chamada final

## Scripts

```bash
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run start    # iniciar servidor de produção
npm run lint     # verificar lint
```

## Variáveis de Ambiente (opcional)

- `NEXT_PUBLIC_SITE_URL` — URL pública usada em `metadataBase` para resolução de imagens Open Graph / Twitter Card (padrão: `https://pip-cam-page.vercel.app`).
