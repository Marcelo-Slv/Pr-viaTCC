import { Component, HostListener, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-header',
  imports: [RouterLink],
  styleUrl: './site-header.css',
  template: `
    <header class="ed-header" [class.scrolled]="scrolled">
      <div class="ed-header-inner">
        <a class="ed-logo" routerLink="/" (click)="closeMenu()">Off<span>Food</span></a>

        <nav class="ed-nav" [class.open]="open">
          <a routerLink="/" fragment="problema" (click)="closeMenu()">O problema</a>
          <a routerLink="/" fragment="solucao" (click)="closeMenu()">Solução</a>
          <a routerLink="/" fragment="assinatura" (click)="closeMenu()">Assinatura</a>
          <a routerLink="/" fragment="rede" (click)="closeMenu()">Atacado</a>
          <a routerLink="/" fragment="entregas" (click)="closeMenu()">Entregas</a>
          <a routerLink="/" fragment="impacto" (click)="closeMenu()">Impacto</a>
          <a routerLink="/prototipo" class="ed-nav-proto" (click)="closeMenu()">Acessar o app</a>
        </nav>

        <div class="ed-actions">
          <a class="ed-btn ed-btn-solid" routerLink="/prototipo">Acessar o app</a>
          <button
            class="ed-burger"
            [class.open]="open"
            (click)="toggleMenu()"
            [attr.aria-expanded]="open"
            [attr.aria-label]="open ? 'Fechar menu' : 'Abrir menu'"
          >
            <span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `,
})
export class SiteHeaderComponent implements OnDestroy {
  open = false;
  scrolled = false;

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled = window.scrollY > 24;
  }

  @HostListener('window:keydown.escape')
  onEscape() {
    if (this.open) this.closeMenu();
  }

  toggleMenu() {
    this.setMenu(!this.open);
  }

  closeMenu() {
    this.setMenu(false);
  }

  ngOnDestroy() {
    this.setMenu(false);
  }

  private setMenu(open: boolean) {
    this.open = open;
    document.documentElement.classList.toggle('menu-open', open);
    window.dispatchEvent(new CustomEvent('offfood-menu', { detail: open }));
  }
}
