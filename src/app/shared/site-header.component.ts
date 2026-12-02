import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  template: `
    <header class="site-header">
      <div class="shell">
        <a class="brand" routerLink="/">Off<span>Food</span></a>

        <nav class="site-nav" [class.open]="open">
          <a routerLink="/" fragment="ideia" (click)="open = false">A ideia</a>
          <a routerLink="/" fragment="app" (click)="open = false">O app</a>
          <a routerLink="/" fragment="video" (click)="open = false">Vídeo</a>
          <a routerLink="/" fragment="telas" (click)="open = false">Telas</a>
          <a routerLink="/" fragment="equipe" (click)="open = false">Equipe</a>
        </nav>

        <div class="header-actions">
          <a class="btn btn-orange btn-sm" routerLink="/prototipo">Abrir protótipo</a>
          <button class="nav-toggle" (click)="open = !open" aria-label="Abrir menu">☰</button>
        </div>
      </div>
    </header>
  `,
})
export class SiteHeaderComponent {
  open = false;
}
