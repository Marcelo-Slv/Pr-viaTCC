import { Component } from '@angular/core';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { RECLAMACOES, badgeFor } from '../../core/data';

@Component({
  selector: 'app-admin-reclamacoes',
  imports: [DashShellComponent],
  template: `
    <app-dash-shell tipo="admin" titulo="Reclamações" subtitulo="Atenda clientes e acompanhe a resolução">
      <span actions class="badge warn">{{ abertas }} abertas</span>

      <div class="panel">
        <div class="panel-head"><h2>Reclamações vinculadas a reservas</h2></div>
        <table class="table">
          <thead>
            <tr><th>ID</th><th>Pedido</th><th>Assunto</th><th>Cliente</th><th>Prioridade</th><th>Status</th><th>Ações</th></tr>
          </thead>
          <tbody>
            @for (r of reclamacoes; track r.id) {
              <tr>
                <td><b>{{ r.id }}</b></td>
                <td>{{ r.pedido }}</td>
                <td>{{ r.assunto }}</td>
                <td class="small">{{ r.cliente }}</td>
                <td><span class="badge" [class.danger]="r.prioridade === 'Alta'" [class.warn]="r.prioridade === 'Média'">{{ r.prioridade }}</span></td>
                <td><span class="badge" [class]="'badge ' + badgeFor(r.status)">{{ r.status }}</span></td>
                <td>
                  @if (r.status !== 'Resolvido') {
                    <button class="chip" (click)="resolver(r)">Resolver</button>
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
        <div class="kpi"><div class="label">Abertas</div><b>{{ contar('Aberto') }}</b></div>
        <div class="kpi"><div class="label">Em andamento</div><b>{{ contar('Em andamento') }}</b></div>
        <div class="kpi"><div class="label">Resolvidas</div><b>{{ contar('Resolvido') }}</b></div>
      </div>

      <div class="note mt-3">Cada reclamação mantém histórico de abertura, solução proposta e status até a resolução.</div>
    </app-dash-shell>
  `,
})
export class AdminReclamacoesComponent {
  reclamacoes = RECLAMACOES.map((r) => ({ ...r }));
  badgeFor = badgeFor;

  get abertas(): number {
    return this.reclamacoes.filter((r) => r.status === 'Aberto').length;
  }

  contar(status: string): number {
    return this.reclamacoes.filter((r) => r.status === status).length;
  }

  resolver(r: { status: string }) {
    r.status = 'Resolvido';
  }
}
