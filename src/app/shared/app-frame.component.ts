import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-frame',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="phone-page">
      <div class="phone-bar">
        <a routerLink="/prototipo">← Voltar às telas</a>
        <span class="badge">Demonstração · Cliente</span>
      </div>

      <div class="phone">
        <div class="phone-top">
          <a class="brand" routerLink="/app/explorar">Off<span>Food</span></a>
          <a routerLink="/app/perfil" class="badge">Ana</a>
        </div>

        <div class="phone-body" [class.flush]="flush">
          <ng-content />
        </div>

        <nav class="phone-foot">
          @for (i of itens; track i.rota) {
            <a [routerLink]="i.rota" routerLinkActive="active">
              <span class="ico">
                @switch (i.ico) {
                  @case ('explorar') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9" /><path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" /></svg>
                  }
                  @case ('busca') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
                  }
                  @case ('pedidos') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3Z" /><path d="M9 8h6M9 12h6" /></svg>
                  }
                  @case ('favoritos') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" /></svg>
                  }
                  @case ('perfil') {
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
                  }
                }
              </span>
              {{ i.nome }}
            </a>
          }
        </nav>
      </div>
    </div>
  `,
})
export class AppFrameComponent {
  @Input() flush = false;

  itens = [
    { rota: '/app/explorar', nome: 'Explorar', ico: 'explorar' },
    { rota: '/app/busca', nome: 'Busca', ico: 'busca' },
    { rota: '/app/pedidos', nome: 'Pedidos', ico: 'pedidos' },
    { rota: '/app/favoritos', nome: 'Favoritos', ico: 'favoritos' },
    { rota: '/app/perfil', nome: 'Perfil', ico: 'perfil' },
  ];
}
