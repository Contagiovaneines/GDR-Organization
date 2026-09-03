# GDR — Premium Landing Page

Landing page dark e imersiva para a GDR, construída com Next.js, React, TypeScript, Tailwind CSS 4 e Motion.

## Rodar localmente

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Build de produção

```bash
npm run lint
npm run build
npm start
```

## Onde editar conteúdo

- Copy e seções: `src/components/sections/`
- Serviços e método: `src/data/site.ts`
- Cores e efeitos globais: `src/app/globals.css`
- Planeta/parallax: `src/components/effects/PlanetScene.tsx`
- Marquee: `src/components/effects/Marquee.tsx`
- Navegação: `src/components/layout/Navbar.tsx`

## Antes de publicar

O projeto evita inventar clientes, números ou resultados da GDR. Substitua os blocos de prova/cases por dados reais antes do deploy final.

- Contato: o CTA final usa `contato@gdr.com.br` como endereço inicial. Troque pelo e-mail/WhatsApp/CRM oficial da empresa se necessário.
