import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { Oferta, brl, ofertaPorId, pct } from '../../core/data';

@Component({
  selector: 'app-app-oferta',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <a routerLink="/app/explorar" class="small muted" style="text-decoration: none">← Voltar</a>

      <div style="margin: 12px -20px 16px">
        <img [src]="oferta.imagem" [alt]="oferta.titulo" style="width: 100%; height: 220px; object-fit: cover" />
      </div>

      <span class="badge orange">-{{ pct(oferta.precoOriginal, oferta.preco) }}% hoje</span>
      <h2 style="font-size: 1.4rem; margin-top: 8px">{{ oferta.titulo }}</h2>
      <p class="muted small mt-1">{{ oferta.loja }} · ⭐ {{ oferta.avaliacao }}</p>

      <div class="offer-price mt-2">
        <span class="old">{{ brl(oferta.precoOriginal) }}</span>
        <span class="new" style="font-size: 1.6rem">{{ brl(oferta.preco) }}</span>
      </div>

      <p class="muted small mt-3">{{ oferta.descricao }}</p>

      <div class="card soft mt-3">
        <div class="row between">
          <span class="small muted">Retirada</span>
          <b class="small">{{ oferta.retirada }}</b>
        </div>
        <div class="row between mt-1">
          <span class="small muted">Estoque</span>
          <b class="small">{{ oferta.estoque }} unidades</b>
        </div>
        <div class="row between mt-1">
          <span class="small muted">Endereço</span>
          <b class="small">{{ oferta.endereco }}</b>
        </div>
      </div>

      <a class="btn btn-orange btn-block mt-3" [routerLink]="['/app/reserva', oferta.id]">Reservar agora</a>
      <a class="small center mt-2" [routerLink]="['/app/denuncia', oferta.id]" style="display: block; color: var(--muted); text-decoration: none">Denunciar esta oferta</a>
    </app-frame>
  `,
})
export class AppOfertaComponent {
  oferta: Oferta;
  brl = brl;
  pct = pct;

  constructor(route: ActivatedRoute) {
    this.oferta = ofertaPorId(route.snapshot.paramMap.get('id'));
  }
}
