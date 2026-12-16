# BiblioTech (LendoMais): Operação Nuvem Literária

Catálogo de livros com API em Node.js/Express (Service Pattern), PostgreSQL e frontend em React/Vite, empacotado em imagens Docker e publicado no Render.

## Links

| Item | URL |
| --- | --- |
| Frontend (Render) | _a preencher_ |
| API (Render) | _a preencher_ |
| Imagem do frontend (Docker Hub) | _a preencher_ |
| Imagem do backend (Docker Hub) | _a preencher_ |

## Rodando localmente

```bash
docker compose up -d --build
```

Frontend em http://localhost:8080 e API em http://localhost:3001/api/books.

## Publicando as imagens

```bash
docker build --platform linux/amd64 -t <usuario>/lendomais-backend:1.0.0 ./backend
docker build --platform linux/amd64 -t <usuario>/lendomais-frontend:1.0.0 ./frontend
docker push <usuario>/lendomais-backend:1.0.0
docker push <usuario>/lendomais-frontend:1.0.0
```

## Variáveis de ambiente no Render

| Serviço | Variável | Valor |
| --- | --- | --- |
| Backend | `DATABASE_URL` | Internal Database URL do PostgreSQL do Render |
| Backend | `PORT` | `3001` |
| Frontend | `VITE_API_URL` | URL pública da API (com ou sem `/api`) |
| Frontend | `PORT` | `80` |

## Maior desafio técnico

O maior desafio foi fazer o frontend encontrar a API na nuvem. O Vite substitui `import.meta.env.VITE_API_URL` no momento do `npm run build`, ou seja, o endereço fica gravado dentro da imagem, e definir a variável no painel do Render não teria nenhum efeito sobre uma imagem já publicada no Docker Hub. A solução foi ler a configuração em tempo de execução: um script executado na inicialização do contêiner Nginx gera o arquivo `config.js` a partir da variável `VITE_API_URL`, e o React lê esse valor antes de criar o cliente HTTP. Assim, a mesma imagem funciona em qualquer ambiente. Também foi preciso configurar o Nginx para devolver o `index.html` em rotas desconhecidas (roteamento de SPA) e adaptar a API para aceitar a `DATABASE_URL` do PostgreSQL.
