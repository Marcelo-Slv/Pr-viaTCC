import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SiteHeaderComponent } from '../../shared/site-header.component';
import { TELAS, totalTelas } from '../../core/data';

@Component({
  selector: 'app-prototipo',
  imports: [RouterLink, SiteHeaderComponent],
  template: `
    <app-site-header />

    <section class="section tight" style="padding-top: 48px">
      <div class="shell">
        <a routerLink="/" class="small muted" style="text-decoration: none">← Voltar ao site</a>

        <div class="row between wrap mt-3">
          <div class="section-head" style="margin-bottom: 0">
            <span class="eyebrow">Protótipo navegável</span>
            <h1 style="font-size: clamp(2rem, 4vw, 3rem)">Todas as telas do OffFood</h1>
            <p class="lead">
              {{ totalTelas }} telas cobrindo as jornadas de cliente, estabelecimento e
              administração. É um protótipo visual: os dados são de exemplo e nada é enviado a um
              servidor.
            </p>
          </div>
          <div class="row wrap">
            <a class="btn btn-ghost" routerLink="/app/login">Entrar como cliente</a>
            <a class="btn btn-primary" routerLink="/loja/login">Entrar como loja</a>
          </div>
        </div>

        <div class="note mt-3">
          <strong>Como navegar:</strong> escolha um perfil abaixo. Dentro do protótipo, use o menu
          inferior (cliente) ou a barra lateral (loja e admin) para circular entre as telas. O botão
          “Voltar ao protótipo” retorna para esta página.
        </div>

        <div class="grid grid-3 mt-4" style="align-items: start">
          @for (g of telas; track g.grupo) {
            <article class="card lg">
              <div class="row between">
                <h3>{{ g.grupo }}</h3>
                <span class="badge orange">{{ g.itens.length }} telas</span>
              </div>
              <p class="muted small mt-1 mb-3">{{ g.desc }}</p>

              <div class="screens-grid" style="grid-template-columns: 1fr; gap: 10px">
                @for (t of g.itens; track t.rota) {
                  <a class="screen-link" [routerLink]="t.rota">
                    <b>{{ t.nome }}</b>
                    <span>{{ t.desc }}</span>
                  </a>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <footer class="site-footer">
      <div class="shell">
        <div>
          <a class="brand" routerLink="/">Off<span>Food</span></a>
          <p class="mt-1">Protótipo visual · sem autenticação ou coleta de dados</p>
        </div>
        <a class="btn btn-soft btn-sm" routerLink="/">Voltar à apresentação</a>
      </div>
    </footer>
  `,
})
export class PrototipoComponent {
  telas = TELAS;
  totalTelas = totalTelas;
}
