import { Component } from '@angular/core';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { DENUNCIAS, badgeFor } from '../../core/data';

@Component({
  selector: 'app-admin-denuncias',
  imports: [DashShellComponent],
  template: `
    <app-dash-shell tipo="admin" titulo="Denúncias" subtitulo="Verifique ofertas reportadas por clientes">
      <span actions class="badge danger">{{ abertas }} em análise</span>

      <div class="panel">
        <div class="panel-head"><h2>Denúncias registradas</h2></div>
        <table class="table">
          <thead>
            <tr><th>ID</th><th>Oferta</th><th>Motivo</th><th>Denunciante</th><th>Status</th><th>Ações</th></tr>
          </thead>
          <tbody>
            @for (d of denuncias; track d.id) {
              <tr>
                <td><b>{{ d.id }}</b></td>
                <td>{{ d.oferta }}</td>
                <td class="small">{{ d.motivo }}</td>
                <td class="small">{{ d.denunciante }}</td>
                <td><span class="badge" [class]="'badge ' + badgeFor(d.status)">{{ d.status }}</span></td>
                <td>
                  @if (d.status === 'Em análise') {
                    <div class="row" style="gap: 6px">
                      <button class="chip" (click)="procedente(d)">Procedente</button>
                      <button class="chip" (click)="arquivar(d)">Arquivar</button>
                    </div>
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
        <div class="kpi"><div class="label">Em análise</div><b>{{ contar('Em análise') }}</b></div>
        <div class="kpi"><div class="label">Procedentes</div><b>{{ contar('Procedente') }}</b></div>
        <div class="kpi"><div class="label">Arquivadas</div><b>{{ contar('Arquivada') }}</b></div>
      </div>

      <div class="note mt-3">Denúncia procedente pode resultar em pausa da oferta e notificação ao estabelecimento.</div>
    </app-dash-shell>
  `,
})
export class AdminDenunciasComponent {
  denuncias = DENUNCIAS.map((d) => ({ ...d }));
  badgeFor = badgeFor;

  get abertas(): number {
    return this.denuncias.filter((d) => d.status === 'Em análise').length;
  }

  contar(status: string): number {
    return this.denuncias.filter((d) => d.status === status).length;
  }

  procedente(d: { status: string }) {
    d.status = 'Procedente';
  }

  arquivar(d: { status: string }) {
    d.status = 'Arquivada';
  }
}
