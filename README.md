# EPGT — nova identidade digital

Site estático multipáginas da EEEP Maria Giselda Coelho Teixeira, preparado para hospedagem no GitHub Pages.

## Páginas

- Início
- A escola
- Processo seletivo
- Vida na EPGT
- Contato
- Administração
- Guia de Turismo
- Segurança Cibernética
- Segurança do Trabalho

## Desenvolvimento local

```bash
npm install
npm run serve
```

Abra `http://localhost:4173`.

## Verificação

```bash
npm test
```

O teste percorre as nove rotas no Chromium, verifica carregamento, fontes locais, estrutura básica, ausência de overflow horizontal e erros do navegador, além de gerar capturas em `qa/`.

## Referência PROA

```bash
npm run capture:proa
```

O script abre a home do PROA em 1920 × 1080, percorre a página para carregar imagens e animações, salva dez capturas com cerca de 100 px de sobreposição e uma captura integral em `referencias/PROA/`.

## GitHub Pages

O projeto não exige build. Publique a raiz do repositório pela opção **Deploy from a branch**. O arquivo `.nojekyll` evita processamento pelo Jekyll.

## Conteúdo e ativos

- Clash Grotesk e Helvetica Neue são carregadas localmente da pasta `FONTES/`.
- O mural do Instagram usa o feed JSON do Worker da escola, com atualização programada. Os cards abrem as publicações originais; a publicação de “Futuras Cientistas” é ocultada por seu identificador, pois foi reposicionada manualmente na grade do Instagram.
- As fotografias utilizadas pelo site ficam em `assets/images/`.
- As listas de disciplinas das páginas de curso são componentes técnicos representativos e precisam ser validadas contra a matriz curricular vigente antes da publicação institucional.
