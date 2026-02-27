# Projeto Tailwind

Setup inicial com HTML puro, Tailwind CSS (versão estável mais recente via `npm`) e Docker.

## Pré-requisitos

- Node.js 20+
- npm 10+
- Docker + Docker Compose

## Estrutura

- `src/`: arquivos-fonte (HTML e CSS de entrada)
- `dist/`: artefatos gerados (CSS compilado)

## Uso local

1. Instalar dependências:

```bash
npm install
```

2. Rodar desenvolvimento (watch do Tailwind + webserver):

```bash
npm run dev
```

3. Acessar no navegador:

`http://localhost:8080`

4. Gerar build minificado:

```bash
npm run build:css
```

## Uso com Docker Compose (desenvolvimento)

- arquivo: `docker-compose.dev.yml`
- `tailwind`: compila CSS com watch contínuo (`--watch=always`)
- `web`: serve a aplicação com Nginx

```bash
docker compose -f docker-compose.dev.yml up --build
```

Acesse: `http://localhost:8080`

Observação: o compose de desenvolvimento usa volume dedicado para `node_modules` do container, evitando conflito com `node_modules` local.

## Uso com Docker Compose (produção)

- arquivo: `docker-compose.yml`
- sobe apenas o serviço final de produção (imagem multi-stage)

```bash
docker compose up --build -d
```

Acesse: `http://localhost:8080`

## Build manual da imagem final multi-stage

Para gerar a imagem final (stage `production`):

```bash
docker build --target production -t projeto-tailwind:latest .
```

Para rodar:

```bash
docker run --rm -p 8080:80 projeto-tailwind:latest
```
