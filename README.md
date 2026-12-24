# YouTube Sem Mimimi | Análise Independente (Astro + Tailwind CSS)

Site editorial cinematográfico e artigo review independente dedicado ao **Curso YouTube Sem Mimimi**, estruturado em **Astro 5** + **Tailwind CSS v4** com foco em performance (Core Web Vitals), SEO técnico e GEO (AI Overviews / ChatGPT / Perplexity).

## Comandos principais

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy na Vercel

1. Importe este repositório no painel da Vercel.
2. O framework **Astro** é detectado automaticamente (`npm run build` gerando saída estática em `dist/`).
3. Ajuste o campo `site` em `astro.config.mjs` para o domínio definitivo antes de publicar em produção para que a tag `<link rel="canonical">` e o Schema JSON-LD apontem para a URL final.
