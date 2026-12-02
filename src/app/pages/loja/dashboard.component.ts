import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { OFERTAS, PEDIDOS, badgeFor, brl, pct } from '../../core/data';

@Component({
  selector: 'app-loja-dashboard',
  imports: [RouterLink, DashShellComponent],
  template: `
    <app-dash-shell
      tipo="loja"
      titulo="Dashboard"
      subtitulo="Resumo da Padaria Vila Nova · hoje"
    >
      <a actions class="btn btn-orange btn-sm" routerLink="/loja/ofertas/nova">+ Nova oferta</a>

      <div class="kpis">
        <div class="kpi">
          <div class="label">Ofertas ativas</div>
          <b>4</b>
          <small>+1 hoje</small>
        </div>
        <div class="kpi">
          <div class="label">Reservas hoje</div>
          <b>18</b>
          <small>+12% vs. ontem</small>
        </div>
        <div class="kpi">
          <div class="label">Receita do dia</div>
          <b>{{ brl(342) }}</b>
          <small>+8% vs. ontem</small>
        </div>
        <div class="kpi">
          <div class="label">Avaliação média</div>
          <b>4,8</b>
          <small>32 avaliações</small>
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <h2>Ofertas de hoje</h2>
          <a class="btn btn-soft btn-sm" routerLink="/loja/ofertas">Gerenciar</a>
        </div>
        <table class="table">
          <thead>
            <tr><th>Oferta</th><th>Preço</th><th>Estoque</th><th>Status</th></tr>
          </thead>
          <tbody>
            @for (o of ofertas; track o.id) {
              <tr>
                <td><b>{{ o.titulo }}</b><br /><span class="muted small">{{ o.categoria }}</span></td>
                <td>{{ brl(o.preco) }} <span class="muted small" style="text-decoration: line-through">{{ brl(o.precoOriginal) }}</span></td>
                <td>{{ o.estoque }} un.</td>
                <td><span class="badge ok">Ativa</span></td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="grid grid-2 mt-3">
        <div class="panel" style="margin-top: 0">
          <div class="panel-head"><h2>Últimas reservas</h2></div>
          <div class="grid" style="gap: 10px">
            @for (p of pedidos; track p.id) {
              <div class="row" style="gap: 10px">
                <img [src]="p.imagem" [alt]="p.titulo" style="width: 40px; height: 40px; border-radius: 10px; object-fit: cover" />
                <div style="flex: 1; min-width: 0">
                  <b class="small">{{ p.titulo }}</b>
                  <p class="muted" style="font-size: .68rem">{{ p.codigo }} · {{ p.data }}</p>
                </div>
                <span class="badge" [class]="'badge ' + badgeFor(p.status)">{{ p.status }}</span>
              </div>
            }
          </div>
        </div>

        <div class="panel" style="margin-top: 0">
          <div class="panel-head"><h2>Resumo da semana</h2></div>
          <div class="grid" style="gap: 12px">
            @for (s of semana; track s.dia) {
              <div>
                <div class="row between">
                  <span class="small muted">{{ s.dia }}</span>
                  <span class="small" style="font-weight: 700">{{ s.valor }}</span>
                </div>
                <div class="progress mt-1"><i [style.width.%]="s.pct"></i></div>
              </div>
            }
          </div>
        </div>
      </div>
    </app-dash-shell>
  `,
})
export class LojaDashboardComponent {
  ofertas = OFERTAS.slice(0, 4);
  pedidos = PEDIDOS.slice(0, 3);
  brl = brl;
  pct = pct;
  badgeFor = badgeFor;
  semana = [
    { dia: 'Seg', valor: 'R$ 210', pct: 52 },
    { dia: 'Ter', valor: 'R$ 280', pct: 68 },
    { dia: 'Qua', valor: 'R$ 190', pct: 46 },
    { dia: 'Qui', valor: 'R$ 320', pct: 78 },
    { dia: 'Sex', valor: 'R$ 410', pct: 100 },
    { dia: 'Sáb', valor: 'R$ 360', pct: 88 },
    { dia: 'Dom', valor: 'R$ 150', pct: 36 },
  ];
}
