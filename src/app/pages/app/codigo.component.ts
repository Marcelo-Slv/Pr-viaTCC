import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { Pedido, brl, pedidoPorId } from '../../core/data';

@Component({
  selector: 'app-app-codigo',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <div class="center" style="padding: 10px 0 4px">
        <div style="width: 64px; height: 64px; border-radius: 50%; background: #e7f5ee; display: grid; place-items: center; margin: 0 auto; font-size: 1.8rem">✓</div>
        <h2 class="mt-2">Reserva confirmada!</h2>
        <p class="muted small mt-1">Seu pagamento foi aprovado. Guarde o código abaixo.</p>
      </div>

      <div class="code-box mt-3">
        <p class="small muted">Código de retirada</p>
        <div class="code">{{ pedido.codigo }}</div>
        <p class="small muted mt-1">Apresente este código no balcão da loja</p>
      </div>

      <div class="card soft mt-3">
        <div class="row between">
          <span class="small muted">Pedido</span>
          <b class="small">{{ pedido.id }}</b>
        </div>
        <div class="row between mt-1">
          <span class="small muted">Loja</span>
          <b class="small">{{ pedido.loja }}</b>
        </div>
        <div class="row between mt-1">
          <span class="small muted">Retirada</span>
          <b class="small">Hoje, 18h–20h</b>
        </div>
        <div class="row between mt-1">
          <span class="small muted">Total pago</span>
          <b class="small" style="color: var(--orange)">{{ brl(pedido.total) }}</b>
        </div>
      </div>

      <div class="note mt-3">
        O código expira ao fim da janela de retirada. Se não puder buscar, cancele pelo pedido para
        liberar as unidades.
      </div>

      <a class="btn btn-primary btn-block mt-3" [routerLink]="['/app/pedidos', pedido.id]">Acompanhar pedido</a>
      <a class="btn btn-ghost btn-block mt-2" routerLink="/app/explorar">Voltar ao início</a>
    </app-frame>
  `,
})
export class AppCodigoComponent {
  pedido: Pedido;
  brl = brl;

  constructor(route: ActivatedRoute) {
    this.pedido = pedidoPorId(route.snapshot.paramMap.get('id'));
  }
}
