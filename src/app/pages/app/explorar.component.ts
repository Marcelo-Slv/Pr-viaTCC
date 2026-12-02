import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { CATEGORIAS, OFERTAS, Oferta, brl, pct } from '../../core/data';

@Component({
  selector: 'app-app-explorar',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <div class="phone-head">
        <div>
          <h2>Olá, Ana 👋</h2>
          <p>O que vamos salvar hoje?</p>
        </div>
        <span class="badge ok">● {{ filtradas.length }} ofertas</span>
      </div>

      <a class="card soft" routerLink="/app/busca" style="display: flex; gap: 10px; align-items: center; text-decoration: none; padding: 14px 16px">
        <span>🔎</span>
        <span class="muted small">Buscar ofertas perto de você</span>
      </a>

      <div class="row wrap mt-3" style="gap: 8px">
        @for (c of categorias; track c) {
          <button class="chip" [class.active]="categoria === c" (click)="categoria = c">{{ c }}</button>
        }
      </div>

      <div class="row between mt-3 mb-2">
        <h3>Perto de você</h3>
        <a routerLink="/app/busca" class="small" style="color: var(--orange); font-weight: 700; text-decoration: none">Ver tudo</a>
      </div>

      <div class="offer-list">
        @for (o of filtradas; track o.id) {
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
              <div class="offer-meta">
                <span>📍 {{ o.distancia }} km</span>
                <span>🕒 {{ o.retirada }}</span>
              </div>
            </div>
          </a>
        } @empty {
          <div class="card soft center">
            <p class="muted small">Nenhuma oferta nessa categoria agora.</p>
          </div>
        }
      </div>
    </app-frame>
  `,
})
export class AppExplorarComponent {
  categorias = CATEGORIAS;
  categoria = 'Todos';
  ofertas = OFERTAS;
  brl = brl;
  pct = pct;

  get filtradas(): Oferta[] {
    return this.categoria === 'Todos'
      ? this.ofertas
      : this.ofertas.filter((o) => o.categoria === this.categoria);
  }
}
