import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteHeaderComponent } from '../../shared/site-header.component';

@Component({
  selector: 'app-prototipo',
  imports: [RouterLink, SiteHeaderComponent],
  styleUrl: './prototipo.css',
  template: `
    <app-site-header />

    <main class="pt-page">
      <!-- INTRO -->
      <section class="pt-hero">
        <div class="pt-container">
          <a class="pt-back" routerLink="/">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
            Voltar ao site
          </a>

          <span class="pt-eyebrow"><span></span> Demonstração interativa</span>
          <h1 class="pt-title">Dois lados,<br /><em>uma só plataforma.</em></h1>
          <p class="pt-lead">
            Escolha por onde quer entrar. Cada perfil tem uma jornada própria — e as telas se
            conectam sozinhas: cada ação leva ao próximo passo.
          </p>
        </div>
      </section>

      <!-- ESCOLHAS -->
      <section class="pt-choices">
        <div class="pt-container pt-grid">
          <!-- Consumidor -->
          <article class="pt-card pt-consumer">
            <div class="pt-card-top">
              <span class="pt-num">01</span>
              <span class="pt-role">Cliente</span>
              <span class="pt-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M6 8h12l1.2 12H4.8L6 8Z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>
              </span>
            </div>

            <h2 class="pt-card-title">Protótipo<br />Consumidor</h2>
            <p class="pt-card-text">
              Da fome de achar até a sacola na mão: encontre ofertas perto de você, reserve, pague
              e retire no local ou receba em casa.
            </p>

            <ol class="pt-steps">
              <li>Entrar</li>
              <li>Explorar</li>
              <li>Reservar</li>
              <li>Pagar</li>
              <li>Retirar</li>
            </ol>

            <div class="pt-actions">
              <a class="pt-btn pt-btn-solid" routerLink="/app/login">
                Abrir protótipo consumidor
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <a class="pt-link" routerLink="/app/explorar">Ou ir direto para as ofertas</a>
            </div>
          </article>

          <!-- Estabelecimento -->
          <article class="pt-card pt-store">
            <div class="pt-card-top">
              <span class="pt-num">02</span>
              <span class="pt-role">Estabelecimento</span>
              <span class="pt-ico">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M3 9l1.5-5h15L21 9" />
                  <path d="M4 9v11h16V9" />
                  <path d="M9 20v-6h6v6" />
                </svg>
              </span>
            </div>

            <h2 class="pt-card-title">Protótipo<br />Estabelecimento</h2>
            <p class="pt-card-text">
              Da sobra do dia à vitrine no app: acesse o painel, publique uma nova oferta e
              acompanhe estoque, retiradas e entregas.
            </p>

            <ol class="pt-steps">
              <li>Entrar</li>
              <li>Painel</li>
              <li>Nova oferta</li>
              <li>Estoque</li>
              <li>Retiradas</li>
            </ol>

            <div class="pt-actions">
              <a class="pt-btn pt-btn-cream" routerLink="/loja/login">
                Abrir protótipo estabelecimento
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </a>
              <a class="pt-link pt-link-light" routerLink="/loja/dashboard">Ou ir direto para o painel</a>
            </div>
          </article>
        </div>

        <!-- Administração -->
        <div class="pt-container">
          <article class="pt-admin">
            <div class="pt-admin-head">
              <span class="pt-num">03 · Administração</span>
              <h2>Protótipo Administração</h2>
            </div>
            <p>
              Aprove lojas, modere avaliações e denúncias e acompanhe reclamações em um só painel.
            </p>
            <a class="pt-btn pt-btn-outline" routerLink="/admin/login">
              Abrir protótipo administração
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </a>
          </article>
        </div>
      </section>

      <footer class="pt-foot">
        <div class="pt-container pt-foot-inner">
          <p>Demonstração visual: os dados são de exemplo e nada é enviado a um servidor.</p>
          <a routerLink="/">Voltar ao site</a>
        </div>
      </footer>
    </main>
  `,
})
export class PrototipoComponent {}
