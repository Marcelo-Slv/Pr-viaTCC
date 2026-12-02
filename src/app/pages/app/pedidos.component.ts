import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { PEDIDOS, Pedido, badgeFor, brl } from '../../core/data';

@Component({
  selector: 'app-app-pedidos',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <div class="phone-head">
        <div>
          <h2>Meus pedidos</h2>
          <p>Acompanhe suas reservas</p>
        </div>
      </div>

      <div class="row wrap mb-3" style="gap: 8px">
        @for (f of filtros; track f) {
          <button class="chip" [class.active]="filtro === f" (click)="filtro = f">{{ f }}</button>
        }
      </div>

      <div class="grid" style="gap: 12px">
        @for (p of lista; track p.id) {
          <a class="card" [routerLink]="['/app/pedidos', p.id]" style="text-decoration: none; display: flex; gap: 12px; align-items: center">
            <img [src]="p.imagem" [alt]="p.titulo" style="width: 56px; height: 56px; border-radius: 12px; object-fit: cover" />
            <div style="flex: 1; min-width: 0">
              <b class="small" style="display: block">{{ p.titulo }}</b>
              <span class="muted" style="font-size: .7rem">{{ p.loja }} · {{ p.data }}</span>
              <div class="row mt-1" style="gap: 8px">
                <span class="badge" [class]="'badge ' + badgeFor(p.status)">{{ p.status }}</span>
                <b class="small" style="color: var(--orange)">{{ brl(p.total) }}</b>
              </div>
            </div>
          </a>
        } @empty {
          <div class="card soft center">
            <div style="font-size: 1.6rem">🧾</div>
            <p class="muted small mt-1">Nenhum pedido neste filtro.</p>
          </div>
        }
      </div>
    </app-frame>
  `,
})
export class AppPedidosComponent {
  filtros = ['Todos', 'Em andamento', 'Concluídos'];
  filtro = 'Todos';
  pedidos = PEDIDOS;
  brl = brl;
  badgeFor = badgeFor;

  get lista(): Pedido[] {
    if (this.filtro === 'Concluídos') return this.pedidos.filter((p) => p.status === 'Concluído');
    if (this.filtro === 'Em andamento')
      return this.pedidos.filter((p) => p.status !== 'Concluído' && p.status !== 'Não retirado');
    return this.pedidos;
  }
}
