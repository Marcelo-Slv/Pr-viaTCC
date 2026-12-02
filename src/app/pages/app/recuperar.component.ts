import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-app-recuperar',
  imports: [RouterLink],
  template: `
    <div class="auth-page">
      <aside class="auth-visual">
        <img src="img/LugaresEspeciais.avif" alt="Lugar especial" />
        <div class="overlay"></div>
        <div class="copy">
          <span class="badge" style="background: rgba(255,255,255,.16); color: #fff">Protótipo · Cliente</span>
          <h2 class="mt-2">Sem pressa. A gente ajuda você a voltar.</h2>
          <p>Informe seu e-mail cadastrado e enviaremos as instruções de redefinição.</p>
        </div>
      </aside>

      <main class="auth-main">
        <div class="auth-card">
          <a class="brand" routerLink="/">Off<span>Food</span></a>
          <span class="eyebrow">Recuperar acesso</span>
          <h1>Esqueceu a senha?</h1>
          <p class="lead">Digite o e-mail da sua conta. O link de redefinição chega em instantes.</p>

          @if (!enviado) {
            <form (submit)="enviar($event)">
              <div class="field">
                <label for="email">E-mail</label>
                <input id="email" type="email" placeholder="seuemail@exemplo.com" required />
              </div>
              <button class="btn btn-primary btn-block" type="submit">Enviar link de redefinição</button>
            </form>
          } @else {
            <div class="card soft center">
              <div style="font-size: 2rem">📬</div>
              <h3 class="mt-1">Link enviado!</h3>
              <p class="muted small mt-1">Confira sua caixa de entrada e o spam. O link vale por 30 minutos.</p>
              <button class="btn btn-soft btn-block mt-2" (click)="enviado = false">Enviar para outro e-mail</button>
            </div>
          }

          <p class="auth-foot"><a routerLink="/app/login">← Voltar para o login</a></p>
          <p class="center small mt-2">
            <a routerLink="/prototipo" style="color: var(--muted); text-decoration: none">Voltar ao protótipo</a>
          </p>
        </div>
      </main>
    </div>
  `,
})
export class AppRecuperarComponent {
  enviado = false;

  enviar(e: Event) {
    e.preventDefault();
    this.enviado = true;
  }
}
