import { Component } from '@angular/core';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { AVALIACOES_ADMIN, badgeFor } from '../../core/data';

@Component({
  selector: 'app-admin-avaliacoes',
  imports: [DashShellComponent],
  template: `
    <app-dash-shell tipo="admin" titulo="Moderar avaliações" subtitulo="Publique, mantenha ou remova avaliações da plataforma">
      <span actions class="badge warn">{{ pendentes }} aguardando</span>

      <div class="grid grid-2">
        @for (a of avaliacoes; track a.texto) {
          <div class="panel" style="margin-top: 0">
            <div class="row between">
              <div>
                <b class="small">{{ a.cliente }}</b>
                <p class="muted" style="font-size: .7rem">{{ a.loja }}</p>
              </div>
              <span class="stars">{{ '★'.repeat(a.nota) }}{{ '☆'.repeat(5 - a.nota) }}</span>
            </div>
            <p class="mt-2" style="font-size: .84rem">{{ a.texto }}</p>
            <div class="row between mt-3">
              <span class="badge" [class]="'badge ' + badgeFor(a.status)">{{ a.status }}</span>
              <div class="row" style="gap: 6px">
                @if (a.status !== 'Publicada') {
                  <button class="chip" (click)="publicar(a)">Publicar</button>
                }
                @if (a.status !== 'Removida') {
                  <button class="chip" (click)="remover(a)">Remover</button>
                }
              </div>
            </div>
          </div>
        }
      </div>

      <div class="note mt-3">A moderação deve registrar quem avaliou e quando. Avaliações removidas não contam para a média da loja.</div>
    </app-dash-shell>
  `,
})
export class AdminAvaliacoesComponent {
  avaliacoes = AVALIACOES_ADMIN.map((a) => ({ ...a }));
  badgeFor = badgeFor;

  get pendentes(): number {
    return this.avaliacoes.filter((a) => a.status === 'Pendente').length;
  }

  publicar(a: { status: string }) {
    a.status = 'Publicada';
  }

  remover(a: { status: string }) {
    a.status = 'Removida';
  }
}
