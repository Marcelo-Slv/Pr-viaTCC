import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { Oferta, brl, ofertaPorId } from '../../core/data';

@Component({
  selector: 'app-app-reserva',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <div class="phone-head">
        <div>
          <h2>Reservar</h2>
          <p>Confirme os detalhes da sua reserva</p>
        </div>
      </div>

      <div class="offer-card" style="cursor: default">
        <div class="offer-thumb"><img [src]="oferta.imagem" [alt]="oferta.titulo" /></div>
        <div class="offer-info">
          <h3>{{ oferta.titulo }}</h3>
          <span class="store">{{ oferta.loja }}</span>
          <div class="offer-price">
            <span class="new">{{ brl(oferta.preco) }}</span>
            <span class="old">{{ brl(oferta.precoOriginal) }}</span>
          </div>
        </div>
      </div>

      <div class="row between mt-3">
        <span class="small" style="font-weight: 700">Quantidade</span>
        <div class="qty">
          <button (click)="menos()" [disabled]="qty === 1">−</button>
          <span>{{ qty }}</span>
          <button (click)="mais()" [disabled]="qty >= oferta.estoque">+</button>
        </div>
      </div>
      <p class="small muted mt-1">{{ oferta.estoque }} unidades disponíveis</p>

      <div class="mt-3">
        <span class="small" style="font-weight: 700">Como você quer receber?</span>
        <div class="grid grid-2 mt-1" style="gap: 10px">
          <button class="card" [style.borderColor]="modalidade === 'Retirada' ? 'var(--green-3)' : 'var(--line)'" (click)="modalidade = 'Retirada'">
            <b class="small">🏪 Retirada</b>
            <p class="muted" style="font-size: .7rem">Grátis · {{ oferta.retirada }}</p>
          </button>
          <button class="card" [style.borderColor]="modalidade === 'Entrega' ? 'var(--green-3)' : 'var(--line)'" (click)="modalidade = 'Entrega'">
            <b class="small">🛵 Entrega</b>
            <p class="muted" style="font-size: .7rem">+ {{ brl(5.9) }} · motoboy parceiro</p>
          </button>
        </div>
      </div>

      <div class="card soft mt-3">
        <div class="row between">
          <span class="small muted">Subtotal</span>
          <b class="small">{{ brl(oferta.preco * qty) }}</b>
        </div>
        <div class="row between mt-1">
          <span class="small muted">Entrega</span>
          <b class="small">{{ modalidade === 'Entrega' ? brl(5.9) : 'Grátis' }}</b>
        </div>
        <div class="row between mt-2" style="border-top: 1px solid var(--line); padding-top: 10px">
          <span class="small" style="font-weight: 800">Total</span>
          <b style="font-size: 1.1rem; color: var(--orange)">{{ brl(total) }}</b>
        </div>
      </div>

      <a class="btn btn-orange btn-block mt-3" [routerLink]="['/app/pagamento', oferta.id]">Ir para o pagamento</a>
      <p class="small muted center mt-2">A reserva segura suas unidades por 15 minutos.</p>
    </app-frame>
  `,
})
export class AppReservaComponent {
  oferta: Oferta;
  qty = 1;
  modalidade: 'Retirada' | 'Entrega' = 'Retirada';
  brl = brl;

  constructor(route: ActivatedRoute) {
    this.oferta = ofertaPorId(route.snapshot.paramMap.get('id'));
  }

  get total(): number {
    return this.oferta.preco * this.qty + (this.modalidade === 'Entrega' ? 5.9 : 0);
  }

  mais() {
    if (this.qty < this.oferta.estoque) this.qty++;
  }

  menos() {
    if (this.qty > 1) this.qty--;
  }
}
