# OffFood · Site de apresentação + protótipo (Angular)

Site de apresentação do TCC **OffFood** e protótipo navegável do aplicativo.
Feito com **Angular 21** (standalone components, rotas lazy) e o mesmo visual da prévia original:
verde `#0a2e1d`, laranja `#e05a36`, fundo creme `#f7f9f6` e Plus Jakarta Sans.

## Rodar

```bash
npm install
npm start
```

Abra `http://localhost:4200`.

> Observação: o projeto foi instalado com **npm 11**. O npm 12 bloqueia o
> `ng new` por causa da nova configuração `allowScripts`.

## Build de produção

```bash
npm run build
```

Saída em `dist/offfood/browser`.

## O que tem no site

- **Apresentação** (`/`): hero, a ideia, o app, vídeo oficial, telas e equipe.
- **Vídeo**: `public/video/offfood.mp4` (embutido na seção “Vídeo”).
- **Protótipo** (`/prototipo`): índice de todas as telas.

### Telas do protótipo

**Cliente** (`/app/...`): login, cadastro, recuperar senha, explorar, busca,
detalhe da oferta, reserva, pagamento, código de retirada, pedidos,
acompanhamento, favoritos, avaliações, perfil, endereços e denúncia.

**Estabelecimento** (`/loja/...`): login, cadastro, dashboard, ofertas,
nova oferta, estoque, retiradas, entregas e perfil.

**Administração** (`/admin/...`): login, dashboard, aprovar lojas, moderar
avaliações, denúncias e reclamações.

## Estrutura

```text
src/
├── app/
│   ├── core/data.ts          # dados de exemplo (ofertas, pedidos, equipe, telas)
│   ├── shared/               # header do site, moldura do app e shell do painel
│   ├── pages/
│   │   ├── home/             # apresentação
│   │   ├── prototipo/        # índice das telas
│   │   ├── app/              # telas do cliente
│   │   ├── loja/             # telas do estabelecimento
│   │   └── admin/            # telas da administração
│   ├── app.routes.ts
│   └── app.config.ts
├── styles.css                # design system
└── index.html
public/
├── img/                      # imagens da prévia + mockup do app
└── video/offfood.mp4         # vídeo de apresentação
_legacy/                      # prévia antiga (login.html/home.html) preservada
```

## Aviso

Protótipo visual: os dados são de exemplo, não há backend, autenticação real
nem coleta de dados. Os botões de login entram direto nas telas.
