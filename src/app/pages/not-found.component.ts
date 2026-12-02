import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <div class="phone-page" style="justify-content: center; min-height: 100vh">
      <div class="card lg center" style="max-width: 460px">
        <span class="eyebrow">Erro 404</span>
        <h1 style="font-size: 3rem">Ops!</h1>
        <p class="lead mt-1">Essa tela não existe no protótipo. Que tal voltar para a apresentação?</p>
        <div class="row mt-3" style="justify-content: center">
          <a class="btn btn-primary" routerLink="/">Voltar ao site</a>
          <a class="btn btn-ghost" routerLink="/prototipo">Ver as telas</a>
        </div>
      </div>
    </div>
  `,
})
export class NotFoundComponent {}
