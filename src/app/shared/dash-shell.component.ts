import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-dash-shell',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="dash">
      <aside class="dash-side">
        <a class="brand" routerLink="/">Off<span style="color: var(--orange)">Food</span></a>
        <div class="who">{{ who }}</div>

        @for (l of links; track l.rota) {
          <a [routerLink]="l.rota" routerLinkActive="active">{{ l.ico }} {{ l.nome }}</a>
        }

        <div class="sep"></div>
        <a class="back" routerLink="/prototipo">← Voltar ao protótipo</a>
      </aside>

      <main class="dash-main">
        <div class="dash-head">
          <div>
            <h1>{{ titulo }}</h1>
            <p>{{ subtitulo }}</p>
          </div>
          <div class="row wrap"><ng-content select="[actions]" /></div>
        </div>

        <ng-content />
      </main>
    </div>
  `,
})
export class DashShellComponent {
  @Input() titulo = '';
  @Input() subtitulo = '';
  @Input() tipo: 'loja' | 'admin' = 'loja';

  get who(): string {
    return this.tipo === 'loja' ? 'Padaria Vila Nova' : 'Administração';
  }

  get links() {
    if (this.tipo === 'admin') {
      return [
        { rota: '/admin/dashboard', nome: 'Dashboard', ico: '📊' },
        { rota: '/admin/lojas', nome: 'Aprovar lojas', ico: '🏪' },
        { rota: '/admin/avaliacoes', nome: 'Avaliações', ico: '⭐' },
        { rota: '/admin/denuncias', nome: 'Denúncias', ico: '🚩' },
        { rota: '/admin/reclamacoes', nome: 'Reclamações', ico: '💬' },
      ];
    }
    return [
      { rota: '/loja/dashboard', nome: 'Dashboard', ico: '📊' },
      { rota: '/loja/ofertas', nome: 'Minhas ofertas', ico: '🏷️' },
      { rota: '/loja/estoque', nome: 'Estoque', ico: '📦' },
      { rota: '/loja/retiradas', nome: 'Retiradas', ico: '🔑' },
      { rota: '/loja/entregas', nome: 'Entregas', ico: '🛵' },
      { rota: '/loja/perfil', nome: 'Perfil da loja', ico: '⚙️' },
    ];
  }
}
