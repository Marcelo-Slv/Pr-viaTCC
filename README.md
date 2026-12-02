# OffFood · Site de apresentação e protótipo

> **🌐 Site publicado:** https://marcelo-slv.github.io/Pr-viaTCC/
> **📦 Repositório:** https://github.com/Marcelo-Slv/Pr-viaTCC

Site de apresentação do TCC **OffFood** e protótipo navegável do aplicativo.
O projeto apresenta a ideia, o problema, a solução, o vídeo oficial e as **31 telas**
do app (cliente, estabelecimento e administração), com o mesmo visual da prévia
original: verde `#0a2e1d`, laranja `#e05a36`, fundo creme `#f7f9f6` e fonte
**Plus Jakarta Sans**.

---

## Sobre o projeto

O **OffFood** conecta estabelecimentos que têm excedentes de alimentos a
consumidores que querem pagar menos e reduzir o desperdício. A loja publica o
excedente com desconto; o cliente encontra ofertas próximas, reserva, paga e
retira na loja ou recebe por entregador parceiro.

- **Tema:** consumo e produção responsáveis (ODS 12)
- **Curso:** Desenvolvimento de Sistemas — ETEC Horácio Augusto da Silveira
- **Ano:** 2026
- **Pesquisa:** 56 participantes; 66,1% usariam o app com certeza

---

## Acessar o site

| Página | Link |
| --- | --- |
| Apresentação | https://marcelo-slv.github.io/Pr-viaTCC/ |
| Índice do protótipo | https://marcelo-slv.github.io/Pr-viaTCC/prototipo |
| App do cliente | https://marcelo-slv.github.io/Pr-viaTCC/app/login |
| Painel da loja | https://marcelo-slv.github.io/Pr-viaTCC/loja/login |
| Painel administrativo | https://marcelo-slv.github.io/Pr-viaTCC/admin/login |

> No protótipo, **qualquer e-mail/senha ou CNPJ entra**: não existe autenticação
> real. Os dados são de exemplo e nada é enviado a um servidor.

---

## O que tem no site

- **Apresentação** (`/`): hero, a ideia, como o app funciona, vídeo oficial,
  grade de telas e equipe.
- **Vídeo** (`/#video`): pitch de apresentação embutido
  (`public/video/offfood.mp4`, ~15 MB, 1min46s).
- **Protótipo** (`/prototipo`): índice com todas as 31 telas, separadas por perfil.
- **Telas do cliente** (`/app/...`): jornada completa de busca, reserva e retirada.
- **Telas da loja** (`/loja/...`): dashboard, ofertas, estoque, retiradas e entregas.
- **Telas do admin** (`/admin/...`): aprovação de lojas, moderação e suporte.

---

## Tecnologias

- **Angular 21** — standalone components e rotas com *lazy loading*
- **TypeScript 5.9**
- **CSS puro** — design system próprio em `src/styles.css`
- **Sem backend** — todos os dados são mockados em `src/app/core/data.ts`
- **GitHub Pages** — hospedagem estática pela branch `gh-pages`

---

## Requisitos

- **Node.js** 20.19+, 22.12+ ou 24+
- **npm 11** (recomendado)
- **Git** (apenas para publicar)

> ⚠️ **npm 12:** a instalação do Angular pode falhar com `EALLOWSCRIPTS` por causa
> da nova configuração `allowScripts`. Use o npm 11:
>
> ```bash
> npx npm@11.7.0 install
> ```
>
> No Windows, se o comando `npm` falhar no PowerShell, use `npm.cmd`.

---

## Rodar localmente

```bash
# 1. instalar dependências
npm install

# 2. subir o servidor de desenvolvimento
npm start
```

Abra **http://localhost:4200**.

Para gerar o build de produção:

```bash
npm run build
```

A saída fica em `dist/offfood/browser`.

---

## Publicação no GitHub Pages

O site está publicado em
**https://marcelo-slv.github.io/Pr-viaTCC/** a partir da branch **`gh-pages`**.

### Como funciona

1. O build é gerado com `--base-href /Pr-viaTCC/`, porque o GitHub Pages serve
   o projeto em um subdiretório.
2. O conteúdo de `dist/offfood/browser` é enviado para a branch `gh-pages`.
3. `404.html` é uma cópia do `index.html`, permitindo abrir/atualizar rotas
   como `/prototipo` ou `/app/explorar` diretamente (fallback de SPA).
4. `.nojekyll` desativa o processamento do Jekyll.

### Atualizar o site depois de mudanças

```powershell
# 1. gerar o build com o caminho do Pages
npm run build -- --base-href /Pr-viaTCC/

# 2. preparar o fallback de rotas
Copy-Item dist/offfood/browser/index.html dist/offfood/browser/404.html -Force
New-Item -ItemType File -Force dist/offfood/browser/.nojekyll | Out-Null

# 3. publicar na branch gh-pages
cd dist/offfood/browser
git init -b gh-pages
git add -A
git commit -m "Deploy GitHub Pages"
git push -f https://github.com/Marcelo-Slv/Pr-viaTCC.git gh-pages
```

> O `dist/` é recriado a cada build, então os passos 2 e 3 precisam ser
> repetidos em toda atualização.

### Ativar o Pages do zero (se necessário)

1. Abra **Settings → Pages** no repositório.
2. Em **Source**, escolha **Deploy from a branch**.
3. Selecione a branch **`gh-pages`** e a pasta **`/ (root)`**.
4. Salve e aguarde o build (leva alguns minutos).

---

## Estrutura do projeto

```text
PréviaSite/
├── public/
│   ├── img/                    # imagens da prévia + poster do vídeo
│   └── video/offfood.mp4       # vídeo de apresentação
├── src/
│   ├── app/
│   │   ├── core/data.ts        # ofertas, pedidos, lojas, equipe e telas (mock)
│   │   ├── shared/             # header do site, moldura do app e shell dos painéis
│   │   ├── pages/
│   │   │   ├── home/           # página de apresentação
│   │   │   ├── prototipo/      # índice das telas
│   │   │   ├── app/            # telas do cliente
│   │   │   ├── loja/           # telas do estabelecimento
│   │   │   ├── admin/          # telas da administração
│   │   │   └── not-found.component.ts
│   │   ├── app.routes.ts       # todas as rotas
│   │   ├── app.config.ts       # providers e scroll
│   │   └── app.ts              # componente raiz
│   ├── styles.css              # design system global
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
└── README.md
```

> A pasta `_legacy/` (prévia antiga em HTML) fica apenas na máquina local e está
> no `.gitignore`; ela não faz parte do site publicado.

---

## Rotas do protótipo

### Cliente — `/app/...` (16 telas)

| Tela | Rota |
| --- | --- |
| Login | `/app/login` |
| Cadastro | `/app/cadastro` |
| Recuperar senha | `/app/recuperar` |
| Explorar ofertas | `/app/explorar` |
| Busca e filtros | `/app/busca` |
| Detalhe da oferta | `/app/oferta/cesta-paes` |
| Reserva | `/app/reserva/cesta-paes` |
| Pagamento | `/app/pagamento/cesta-paes` |
| Código de retirada | `/app/codigo/PED-1042` |
| Meus pedidos | `/app/pedidos` |
| Acompanhar pedido | `/app/pedidos/PED-1042` |
| Favoritos | `/app/favoritos` |
| Avaliações | `/app/avaliacoes` |
| Perfil | `/app/perfil` |
| Endereços | `/app/enderecos` |
| Denúncia | `/app/denuncia/cesta-paes` |

### Estabelecimento — `/loja/...` (9 telas)

| Tela | Rota |
| --- | --- |
| Login da loja | `/loja/login` |
| Cadastro da loja | `/loja/cadastro` |
| Dashboard | `/loja/dashboard` |
| Minhas ofertas | `/loja/ofertas` |
| Nova oferta | `/loja/ofertas/nova` |
| Estoque | `/loja/estoque` |
| Retiradas | `/loja/retiradas` |
| Entregas | `/loja/entregas` |
| Perfil da loja | `/loja/perfil` |

### Administração — `/admin/...` (6 telas)

| Tela | Rota |
| --- | --- |
| Login admin | `/admin/login` |
| Dashboard | `/admin/dashboard` |
| Aprovar lojas | `/admin/lojas` |
| Moderar avaliações | `/admin/avaliacoes` |
| Denúncias | `/admin/denuncias` |
| Reclamações | `/admin/reclamacoes` |

---

## Dados de demonstração

Tudo fica em **`src/app/core/data.ts`**. Para mudar ofertas, pedidos, lojas,
avaliações ou a equipe, edite esse arquivo — as telas se atualizam sozinhas.

- **Login do cliente:** qualquer e-mail e senha
- **Login da loja:** qualquer CNPJ e senha
- **Login do admin:** qualquer e-mail e senha
- **Código de retirada válido na tela da loja:** `OF-7K2P`

---

## Equipe

| Integrante | Função |
| --- | --- |
| Ryan Gustavo de Souza Morais | Documentação e requisitos |
| Enzo Fioraso dos Santos | Modelagem e casos de uso |
| Gustavo Silva de Souza | Pesquisa de mercado |
| Guilherme Bessa de Ávila | Design e protótipo |
| Marcelo Expedito da Silva | Front-end e apresentação |
| Rodrigo Mendoza Apaza | Diagramas e validação |

**Orientação:** Quitéria e Valter
**Instituição:** ETEC Horácio Augusto da Silveira — São Paulo, 2026

---

## Limitações e avisos

- Este é um **protótipo visual**: não há backend, banco de dados, autenticação
  real, cobrança ou envio de e-mails.
- Os botões de login entram direto nas telas, sem validar credenciais.
- O vídeo tem cerca de **15 MB**; em conexões lentas pode demorar para carregar.
- No GitHub Pages, abrir uma rota direta pode retornar **status 404** no
  cabeçalho HTTP, mas o `404.html` carrega o app e a rota funciona normalmente.
- O projeto é acadêmico e não possui licença de uso comercial definida.
