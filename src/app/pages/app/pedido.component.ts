import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { Pedido, badgeFor, brl, pedidoPorId } from '../../core/data';

@Component({
  selector: 'app-app-pedido',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <a routerLink="/app/pedidos" class="small muted" style="text-decoration: none">← Meus pedidos</a>

      <div class="row between mt-2">
        <div>
          <h2 style="font-size: 1.3rem">{{ pedido.id }}</h2>
          <p class="muted small">{{ pedido.loja }}</p>
        </div>
        <span class="badge" [class]="'badge ' + badgeFor(pedido.status)">{{ pedido.status }}</span>
      </div>

      <div class="card soft mt-3">
        <div class="row" style="gap: 12px">
          <img [src]="pedido.imagem" [alt]="pedido.titulo" style="width: 64px; height: 64px; border-radius: 12px; object-fit: cover" />
          <div style="flex: 1">
            <b class="small">{{ pedido.titulo }}</b>
            <p class="muted" style="font-size: .72rem">{{ pedido.modalidade }} · {{ pedido.data }}</p>
          </div>
          <b class="small" style="color: var(--orange)">{{ brl(pedido.total) }}</b>
        </div>
      </div>

      <h3 class="mt-3 mb-2">Acompanhamento</h3>
      <div class="timeline">
        @for (p of passos; track p.titulo) {
          <div class="tl-item" [class.done]="p.done">
            <div class="tl-dot"></div>
            <div>
              <b>{{ p.titulo }}</b>
              <span style="display: block">{{ p.desc }}</span>
            </div>
          </div>
        }
      </div>

      <div class="code-box mt-2">
        <p class="small muted">Código de retirada</p>
        <div class="code" style="font-size: 1.5rem">{{ pedido.codigo }}</div>
      </div>

      <div class="grid grid-2 mt-3" style="gap: 10px">
        <a class="btn btn-soft" routerLink="/app/explorar">Explorar mais</a>
        <a class="btn btn-ghost" routerLink="/app/avaliacoes">Avaliar</a>
      </div>
      <p class="small muted center mt-2">Precisa de ajuda? Abra uma reclamação pelo suporte.</p>
    </app-frame>
  `,
})
export class AppPedidoComponent {
  pedido: Pedido;
  brl = brl;
  badgeFor = badgeFor;

  constructor(route: ActivatedRoute) {
    this.pedido = pedidoPorId(route.snapshot.paramMap.get('id'));
  }

  get passos() {
    const s = this.pedido.status;
    const pronto = s.includes('Pronto') || s.includes('Saiu') || s.includes('Conclu');
    const fim = s.includes('Conclu');
    return [
      { titulo: 'Reserva feita', desc: 'Unidades separadas para você', done: true },
      { titulo: 'Pagamento aprovado', desc: 'Pagamento confirmado no app', done: true },
      {
        titulo: this.pedido.modalidade === 'Entrega' ? 'Saiu para entrega' : 'Pronto para retirada',
        desc: this.pedido.modalidade === 'Entrega' ? 'O motoboy parceiro está a caminho' : 'Apresente o código no balcão',
        done: pronto,
      },
      { titulo: 'Concluído', desc: 'Bom apetite e obrigado por salvar comida!', done: fim },
    ];
  }
}
