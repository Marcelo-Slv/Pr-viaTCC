import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { OFERTAS, brl, pct } from '../../core/data';

@Component({
  selector: 'app-app-favoritos',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <div class="phone-head">
        <div>
          <h2>Favoritos</h2>
          <p>Lugares e ofertas que você salvou</p>
        </div>
      </div>

      <h3 class="mb-2">Ofertas salvas</h3>
      <div class="offer-list">
        @for (o of favoritas; track o.id) {
          <div class="offer-card">
            <div class="offer-thumb"><img [src]="o.imagem" [alt]="o.titulo" /></div>
            <div class="offer-info">
              <span class="badge orange" style="align-self: flex-start">-{{ pct(o.precoOriginal, o.preco) }}%</span>
              <h3>{{ o.titulo }}</h3>
              <span class="store">{{ o.loja }}</span>
              <div class="row between" style="margin-top: auto">
                <div class="offer-price">
                  <span class="old">{{ brl(o.precoOriginal) }}</span>
                  <span class="new">{{ brl(o.preco) }}</span>
                </div>
                <button class="chip" (click)="remover(o.id)">Remover</button>
              </div>
            </div>
          </div>
        } @empty {
          <div class="card soft center">
            <div style="font-size: 1.6rem">❤️</div>
            <p class="muted small mt-1">Você ainda não salvou ofertas.</p>
            <a class="btn btn-soft btn-sm mt-2" routerLink="/app/explorar">Explorar ofertas</a>
          </div>
        }
      </div>

      <h3 class="mt-3 mb-2">Lojas favoritas</h3>
      <div class="grid" style="gap: 10px">
        @for (l of lojas; track l.nome) {
          <div class="card" style="display: flex; align-items: center; gap: 12px">
            <div class="avatar" style="width: 40px; height: 40px; flex: 0 0 40px; font-size: .7rem">{{ l.iniciais }}</div>
            <div style="flex: 1">
              <b class="small">{{ l.nome }}</b>
              <p class="muted" style="font-size: .7rem">{{ l.categoria }} · ⭐ {{ l.nota }}</p>
            </div>
            <span class="badge ok">Seguindo</span>
          </div>
        }
      </div>
    </app-frame>
  `,
})
export class AppFavoritosComponent {
  favoritas = OFERTAS.slice(0, 2);
  brl = brl;
  pct = pct;
  lojas = [
    { nome: 'Padaria Vila Nova', categoria: 'Padaria', nota: 4.8, iniciais: 'PV' },
    { nome: 'Café Aconchego', categoria: 'Café', nota: 4.9, iniciais: 'CA' },
  ];

  remover(id: string) {
    this.favoritas = this.favoritas.filter((o) => o.id !== id);
  }
}
