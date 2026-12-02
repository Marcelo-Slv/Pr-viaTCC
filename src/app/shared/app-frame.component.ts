import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-frame',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <div class="phone-page">
      <div class="phone-bar">
        <a routerLink="/prototipo">← Voltar ao protótipo</a>
        <span class="badge">Protótipo · Cliente</span>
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
              <span class="ico">{{ i.ico }}</span>{{ i.nome }}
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
    { rota: '/app/explorar', nome: 'Explorar', ico: '🍽️' },
    { rota: '/app/busca', nome: 'Busca', ico: '🔎' },
    { rota: '/app/pedidos', nome: 'Pedidos', ico: '🧾' },
    { rota: '/app/favoritos', nome: 'Favoritos', ico: '❤️' },
    { rota: '/app/perfil', nome: 'Perfil', ico: '👤' },
  ];
}
