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
          <a [routerLink]="l.rota" routerLinkActive="active">
            <span class="ico">
              @switch (l.ico) {
                @case ('dashboard') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
                }
                @case ('loja') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l1.5-5h15L21 9" /><path d="M4 9v11h16V9" /><path d="M9 20v-6h6v6" /></svg>
                }
                @case ('tag') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8L3 12Z" /><circle cx="7.5" cy="8.5" r="1.4" /></svg>
                }
                @case ('box') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8l9-4 9 4v9l-9 4-9-4V8Z" /><path d="M3 8l9 4 9-4M12 12v9" /></svg>
                }
                @case ('key') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4" /><path d="m11 12 8-8M16 7l3 3" /></svg>
                }
                @case ('truck') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h11v10H3z" /><path d="M14 9h4l3 3v4h-7z" /><circle cx="7" cy="18" r="2" /><circle cx="18" cy="18" r="2" /></svg>
                }
                @case ('star') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7L12 3Z" /></svg>
                }
                @case ('flag') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h13l-2 4 2 4H5" /></svg>
                }
                @case ('chat') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4V5Z" /></svg>
                }
                @case ('config') {
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></svg>
                }
              }
            </span>
            {{ l.nome }}
          </a>
        }

        <div class="sep"></div>
        <a class="back" routerLink="/prototipo">← Voltar às telas</a>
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
        { rota: '/admin/dashboard', nome: 'Dashboard', ico: 'dashboard' },
        { rota: '/admin/lojas', nome: 'Aprovar lojas', ico: 'loja' },
        { rota: '/admin/avaliacoes', nome: 'Avaliações', ico: 'star' },
        { rota: '/admin/denuncias', nome: 'Denúncias', ico: 'flag' },
        { rota: '/admin/reclamacoes', nome: 'Reclamações', ico: 'chat' },
      ];
    }
    return [
      { rota: '/loja/dashboard', nome: 'Dashboard', ico: 'dashboard' },
      { rota: '/loja/ofertas', nome: 'Minhas ofertas', ico: 'tag' },
      { rota: '/loja/estoque', nome: 'Estoque', ico: 'box' },
      { rota: '/loja/retiradas', nome: 'Retiradas', ico: 'key' },
      { rota: '/loja/entregas', nome: 'Entregas', ico: 'truck' },
      { rota: '/loja/perfil', nome: 'Perfil da loja', ico: 'config' },
    ];
  }
}
