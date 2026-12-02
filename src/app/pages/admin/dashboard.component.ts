import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { AVALIACOES_ADMIN, DENUNCIAS, LOJAS, RECLAMACOES, badgeFor } from '../../core/data';

@Component({
  selector: 'app-admin-dashboard',
  imports: [RouterLink, DashShellComponent],
  template: `
    <app-dash-shell tipo="admin" titulo="Dashboard" subtitulo="Visão geral da plataforma OffFood">
      <a actions class="btn btn-orange btn-sm" routerLink="/admin/lojas">Aprovar lojas</a>

      <div class="kpis">
        <div class="kpi"><div class="label">Lojas ativas</div><b>42</b><small>+3 esta semana</small></div>
        <div class="kpi"><div class="label">Cadastros pendentes</div><b>{{ pendentes }}</b><small>aguardando análise</small></div>
        <div class="kpi"><div class="label">Denúncias abertas</div><b>2</b><small>1 nova hoje</small></div>
        <div class="kpi"><div class="label">Reclamações abertas</div><b>1</b><small>prioridade alta</small></div>
      </div>

      <div class="grid grid-2">
        <div class="panel" style="margin-top: 0">
          <div class="panel-head">
            <h2>Fila de aprovação</h2>
            <a class="btn btn-soft btn-sm" routerLink="/admin/lojas">Ver todas</a>
          </div>
          <div class="grid" style="gap: 12px">
            @for (l of fila; track l.nome) {
              <div class="row" style="gap: 10px">
                <div class="avatar" style="width: 38px; height: 38px; flex: 0 0 38px; font-size: .7rem">{{ l.nome.slice(0, 2).toUpperCase() }}</div>
                <div style="flex: 1; min-width: 0">
                  <b class="small">{{ l.nome }}</b>
                  <p class="muted" style="font-size: .7rem">{{ l.categoria }} · {{ l.cnpj }}</p>
                </div>
                <span class="badge warn">Pendente</span>
              </div>
            }
          </div>
        </div>

        <div class="panel" style="margin-top: 0">
          <div class="panel-head">
            <h2>Moderação recente</h2>
            <a class="btn btn-soft btn-sm" routerLink="/admin/avaliacoes">Abrir</a>
          </div>
          <div class="grid" style="gap: 12px">
            @for (a of avaliacoes; track a.texto) {
              <div>
                <div class="row between">
                  <b class="small">{{ a.cliente }} · {{ a.loja }}</b>
                  <span class="stars">{{ '★'.repeat(a.nota) }}</span>
                </div>
                <p class="muted" style="font-size: .72rem">{{ a.texto }}</p>
              </div>
            }
          </div>
        </div>
      </div>

      <div class="grid grid-3 mt-3">
        <a class="card" routerLink="/admin/denuncias" style="text-decoration: none">
          <span class="badge danger">{{ denuncias.length }} denúncias</span>
          <h3 class="mt-2">Verificar ofertas</h3>
          <p class="muted small mt-1">Analise denúncias de produtos e preços.</p>
        </a>
        <a class="card" routerLink="/admin/reclamacoes" style="text-decoration: none">
          <span class="badge warn">{{ reclamacoes.length }} reclamações</span>
          <h3 class="mt-2">Atender clientes</h3>
          <p class="muted small mt-1">Resolva problemas de pedidos e entregas.</p>
        </a>
        <a class="card" routerLink="/admin/avaliacoes" style="text-decoration: none">
          <span class="badge">{{ avaliacoes.length }} avaliações</span>
          <h3 class="mt-2">Moderar conteúdo</h3>
          <p class="muted small mt-1">Publique ou remova avaliações.</p>
        </a>
      </div>

      <div class="panel mt-3">
        <div class="panel-head"><h2>Últimas denúncias</h2><a class="btn btn-soft btn-sm" routerLink="/admin/denuncias">Ver todas</a></div>
        <table class="table">
          <thead><tr><th>ID</th><th>Oferta</th><th>Motivo</th><th>Status</th></tr></thead>
          <tbody>
            @for (d of denuncias; track d.id) {
              <tr>
                <td><b>{{ d.id }}</b></td>
                <td>{{ d.oferta }}</td>
                <td class="small">{{ d.motivo }}</td>
                <td><span class="badge" [class]="'badge ' + badgeFor(d.status)">{{ d.status }}</span></td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </app-dash-shell>
  `,
})
export class AdminDashboardComponent {
  lojas = LOJAS;
  avaliacoes = AVALIACOES_ADMIN.slice(0, 3);
  denuncias = DENUNCIAS;
  reclamacoes = RECLAMACOES;
  badgeFor = badgeFor;
  get pendentes(): number {
    return this.lojas.filter((l) => l.status === 'Pendente').length;
  }
  get fila() {
    return this.lojas.filter((l) => l.status === 'Pendente');
  }
}
