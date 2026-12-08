# EPGT — identidade digital

Site estático multipáginas da EEEP Maria Giselda Coelho Teixeira.

## Páginas públicas

- Início
- A escola
- Ensino Médio Técnico
- Administração
- Guia de Turismo
- Segurança Cibernética
- Segurança do Trabalho
- Contato
- Acessibilidade
- Página 404

A página do processo seletivo fica preservada como referência, mas fora da navegação pública e marcada `noindex` até a próxima edição.

## Desenvolvimento local

```bash
npm install
npm run serve
```

Abra `http://localhost:4173`.

## Scripts de apoio

- `npm run capture:proa` e `npm run capture:senac` capturam referências visuais.
- `npm test` executa a verificação automatizada e gera imagens em `qa/`.

## Hospedagem

O projeto é estático e não requer build. Para publicar futuramente na Cloudflare, é possível usar Pages ou Workers Static Assets. O arquivo `_headers` contém cabeçalhos básicos para hospedagem estática. Configure HSTS e uma política CSP depois de definir o domínio e validar todos os serviços externos usados pelo site.

## Ativos

- Clash Grotesk e Helvetica Neue são carregadas localmente da pasta `fonts/`.
- As imagens e animações SVG usadas pelo site ficam em `assets/images/`.
- O mural do Instagram usa um feed público hospedado no Cloudflare Worker da escola.
- As listas de disciplinas nas páginas de curso são conteúdos representativos e precisam ser validadas contra a matriz curricular vigente antes da publicação institucional.
