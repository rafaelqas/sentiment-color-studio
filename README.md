# Sentiment Color Studio (VibePalette)

Gerador de paletas de cores por sentimentos. Gratuito, sem anúncios e executado no navegador.

## Ferramentas

- Busca semântica, favoritos e paletas personalizadas.
- Geradores de gradientes, gráficos, UI/UX, mapas e redes sociais.
- Comparador de paletas e cores, roda de cores, conversor, contraste e simulador de daltonismo.
- Exportação em PNG, SVG, CSS e JSON.
- Tema e idioma automáticos, com preferências salvas localmente.

## Como rodar localmente

1. Clone este repositório.
2. Execute `npm install`.
3. Execute `npm run dev`.

## Build

Execute `npm run build`. Os arquivos de produção serão gerados em `dist/`.

Além dos arquivos do site, o build cria rotas estáticas indexáveis para Português,
Inglês, Japonês, Espanhol, Francês, Alemão, Italiano, Coreano, Russo e Holandês.
Ele também gera o `sitemap.xml` multilíngue e os catálogos `llms-*.txt` usados por
buscadores e sistemas de IA.

## Deploy no Cloudflare Pages

Conecte o repositório ao Cloudflare Pages e use:

- Comando de build: `npm run build`
- Diretório de saída: `dist`
