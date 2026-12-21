# JM Motores Elétricos — site institucional

Site estático em **Astro + Tailwind CSS** que substitui o WordPress em
[jmmotores.com.br](https://jmmotores.com.br).

Todo o conteúdo factual (empresa, serviços, diferenciais, fotos e contatos)
foi extraído do site atual da JM. Nada além disso é afirmado no site.

## Rodar localmente

Requer Node.js 20+ (recomendado 22 LTS).

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run preview  # pré-visualiza o build
```

## Publicar

Cloudflare Pages, Netlify ou Vercel — build `npm run build`, output `dist`.
Depois, apontar o domínio **jmmotores.com.br** e enviar o `sitemap.xml`
no Google Search Console.

## Estrutura

```
src/
  config.ts          ← CONTATOS EDITÁVEIS (telefone, WhatsApp, e-mail, endereço, mensagens)
  data/services.ts   ← conteúdo dos 4 serviços (textos baseados no site atual)
  styles/tokens.css  ← design tokens (laranja da logo #FF671B e tons AA, tipografia)
  styles/global.css  ← componentes
  layouts/BaseLayout.astro
  components/        ← Header, Footer, BrandMarquee, QuoteForm, AreaMap...
  pages/
    index.astro
    servicos/[slug].astro        ← template das 4 páginas de serviço
    planos-de-manutencao.astro   ← contrato de manutenção programada
    sobre.astro
    area-de-atendimento.astro
    contato.astro
    404.astro
    sitemap.xml.ts
public/
  logo.png, favicon.png, banner-desktop.webp
  fotos/   ← fotos reais da oficina extraídas do site atual
  marcas/  ← logos Hercules, Voges, Nova e WEG (assistência técnica)
```

## Fatos usados (todos constam do site atual)

- Fundada em 09/2012, Marília/SP; diretor técnico no mercado desde 2002
- Telefone (14) 3316-5302 · contato@jmmotores.com.br
- R. Benedito Alves Delfino, 1260 - Distrito Industrial, Marília - SP, 17512-043
- Manutenção preventiva e corretiva em motores elétricos e motobombas
- Rebobinagem multimarcas; recuperação/reposição com peças originais
- Materiais isolantes/cabos ≥ especificações de temperatura; opcionais
  classe H (180ºC, Δt 80k), PTC, termostato bimetálico, placa de borne, prensa-cabos
- Impregnação por imersão; estufa automatizada; cabine de pintura
- Medição com calibragem RBC; relatório técnico fotográfico
- Sistema de Gestão Integrada; contrato de manutenção programada
- Certificação WEG; assistência técnica Hercules, Voges, Nova e WEG
- Missão, visão, valores e política de qualidade (textos do site atual)
- Fotos da oficina, fachada e certificados extraídos do site atual

## Pontos que NÃO constam do site atual (decisões tomadas)

1. **WhatsApp:** o site atual não divulga número de WhatsApp. Os botões usam
   temporariamente o telefone público — trocar em `src/config.ts`
   (`CONTACT.whatsappNumber`) quando houver número exclusivo.
2. **Horários:** não publicados no site atual — nenhum horário é exibido.
3. **Bombas de piscina:** o site atual anuncia assistência/conserto de bombas
   de piscina, mas o briefing deste redesign pediu foco em motores e
   motobombas industriais. O site novo **não** menciona o serviço.
   Confirmar com a JM se o serviço continua sendo oferecido.
4. **Área de cobertura:** o site atual não informa raio/cidades — o site novo
   informa apenas a sede em Marília e orienta consulta pelo WhatsApp.
