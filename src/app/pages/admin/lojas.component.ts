import { Component } from '@angular/core';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { LOJAS, badgeFor } from '../../core/data';

@Component({
  selector: 'app-admin-lojas',
  imports: [DashShellComponent],
  template: `
    <app-dash-shell tipo="admin" titulo="Aprovar lojas" subtitulo="Analise cadastros e libere novos estabelecimentos">
      <span actions class="badge warn">{{ pendentes }} pendentes</span>

      <div class="panel">
        <div class="panel-head"><h2>Cadastros de estabelecimentos</h2></div>
        <table class="table">
          <thead>
            <tr><th>Estabelecimento</th><th>CNPJ</th><th>Categoria</th><th>Enviado em</th><th>Status</th><th>Ações</th></tr>
          </thead>
          <tbody>
            @for (l of lojas; track l.nome) {
              <tr>
                <td><b>{{ l.nome }}</b></td>
                <td class="small">{{ l.cnpj }}</td>
                <td>{{ l.categoria }}</td>
                <td class="small">{{ l.data }}</td>
                <td><span class="badge" [class]="'badge ' + badgeFor(l.status)">{{ l.status }}</span></td>
                <td>
                  @if (l.status === 'Pendente') {
                    <div class="row" style="gap: 6px">
                      <button class="chip" (click)="aprovar(l)">Aprovar</button>
                      <button class="chip" (click)="rejeitar(l)">Rejeitar</button>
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

      <div class="note mt-3">Ao rejeitar, informe o motivo ao estabelecimento. O motivo aparece na tela de status do cadastro.</div>
    </app-dash-shell>
  `,
})
export class AdminLojasComponent {
  lojas = LOJAS.map((l) => ({ ...l }));
  badgeFor = badgeFor;

  get pendentes(): number {
    return this.lojas.filter((l) => l.status === 'Pendente').length;
  }

  aprovar(l: { status: string }) {
    l.status = 'Aprovado';
  }

  rejeitar(l: { status: string }) {
    l.status = 'Rejeitado';
  }
}
