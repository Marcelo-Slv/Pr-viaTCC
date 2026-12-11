import { AfterViewInit, Component, HostListener, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import Lenis from 'lenis';
import { SiteHeaderComponent } from '../../shared/site-header.component';

@Component({
  selector: 'app-home',
  imports: [RouterLink, SiteHeaderComponent],
  styleUrl: './home.css',
  template: `
    <app-site-header />

    <div class="ed-page">
      <!-- HERO -->
      <section class="ed-hero" id="inicio">
        <div class="ed-container ed-hero-grid">
          <div class="ed-hero-copy">
            <div class="ed-eyebrow up" style="--d: .05s">
              <span class="ed-eyebrow-line"></span>
              Plataforma de combate ao desperdício
            </div>
            <h1 class="ed-hero-title up" style="--d: .12s">
              Comida boa<br />não precisa <em>virar lixo.</em>
            </h1>
            <p class="ed-hero-lead up" style="--d: .2s">
              O <strong>OffFood</strong> conecta estabelecimentos com excedentes de alimentos a
              consumidores que buscam preço justo — gerando receita para o comércio e reduzindo o
              descarte.
            </p>
            <div class="ed-hero-cta up" style="--d: .28s">
              <a class="ed-btn ed-btn-solid" routerLink="/prototipo">Acessar o app</a>
              <a class="ed-btn ed-btn-ghost" routerLink="/" fragment="solucao">
                Como funciona
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
            <div class="ed-hero-stats up" style="--d: .36s">
              <div><b>Comércio</b><span>mais receita, menos descarte</span></div>
              <div><b>Consumidor</b><span>comida boa por menos</span></div>
              <div><b>Planeta</b><span>menos desperdício</span></div>
            </div>
          </div>

          <div class="ed-hero-visual up" style="--d: .2s">
            <span class="ed-blob ed-blob-1"></span>
            <span class="ed-blob ed-blob-2"></span>

            <div class="ed-seal" aria-hidden="true">
              <svg viewBox="0 0 120 120">
                <defs>
                  <path id="circlePath" d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0" />
                </defs>
                <text>
                  <textPath href="#circlePath" startOffset="0%">
                    ODS 12 · MENOS DESPERDÍCIO · COMIDA BOA ·
                  </textPath>
                </text>
              </svg>
              <svg class="ed-seal-leaf" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                <path d="M2 21c0-3 1.85-5.36 5.08-6" />
              </svg>
            </div>

            <article class="ed-food-card ed-food-main">
              <div class="ed-food-media media-bread">
                <svg viewBox="0 0 200 200" fill="none">
                  <circle cx="100" cy="100" r="84" fill="#e6c48c" opacity=".45" />
                  <ellipse cx="100" cy="122" rx="58" ry="26" fill="#b9822a" opacity=".35" />
                  <path d="M52 120c0-30 22-48 48-48s48 18 48 48c0 12-10 20-48 20s-48-8-48-20Z" fill="#d7a13c" />
                  <path d="M52 120c0-30 22-48 48-48s48 18 48 48" stroke="#b9822a" stroke-width="3" />
                  <path d="M74 116l9 14M92 110l9 18M110 110l9 18M128 116l9 14" stroke="#b9822a" stroke-width="3" stroke-linecap="round" />
                  <path d="M142 70c12-11 30-9 34 0-8 11-25 12-34 0Z" fill="#6f7d48" />
                  <path d="M145 70c8-2 18-2 26 0" stroke="#4f5b31" stroke-width="2" stroke-linecap="round" />
                </svg>
              </div>
              <div class="ed-food-info">
                <span class="ed-tag"><i></i> Padaria</span>
                <h3>Cesta de pães e bolos do dia</h3>
                <div class="ed-food-price">
                  <strong>Preço promocional</strong>
                  <span class="ed-discount">no app</span>
                </div>
              </div>
            </article>

            <div class="ed-float">
              <span class="ed-float-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6" />
                </svg>
              </span>
              <div><b>Comida boa</b><span>a preço justo</span></div>
            </div>
          </div>
        </div>

        <div class="ed-marquee" aria-hidden="true">
          <div class="ed-marquee-track">
            @for (n of [1, 2]; track n) {
              <span>Padarias</span><i></i><span>Restaurantes</span><i></i><span>Mercados</span><i></i>
              <span>Cafés</span><i></i><span>Hortifrútis</span><i></i><span>Docerias</span><i></i>
            }
          </div>
        </div>
      </section>

      <!-- PROBLEMA -->
      <section class="ed-section ed-problem" id="problema">
        <div class="ed-container">
          <div class="ed-problem-head reveal">
            <span class="ed-eyebrow"><span class="ed-eyebrow-line"></span> O problema</span>
            <h2 class="ed-h2">O desperdício começa <em>antes da mesa.</em></h2>
          </div>

          <div class="ed-problem-grid">
            <div class="ed-stat-big reveal">
              <span class="ed-stat-num">1/3</span>
              <p>de todo o alimento produzido no mundo é perdido ou desperdiçado.</p>
              <span class="ed-source">Fonte: FAO</span>
            </div>

            <div class="ed-problem-list">
              @for (p of problemas; track p.titulo; let i = $index) {
                <article class="ed-problem-item reveal" [style.--d]="i * 0.08 + 's'">
                  <span class="ed-problem-num">0{{ i + 1 }}</span>
                  <div>
                    <h3>{{ p.titulo }}</h3>
                    <p>{{ p.texto }}</p>
                  </div>
                </article>
              }
            </div>
          </div>
        </div>
      </section>

      <!-- SOLUÇÃO -->
      <section class="ed-section ed-solution" id="solucao">
        <div class="ed-container ed-solution-grid">
          <div class="ed-solution-visual reveal">
            <div class="ed-prop">
              <span class="ed-prop-ring"></span>
              <svg viewBox="0 0 260 300" fill="none" class="ed-prop-bag">
                <path d="M70 96h120l14 170H56L70 96Z" fill="#c99b5e" />
                <path d="M56 266h148" stroke="#a97c42" stroke-width="3" />
                <path d="M98 96c0-30 64-30 64 0" stroke="#a97c42" stroke-width="7" stroke-linecap="round" />
                <ellipse cx="130" cy="88" rx="52" ry="26" fill="#e0a94a" />
                <path d="M84 80c10-12 82-12 92 0" stroke="#b9822a" stroke-width="3" stroke-linecap="round" />
                <path d="M106 70l8 12M128 64l8 16M150 70l8 12" stroke="#b9822a" stroke-width="3" stroke-linecap="round" />
                <path d="M170 150c14-12 34-10 40 0-9 13-30 14-40 0Z" fill="#6f7d48" />
                <path d="M150 190c12-10 28-8 34 0-7 11-24 12-34 0Z" fill="#8a9a5e" />
                <circle cx="96" cy="200" r="12" fill="#c14a2e" />
                <circle cx="120" cy="214" r="9" fill="#d6a23f" />
              </svg>
              <div class="ed-prop-tag">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
                  <path d="M2 21c0-3 1.85-5.36 5.08-6" />
                </svg>
                <div><b>Preço justo</b><span>direto da loja</span></div>
              </div>
            </div>
          </div>

          <div class="ed-solution-copy reveal">
            <span class="ed-eyebrow"><span class="ed-eyebrow-line"></span> A solução</span>
            <h2 class="ed-h2">Uma ponte entre a sobra e a mesa.</h2>
            <p class="ed-lead">
              O OffFood é uma plataforma digital que conecta estabelecimentos com excedentes de
              alimentos a consumidores interessados em adquiri-los com desconto. Comida boa, preço
              justo e menos descarte.
            </p>
            <ul class="ed-checks">
              @for (c of checks; track c) {
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  {{ c }}
                </li>
              }
            </ul>
            <a class="ed-btn ed-btn-outline" routerLink="/prototipo">Ver o app em ação</a>
          </div>
        </div>
      </section>

      <!-- COMO FUNCIONA -->
      <section class="ed-section ed-steps" id="como-funciona">
        <div class="ed-container">
          <div class="ed-section-head reveal">
            <span class="ed-eyebrow"><span class="ed-eyebrow-line"></span> Como funciona</span>
            <h2 class="ed-h2">Do excedente à mesa<br />em quatro passos.</h2>
          </div>

          <div class="ed-steps-grid">
            @for (p of passos; track p.titulo; let i = $index) {
              <article class="ed-step reveal" [style.--d]="i * 0.1 + 's'">
                <span class="ed-step-num">0{{ i + 1 }}</span>
                <h3>{{ p.titulo }}</h3>
                <p>{{ p.texto }}</p>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- ASSINATURA -->
      <section class="ed-section ed-subscription" id="assinatura">
        <div class="ed-container ed-sub-grid">
          <div class="ed-sub-copy reveal">
            <span class="ed-eyebrow"><span class="ed-eyebrow-line"></span> Clube OffFood</span>
            <h2 class="ed-h2">Sua sacola toda semana, no dia que você escolher.</h2>
            <p class="ed-lead">
              Assine o Clube OffFood e receba uma sacola com excedentes da sua região toda semana.
              Escolha o dia e o horário — a gente cuida do resto.
            </p>
            <ul class="ed-checks ink">
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7" /></svg> Escolha o dia e o horário da semana.</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7" /></svg> Sacola com excedentes selecionados da região.</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7" /></svg> Preço fixo e cancelamento quando quiser.</li>
              <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m5 13 4 4L19 7" /></svg> Mais previsibilidade para você e para a loja.</li>
            </ul>
            <a class="ed-btn ed-btn-solid" routerLink="/prototipo">Assinar o clube</a>
          </div>

          <div class="ed-sub-visual reveal">
            <div class="ed-sub-card">
              <div class="ed-sub-card-top">
                <span class="ed-sub-badge">Clube OffFood</span>
                <span class="ed-sub-price">Preço fixo</span>
              </div>
              <div class="ed-sub-days">
                <span>S</span><span>T</span><span>Q</span><span class="on">Q</span><span>S</span><span>S</span><span>D</span>
              </div>
              <div class="ed-sub-info">
                <div><b>Quarta-feira</b><span>18h–20h</span></div>
                <div><b>1 sacola</b><span>excedentes da região</span></div>
              </div>
              <div class="ed-sub-footer">
                <span>Próxima entrega</span>
                <b>esta quarta</b>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- REDE B2B -->
      <section class="ed-section ed-network" id="rede">
        <div class="ed-container">
          <div class="ed-section-head reveal">
            <span class="ed-eyebrow"><span class="ed-eyebrow-line"></span> OffFood Rede</span>
            <h2 class="ed-h2">Do atacado ao pequeno comércio.</h2>
            <p class="ed-lead">
              Além de conectar lojas a consumidores, o OffFood conecta grandes fornecedores e
              atacadistas a estabelecimentos menores. Comprando em grupo, o pequeno comércio acessa
              preços melhores e reduz o desperdício em toda a cadeia.
            </p>
          </div>

          <div class="ed-network-flow reveal">
            <div class="ed-network-node">
              <span class="ed-network-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z" /><path d="M14 9h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>
              </span>
              <b>Atacadistas e fornecedores</b>
              <span>Excedentes e compras em volume</span>
            </div>
            <span class="ed-network-arrow" aria-hidden="true">→</span>
            <div class="ed-network-node">
              <span class="ed-network-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v11h16V9" /><path d="M9 20v-6h6v6" /></svg>
              </span>
              <b>Pequenos estabelecimentos</b>
              <span>Compram em grupo, com preço melhor</span>
            </div>
            <span class="ed-network-arrow" aria-hidden="true">→</span>
            <div class="ed-network-node">
              <span class="ed-network-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.6" /><circle cx="18" cy="20" r="1.6" /><path d="M2 3h3l2.4 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" /></svg>
              </span>
              <b>Consumidores</b>
              <span>Recebem comida boa com desconto</span>
            </div>
          </div>

          <div class="ed-network-grid">
            <article class="ed-network-card reveal">
              <h3>Compra em grupo</h3>
              <p>Pequenos negócios se unem para comprar de atacadistas e reduzir o custo por unidade.</p>
            </article>
            <article class="ed-network-card reveal" style="--d: .08s">
              <h3>Excedentes aproveitados</h3>
              <p>O que sobra no atacado vira oferta para lojas menores, em vez de descarte.</p>
            </article>
            <article class="ed-network-card reveal" style="--d: .16s">
              <h3>Cadeia mais curta</h3>
              <p>Menos intermediários, menos perda e mais margem para o pequeno comércio.</p>
            </article>
          </div>
        </div>
      </section>

      <!-- ENTREGAS -->
      <section class="ed-section ed-delivery" id="entregas">
        <div class="ed-container ed-delivery-grid">
          <div class="ed-delivery-copy reveal">
            <span class="ed-eyebrow"><span class="ed-eyebrow-line"></span> Rota OffFood</span>
            <h2 class="ed-h2">Entrega que não mata o desconto.</h2>
            <p class="ed-lead">
              Diferente de modelos que dependem só da retirada, o OffFood agrupa pedidos de lojas
              próximas em uma única rota. Um entregador, vários pedidos — o frete se dilui e a
              economia chega até você.
            </p>
            <div class="ed-delivery-stats">
              <div><b>Frete justo</b><span>diluído entre pedidos</span></div>
              <div><b>Uma rota</b><span>vários pedidos</span></div>
              <div><b>Alcance</b><span>além da retirada</span></div>
            </div>
          </div>

          <div class="ed-delivery-visual reveal">
            <div class="ed-route">
              <svg viewBox="0 0 420 320" preserveAspectRatio="none">
                <path class="ed-route-path" d="M50 250 C 120 210, 130 270, 190 210 S 280 130, 370 170" />
                <circle class="ed-route-dot" cx="50" cy="250" r="6" />
                <circle class="ed-route-dot" cx="190" cy="210" r="6" />
                <circle class="ed-route-dot" cx="370" cy="170" r="6" />
              </svg>
              <span class="ed-route-courier">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z" /><path d="M14 9h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>
              </span>
              <span class="ed-route-tag tag-1">Padaria</span>
              <span class="ed-route-tag tag-2">Mercado</span>
              <span class="ed-route-tag tag-3">Café</span>
            </div>
          </div>
        </div>
      </section>

      <!-- RECURSOS -->
      <section class="ed-section ed-resources" id="recursos">
        <div class="ed-container">
          <div class="ed-section-head reveal">
            <span class="ed-eyebrow"><span class="ed-eyebrow-line"></span> Recursos</span>
            <h2 class="ed-h2">O que a plataforma entrega.</h2>
            <p class="ed-lead">Recursos pensados para clientes, estabelecimentos e administração.</p>
          </div>

          <div class="ed-bento">
            <article class="ed-bento-card ed-bento-map reveal">
              <div class="ed-bento-map-top">
                <span class="ed-eyebrow small">Busca por proximidade</span>
                <h3>Ofertas perto de você</h3>
                <p>Filtre por categoria e faixa de preço e encontre comida boa a poucos minutos.</p>
              </div>
              <div class="ed-map">
                <span class="ed-map-pin pin-1"><i></i></span>
                <span class="ed-map-pin pin-2"><i></i></span>
                <span class="ed-map-pin pin-3"><i></i></span>
                <span class="ed-map-you"></span>
                <span class="ed-map-ring"></span>
              </div>
            </article>

            @for (r of recursos; track r.titulo) {
              <article class="ed-bento-card reveal">
                <span class="ed-bento-icon">
                  @switch (r.icone) {
                    @case ('lock') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></svg>
                    }
                    @case ('store') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v11h16V9" /><path d="M9 20v-6h6v6" /></svg>
                    }
                    @case ('pin') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11a7 7 0 1 1 14 0c0 4.8-7 11-7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>
                    }
                    @case ('ticket') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h18v4a2 2 0 0 0 0 2v4H3v-4a2 2 0 0 0 0-2V7Z" /><path d="M12 7v10" /></svg>
                    }
                    @case ('card') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" /></svg>
                    }
                    @case ('truck') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z" /><path d="M14 9h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>
                    }
                    @case ('star') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7L12 3Z" /></svg>
                    }
                    @case ('shield') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></svg>
                    }
                  }
                </span>
                <h3>{{ r.titulo }}</h3>
                <p>{{ r.texto }}</p>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- IMPACTO -->
      <section class="ed-section ed-impact" id="impacto">
        <div class="ed-container ed-impact-inner">
          <div class="ed-impact-copy reveal">
            <span class="ed-eyebrow light"><span class="ed-eyebrow-line"></span> Impacto</span>
            <h2 class="ed-h2 light">Alinhado ao ODS 12.</h2>
            <p class="ed-impact-lead">
              Consumo e produção responsáveis, com foco na meta 12.3: reduzir o desperdício de
              alimentos no varejo e no consumo. Cada compra evita descarte e fortalece o comércio
              local.
            </p>
          </div>

          <div class="ed-impact-grid">
            <div class="ed-impact-stat reveal"><b>Menos</b><span>desperdício de comida</span></div>
            <div class="ed-impact-stat reveal" style="--d: .08s"><b>Mais</b><span>acesso a comida boa</span></div>
            <div class="ed-impact-stat reveal" style="--d: .16s"><b>Cadeia</b><span>curta e mais justa</span></div>
            <div class="ed-impact-stat reveal" style="--d: .24s"><b>ODS 12</b><span>meta 12.3</span></div>
          </div>
        </div>
      </section>

      <!-- PÚBLICO -->
      <section class="ed-section ed-audience" id="publico">
        <div class="ed-container">
          <div class="ed-section-head reveal">
            <span class="ed-eyebrow"><span class="ed-eyebrow-line"></span> Para quem</span>
            <h2 class="ed-h2">Um ecossistema, vários perfis.</h2>
            <p class="ed-lead">Cada ator tem uma experiência própria dentro da plataforma.</p>
          </div>

          <div class="ed-audience-grid">
            @for (a of publico; track a.titulo; let i = $index) {
              <article class="ed-audience-card reveal" [style.--d]="i * 0.08 + 's'">
                <span class="ed-audience-ico">
                  @switch (a.icone) {
                    @case ('cart') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.6" /><circle cx="18" cy="20" r="1.6" /><path d="M2 3h3l2.4 12.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 2-1.6L21 8H6" /></svg>
                    }
                    @case ('store') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v11h16V9" /><path d="M9 20v-6h6v6" /></svg>
                    }
                    @case ('truck') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z" /><path d="M14 9h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>
                    }
                    @case ('shield') {
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></svg>
                    }
                  }
                </span>
                <h3>{{ a.titulo }}</h3>
                <p>{{ a.texto }}</p>
              </article>
            }
          </div>
        </div>
      </section>

      <!-- CTA -->
      <section class="ed-cta" id="contato">
        <div class="ed-container ed-cta-inner">
          <div class="reveal">
            <span class="ed-eyebrow light"><span class="ed-eyebrow-line"></span> Próximo passo</span>
            <h2 class="ed-h2 light">Conheça o OffFood<br />na prática.</h2>
            <p class="ed-cta-lead">
              Encontre ofertas perto de você, reserve pelo app e retire ou receba em casa.
            </p>
          </div>
          <div class="ed-cta-actions reveal" style="--d: .1s">
            <a class="ed-btn ed-btn-cream" routerLink="/prototipo">Acessar o app</a>
            <a class="ed-btn ed-btn-ghost light" routerLink="/" fragment="inicio">Voltar ao topo</a>
          </div>
        </div>
      </section>

      <footer class="ed-footer">
        <div class="ed-container ed-footer-inner">
          <div class="ed-footer-brand">
            <a class="ed-logo" routerLink="/">Off<span>Food</span></a>
            <p>Comida boa, preço justo e menos desperdício.</p>
          </div>
          <div class="ed-footer-col">
            <b>Navegue</b>
            <a routerLink="/" fragment="problema">O problema</a>
            <a routerLink="/" fragment="solucao">Solução</a>
            <a routerLink="/" fragment="como-funciona">Como funciona</a>
            <a routerLink="/" fragment="recursos">Recursos</a>
          </div>
          <div class="ed-footer-col">
            <b>Produto</b>
            <a routerLink="/" fragment="assinatura">Assinatura</a>
            <a routerLink="/" fragment="rede">Atacado</a>
            <a routerLink="/" fragment="entregas">Entregas</a>
            <a routerLink="/prototipo">Acessar o app</a>
          </div>
          <div class="ed-footer-col">
            <b>OffFood</b>
            <span>São Paulo · Brasil</span>
            <span>2026</span>
          </div>
        </div>
        <div class="ed-container ed-footer-bottom">
          <p>© 2026 OffFood. Todos os direitos reservados.</p>
          <p>Comida boa, preço justo e menos desperdício.</p>
        </div>
      </footer>
    </div>
  `,
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  problemas = [
    {
      titulo: 'Desperdício diário',
      texto:
        'Excedentes, sobras do dia e itens próximos do vencimento acabam no lixo mesmo estando próprios para consumo.',
    },
    {
      titulo: 'Preço cheio',
      texto:
        'Consumidores pagam valor integral por alimentos que poderiam ser vendidos com desconto e evitar o descarte.',
    },
    {
      titulo: 'Impacto ambiental',
      texto:
        'O descarte de alimentos gera metano em aterros e desperdiça água, solo e energia usados na produção.',
    },
  ];

  checks = [
    'Estabelecimentos publicam ofertas com preço promocional.',
    'Consumidores encontram comida próxima e economizam.',
    'Pagamento combinado direto com o estabelecimento.',
    'Retirada no local ou entrega por parceiro.',
  ];

  passos = [
    {
      titulo: 'A loja publica',
      texto:
        'O estabelecimento cadastra a oferta com título, descrição, categoria, preço original e promocional, estoque e janela de retirada.',
    },
    {
      titulo: 'O cliente encontra',
      texto:
        'O consumidor busca ofertas próximas à sua localização e filtra por categoria de alimento e faixa de preço.',
    },
    {
      titulo: 'Reserva e combina',
      texto:
        'A reserva gera um código único. O pagamento é combinado diretamente com o estabelecimento, na retirada ou na entrega.',
    },
    {
      titulo: 'Retira ou recebe',
      texto:
        'O cliente retira no local apresentando o código ou recebe por um parceiro de entrega, acompanhando o status.',
    },
  ];

  recursos = [
    { icone: 'lock', titulo: 'Cadastro e validação', texto: 'Contas para cliente e estabelecimento, com validação de dados e de CNPJ.' },
    { icone: 'store', titulo: 'Publicação de ofertas', texto: 'Preço original e promocional, categoria, estoque e janela de retirada.' },
    { icone: 'pin', titulo: 'Busca por proximidade', texto: 'Ofertas perto de você, com filtro por categoria e faixa de preço.' },
    { icone: 'ticket', titulo: 'Reserva com código', texto: 'Código único por pedido, com confirmação de retirada pelo estabelecimento.' },
    { icone: 'card', titulo: 'Pagamento presencial', texto: 'O OffFood registra as condições combinadas, sem processar valores.' },
    { icone: 'truck', titulo: 'Retirada ou entrega', texto: 'Retirada no local ou entrega por parceiro, com acompanhamento do status.' },
    { icone: 'star', titulo: 'Avaliações e favoritos', texto: 'Avalie higiene, atendimento e conteúdo da sacola e salve lugares favoritos.' },
    { icone: 'shield', titulo: 'Moderação e suporte', texto: 'Aprovação de cadastros, denúncias, reclamações e moderação de avaliações.' },
  ];

  publico = [
    { icone: 'cart', titulo: 'Consumidores', texto: 'Encontram comida boa perto de casa com desconto, reservam pelo app e retiram ou recebem.' },
    { icone: 'store', titulo: 'Estabelecimentos', texto: 'Publicam excedentes, controlam estoque e janelas de retirada e reduzem o descarte.' },
    { icone: 'truck', titulo: 'Parceiros de entrega', texto: 'Recebem solicitações de entrega, aceitam e atualizam o andamento até a conclusão.' },
    { icone: 'shield', titulo: 'Equipe interna', texto: 'Gestor de Parceiros, Compliance e Suporte cuidam de aprovações, moderação e atendimento.' },
  ];

  private lenis?: Lenis;
  private rafId?: number;
  private observer?: IntersectionObserver;

  ngAfterViewInit() {
    this.initLenis();
    this.initReveal();
    this.initCounters();

    // Espera a restauração de scroll do router terminar antes de ir ao fragmento.
    setTimeout(() => this.scrollToHash(), 700);
  }

  ngOnDestroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.lenis?.destroy();
    this.observer?.disconnect();
    document.documentElement.classList.remove('menu-open');
  }

  @HostListener('window:offfood-menu', ['$event'])
  onMenuToggle(event: Event) {
    if (!this.lenis) return;
    (event as CustomEvent<boolean>).detail ? this.lenis.stop() : this.lenis.start();
  }

  private initLenis() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    this.lenis = new Lenis({ lerp: 0.1, smoothWheel: true });
    const raf = (time: number) => {
      this.lenis?.raf(time);
      this.rafId = requestAnimationFrame(raf);
    };
    this.rafId = requestAnimationFrame(raf);
  }

  private initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            this.observer?.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' },
    );
    els.forEach((el) => this.observer?.observe(el));
  }

  private initCounters() {
    const els = document.querySelectorAll<HTMLElement>('[data-count]');
    if (!els.length) return;

    const run = (el: HTMLElement) => {
      const target = parseFloat(el.dataset['count'] || '0');
      const suffix = el.dataset['suffix'] || '';
      const decimals = (el.dataset['count'] || '').includes('.') ? 1 : 0;
      const duration = 1400;
      const start = performance.now();

      const tick = (now: number) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        const value = (target * eased).toFixed(decimals).replace('.', ',');
        el.textContent = value + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            run(entry.target as HTMLElement);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 },
    );
    els.forEach((el) => obs.observe(el));
  }

  private scrollToHash(attempt = 0) {
    const hash = window.location.hash;
    if (!hash) return;

    const alvo = document.querySelector(hash);
    if (alvo) {
      if (this.lenis) {
        this.lenis.scrollTo(alvo as HTMLElement, { offset: -80 });
      } else {
        alvo.scrollIntoView({ behavior: 'auto', block: 'start' });
      }
      return;
    }
    if (attempt < 12) {
      setTimeout(() => this.scrollToHash(attempt + 1), 150);
    }
  }
}
