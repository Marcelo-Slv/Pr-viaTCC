import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { brl } from '../../core/data';

interface Entrega {
  id: string;
  cliente: string;
  endereco: string;
  valor: number;
  status: string;
}

@Component({
  selector: 'app-loja-entregas',
  imports: [RouterLink, DashShellComponent],
  template: `
    <app-dash-shell tipo="loja" titulo="Entregas" subtitulo="Despache pedidos para o motoboy parceiro">
      <a actions class="btn btn-ghost btn-sm" routerLink="/loja/ofertas">← Minhas ofertas</a>

      <div class="panel">
        <div class="panel-head"><h2>Pedidos para entrega</h2><span class="badge">{{ entregas.length }} pedidos</span></div>
        <table class="table">
          <thead>
            <tr><th>Pedido</th><th>Cliente</th><th>Endereço</th><th>Valor</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            @for (e of entregas; track e.id) {
              <tr>
                <td><b>{{ e.id }}</b></td>
                <td>{{ e.cliente }}</td>
                <td class="small">{{ e.endereco }}</td>
                <td>{{ brl(e.valor) }}</td>
                <td><span class="badge" [class.ok]="e.status === 'Entregue'" [class.orange]="e.status === 'Saiu para entrega'" [class.warn]="e.status === 'Aguardando'">{{ e.status }}</span></td>
                <td>
                  @if (e.status === 'Aguardando') {
                    <button class="chip" (click)="despachar(e)">Despachar</button>
                  } @else if (e.status === 'Saiu para entrega') {
                    <button class="chip" (click)="concluir(e)">Concluir</button>
                  } @else {
                    <span class="muted small">—</span>
                  }
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="grid grid-3 mt-3">
        <div class="kpi"><div class="label">Aguardando</div><b>{{ contar('Aguardando') }}</b></div>
        <div class="kpi"><div class="label">Em rota</div><b>{{ contar('Saiu para entrega') }}</b></div>
        <div class="kpi"><div class="label">Entregues hoje</div><b>{{ contar('Entregue') }}</b></div>
      </div>

      <div class="note mt-3">O OffFood apenas registra o status. A entrega é feita por um serviço de motoboy parceiro, externo ao sistema.</div>
    </app-dash-shell>
  `,
})
export class LojaEntregasComponent {
  brl = brl;
  entregas: Entrega[] = [
    { id: 'PED-1038', cliente: 'Bruno Lima', endereco: 'Rua das Acácias, 210', valor: 23.9, status: 'Aguardando' },
    { id: 'PED-1035', cliente: 'Carla Dias', endereco: 'Av. Central, 455', valor: 18, status: 'Saiu para entrega' },
    { id: 'PED-1030', cliente: 'Diego Alves', endereco: 'Rua Verde, 67', valor: 14, status: 'Entregue' },
    { id: 'PED-1027', cliente: 'Ana Souza', endereco: 'Rua das Flores, 120', valor: 19.9, status: 'Entregue' },
  ];

  contar(status: string): number {
    return this.entregas.filter((e) => e.status === status).length;
  }

  despachar(e: Entrega) {
    e.status = 'Saiu para entrega';
  }

  concluir(e: Entrega) {
    e.status = 'Entregue';
  }
}
