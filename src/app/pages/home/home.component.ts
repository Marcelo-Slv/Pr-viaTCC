import { AfterViewInit, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteHeaderComponent } from '../../shared/site-header.component';
import { EQUIPE, OFERTAS, TELAS, brl, pct, totalTelas } from '../../core/data';

@Component({
  selector: 'app-home',
  imports: [RouterLink, SiteHeaderComponent],
  template: `
    <app-site-header />

    <!-- HERO -->
    <section class="hero" id="inicio">
      <div class="shell hero-grid">
        <div class="fade-up">
          <span class="eyebrow">TCC · ETEC Horácio Augusto da Silveira · 2026</span>
          <h1>Menos desperdício,<br /><em>mais comida na mesa.</em></h1>
          <p class="lead">
            O <strong>OffFood</strong> conecta estabelecimentos com excedentes de alimentos a
            consumidores que querem pagar menos e ajudar a reduzir o descarte. Comida boa, preço
            camarada.
          </p>
          <div class="hero-cta">
            <a class="btn btn-orange" routerLink="/prototipo">Explorar o protótipo</a>
            <a class="btn btn-ghost" routerLink="/" fragment="video">Assistir ao vídeo</a>
          </div>
          <div class="hero-stats">
            <div class="stat"><b>66,1%</b><span>usariam o app com certeza</span></div>
            <div class="stat"><b>56</b><span>participantes na pesquisa</span></div>
            <div class="stat"><b>ODS 12</b><span>consumo responsável</span></div>
          </div>
        </div>

        <div class="hero-visual fade-up d2">
          <div class="hero-phone">
            <div class="mock-app">
              <div class="mock-top">
                <span class="mock-brand">Off<span>Food</span></span>
                <span class="mock-time">9:41</span>
              </div>
              <div class="mock-hello">
                <b>Olá, Ana 👋</b>
                <span>O que vamos salvar hoje?</span>
              </div>
              <div class="mock-search">🔎 Buscar ofertas perto de você</div>
              <div class="mock-offer">
                <div class="mock-thumb">🥖</div>
                <div class="mock-info">
                  <span class="mock-tag">Padaria · -52%</span>
                  <b>Cesta de pães e bolos</b>
                  <span class="mock-price"><s>R$ 25</s> <strong>R$ 12</strong></span>
                </div>
              </div>
              <div class="mock-offer">
                <div class="mock-thumb">🍱</div>
                <div class="mock-info">
                  <span class="mock-tag">Restaurante · -44%</span>
                  <b>Marmita executiva</b>
                  <span class="mock-price"><s>R$ 32</s> <strong>R$ 18</strong></span>
                </div>
              </div>
              <div class="mock-offer">
                <div class="mock-thumb">🥗</div>
                <div class="mock-info">
                  <span class="mock-tag">Saudável · -50%</span>
                  <b>Salada pronta</b>
                  <span class="mock-price"><s>R$ 28</s> <strong>R$ 14</strong></span>
                </div>
              </div>
              <div class="mock-nav">
                <span class="on">🍽️</span><span>🔎</span><span>🧾</span><span>❤️</span><span>👤</span>
              </div>
            </div>
          </div>
          <div class="floating-card">
            <span class="dot">🍞</span>
            <div>
              <b>Cesta de pães · -52%</b>
              <span>Retirada hoje, 18h–20h</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- A IDEIA -->
    <section class="section" id="ideia">
      <div class="shell">
        <div class="section-head">
          <span class="eyebrow">A ideia</span>
          <h2>Transformar sobra em oportunidade</h2>
          <p class="lead">
            Todos os dias, estabelecimentos descartam comida em boas condições porque ela não vai
            ser vendida a tempo. Ao mesmo tempo, muita gente deixa de comprar por causa do preço.
            O OffFood cria a ponte entre os dois lados.
          </p>
        </div>

        <div class="grid grid-3">
          <article class="card lg">
            <span class="badge danger">O problema</span>
            <h3 class="mt-2">Desperdício diário</h3>
            <p class="muted mt-1">
              Excedentes, sobras do dia e itens próximos do vencimento acabam no lixo mesmo estando
              próprios para consumo.
            </p>
          </article>
          <article class="card lg">
            <span class="badge ok">A solução</span>
            <h3 class="mt-2">Ofertas com desconto</h3>
            <p class="muted mt-1">
              A loja publica o excedente com preço promocional; o cliente encontra perto de casa,
              reserva, paga e retira ou recebe.
            </p>
          </article>
          <article class="card lg">
            <span class="badge">O impacto</span>
            <h3 class="mt-2">ODS 12</h3>
            <p class="muted mt-1">
              Consumo e produção responsáveis. Cada compra evita descarte, economiza recursos e
              fortalece o comércio local.
            </p>
          </article>
        </div>
      </div>
    </section>

    <!-- O APP -->
    <section class="section tight" id="app" style="background: var(--soft-2)">
      <div class="shell">
        <div class="section-head">
          <span class="eyebrow">O aplicativo</span>
          <h2>Como o OffFood funciona</h2>
          <p class="lead">Três passos para salvar comida e economizar.</p>
        </div>

        <div class="steps">
          <article class="step">
            <div class="step-num">01</div>
            <h3>Encontre ofertas</h3>
            <p>
              Abra o app e veja estabelecimentos próximos com alimentos próprios para consumo e
              preço reduzido. Filtre por categoria, distância e faixa de preço.
            </p>
          </article>
          <article class="step">
            <div class="step-num">02</div>
            <h3>Reserve e pague</h3>
            <p>
              Escolha a quantidade, reserve pelo app e pague com Pix, cartão de crédito ou débito.
              Você recebe um código único de retirada.
            </p>
          </article>
          <article class="step">
            <div class="step-num">03</div>
            <h3>Retire ou receba</h3>
            <p>
              Vá até a loja e apresente o código ou receba por entregador parceiro. Simples, rápido
              e sem burocracia.
            </p>
          </article>
        </div>

        <div class="grid grid-3 mt-4">
          <article class="feature-card">
            <div class="feature-icon">🔐</div>
            <h3>Cadastro e login</h3>
            <p>Contas para cliente, estabelecimento e administração, com validação de dados e CNPJ.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">🏪</div>
            <h3>Ofertas da loja</h3>
            <p>Publicação com preço original, promocional, categoria, estoque e janela de retirada.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">📍</div>
            <h3>Busca por proximidade</h3>
            <p>Ofertas perto de você, com filtros de categoria, preço e distância.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">🧾</div>
            <h3>Reserva com código</h3>
            <p>Código único por reserva, confirmação de pagamento e retirada no balcão.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">🛵</div>
            <h3>Retirada ou entrega</h3>
            <p>Retire na loja ou solicite entrega por motoboy parceiro, acompanhando o status.</p>
          </article>
          <article class="feature-card">
            <div class="feature-icon">⭐</div>
            <h3>Avaliação e favoritos</h3>
            <p>Avalie higiene, atendimento e conteúdo da sacola, e salve seus lugares favoritos.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- VÍDEO -->
    <section class="section" id="video">
      <div class="shell">
        <div class="video-section">
          <div class="row between wrap mb-3">
            <div>
              <span class="eyebrow" style="color: #ffb59f">Apresentação</span>
              <h2>Conheça o OffFood em movimento</h2>
              <p class="lead" style="margin-top: 8px">
                O vídeo de apresentação do projeto: a ideia, o problema e como o aplicativo
                pretende funcionar.
              </p>
            </div>
            <span class="badge" style="background: rgba(255,255,255,.12); color: #fff">Vídeo oficial</span>
          </div>

          <div class="video-frame">
            <video
              controls
              playsinline
              preload="metadata"
              poster="img/video-poster.jpg"
            >
              <source src="video/offfood.mp4" type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeo.
            </video>
          </div>

          <div class="video-meta">
            <span class="badge">OffFood · TCC 2026</span>
            <span class="badge">ETEC Horácio Augusto da Silveira</span>
            <span class="badge">2º DS</span>
          </div>
        </div>
      </div>
    </section>

    <!-- TELAS -->
    <section class="section tight" id="telas" style="background: var(--soft-2)">
      <div class="shell">
        <div class="row between wrap">
          <div class="section-head" style="margin-bottom: 0">
            <span class="eyebrow">Protótipo navegável</span>
            <h2>{{ totalTelas }} telas do aplicativo</h2>
            <p class="lead">
              Cliente, estabelecimento e administração. Toque em qualquer tela para navegar pelo
              protótipo como se fosse o app.
            </p>
          </div>
          <a class="btn btn-primary" routerLink="/prototipo">Ver todas as telas</a>
        </div>

        <div class="grid grid-3 mt-4">
          @for (g of telas; track g.grupo) {
            <article class="card lg">
              <div class="row between">
                <h3>{{ g.grupo }}</h3>
                <span class="badge">{{ g.itens.length }} telas</span>
              </div>
              <p class="muted small mt-1 mb-2">{{ g.desc }}</p>
              <div class="row wrap" style="gap: 8px">
                @for (t of g.itens.slice(0, 5); track t.rota) {
                  <a class="chip" [routerLink]="t.rota">{{ t.nome }}</a>
                }
                @if (g.itens.length > 5) {
                  <span class="chip" style="cursor: default">+{{ g.itens.length - 5 }}</span>
                }
              </div>
            </article>
          }
        </div>

        <div class="grid grid-3 mt-4">
          @for (o of ofertas.slice(0, 3); track o.id) {
            <a class="offer-card" [routerLink]="['/app/oferta', o.id]">
              <div class="offer-thumb"><img [src]="o.imagem" [alt]="o.titulo" /></div>
              <div class="offer-info">
                <span class="badge orange" style="align-self: flex-start">-{{ pct(o.precoOriginal, o.preco) }}%</span>
                <h3>{{ o.titulo }}</h3>
                <span class="store">{{ o.loja }}</span>
                <div class="offer-price">
                  <span class="old">{{ brl(o.precoOriginal) }}</span>
                  <span class="new">{{ brl(o.preco) }}</span>
                </div>
              </div>
            </a>
          }
        </div>
      </div>
    </section>

    <!-- EQUIPE -->
    <section class="section" id="equipe">
      <div class="shell">
        <div class="section-head">
          <span class="eyebrow">Quem está por trás</span>
          <h2>Nossa equipe</h2>
          <p class="lead">
            Trabalho de Conclusão de Curso de Desenvolvimento de Sistemas — ETEC Horácio Augusto da
            Silveira, São Paulo, 2026. Orientação: Quitéria e Valter.
          </p>
        </div>

        <div class="team-grid">
          @for (m of equipe; track m.nome) {
            <article class="member">
              <div class="avatar">{{ m.iniciais }}</div>
              <div>
                <b>{{ m.nome }}</b>
                <span>{{ m.papel }}</span>
              </div>
            </article>
          }
        </div>

        <div class="card soft mt-4">
          <div class="row between wrap">
            <div>
              <h3>Pronto para conhecer o app?</h3>
              <p class="muted small mt-1">
                O protótipo é navegável e cobre as jornadas de cliente, loja e administração.
              </p>
            </div>
            <a class="btn btn-orange" routerLink="/prototipo">Abrir o protótipo</a>
          </div>
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="shell">
        <div>
          <a class="brand" routerLink="/">Off<span>Food</span></a>
          <p class="mt-1">Projeto acadêmico · ETEC Horácio Augusto da Silveira · 2026</p>
        </div>
        <p>Feito com café e código. Protótipo visual, sem autenticação real.</p>
      </div>
    </footer>
  `,
})
export class HomeComponent implements AfterViewInit {
  equipe = EQUIPE;
  ofertas = OFERTAS;
  telas = TELAS;
  totalTelas = totalTelas;
  brl = brl;
  pct = pct;

  ngAfterViewInit() {
    // Espera a restauração de scroll do router terminar antes de ir ao fragmento.
    setTimeout(() => this.scrollToHash(), 700);
  }

  private scrollToHash(attempt = 0) {
    const hash = window.location.hash;
    if (!hash) return;

    const alvo = document.querySelector(hash);
    if (alvo) {
      alvo.scrollIntoView({ behavior: 'auto', block: 'start' });
      return;
    }
    if (attempt < 12) {
      setTimeout(() => this.scrollToHash(attempt + 1), 150);
    }
  }
}
