import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DashShellComponent } from '../../shared/dash-shell.component';

@Component({
  selector: 'app-loja-retiradas',
  imports: [RouterLink, DashShellComponent, FormsModule],
  template: `
    <app-dash-shell tipo="loja" titulo="Retiradas" subtitulo="Confirme o código e entregue a reserva">
      <a actions class="btn btn-ghost btn-sm" routerLink="/loja/ofertas">← Minhas ofertas</a>

      <div class="grid grid-2" style="align-items: start">
        <div class="panel" style="margin-top: 0">
          <div class="panel-head"><h2>Validar código</h2></div>
          <div class="field">
            <label>Código da reserva</label>
            <input [(ngModel)]="codigo" placeholder="OF-0000" style="text-transform: uppercase; letter-spacing: 2px; font-weight: 700" />
            <p class="hint">Peça o código ao cliente no balcão.</p>
          </div>
          <button class="btn btn-primary btn-block" (click)="validar()">Validar e confirmar retirada</button>

          @if (resultado === 'ok') {
            <div class="card soft mt-3" style="border-color: #bfe3cf">
              <span class="badge ok">✓ Código válido</span>
              <h3 class="mt-2">Reserva confirmada</h3>
              <p class="muted small mt-1">Cesta de pães e bolos do dia · Ana Souza · PED-1042</p>
            </div>
          }
          @if (resultado === 'erro') {
            <div class="card soft mt-3" style="border-color: #f2c7c2">
              <span class="badge danger">✕ Código inválido</span>
              <p class="muted small mt-2">Confira o código e tente novamente. O código expira ao fim da janela de retirada.</p>
            </div>
          }
        </div>

        <div class="panel" style="margin-top: 0">
          <div class="panel-head"><h2>Retiradas de hoje</h2><span class="badge">3 pendentes</span></div>
          <div class="grid" style="gap: 12px">
            @for (r of retiradas; track r.codigo) {
              <div class="row" style="gap: 10px">
                <div style="flex: 1">
                  <b class="small">{{ r.cliente }}</b>
                  <p class="muted" style="font-size: .7rem">{{ r.item }} · {{ r.hora }}</p>
                </div>
                <span class="badge" [class.ok]="r.status === 'Retirado'" [class.warn]="r.status === 'Pendente'">{{ r.status }}</span>
              </div>
            }
          </div>
        </div>
      </div>

      <div class="note mt-3">O código é único e de uso limitado. Após a confirmação, a reserva é concluída e o cliente é notificado.</div>
    </app-dash-shell>
  `,
})
export class LojaRetiradasComponent {
  codigo = '';
  resultado: 'ok' | 'erro' | null = null;
  retiradas = [
    { cliente: 'Ana Souza', item: 'Cesta de pães', hora: '18h–20h', codigo: 'OF-7K2P', status: 'Pendente' },
    { cliente: 'Bruno Lima', item: 'Combo café', hora: '17h–19h', codigo: 'OF-3H8R', status: 'Retirado' },
    { cliente: 'Carla Dias', item: 'Fatias de bolo', hora: '18h–20h', codigo: 'OF-5T1W', status: 'Pendente' },
  ];

  validar() {
    this.resultado = this.codigo.trim().toUpperCase() === 'OF-7K2P' ? 'ok' : 'erro';
  }
}
