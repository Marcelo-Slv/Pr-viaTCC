import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  imports: [RouterLink],
  template: `
    <div class="auth-page">
      <aside class="auth-visual">
        <img src="img/PrincipalLogin.avif" alt="Administração" />
        <div class="overlay"></div>
        <div class="copy">
          <span class="badge" style="background: rgba(255,255,255,.16); color: #fff">Demonstração · Administração</span>
          <h2 class="mt-2">Cuidar da plataforma é cuidar das pessoas.</h2>
          <p>Aprove lojas, modere avaliações, verifique denúncias e atenda reclamações.</p>
        </div>
      </aside>

      <main class="auth-main">
        <div class="auth-card">
          <a class="brand" routerLink="/">Off<span>Food</span></a>
          <span class="eyebrow">Acesso restrito</span>
          <h1>Painel administrativo</h1>
          <p class="lead">Entre com suas credenciais de administrador.</p>

          <form (submit)="entrar($event)">
            <div class="field">
              <label for="email">E-mail</label>
              <input id="email" type="email" placeholder="admin@offfood.com" value="admin@offfood.com" required />
            </div>
            <div class="field">
              <label for="senha">Senha</label>
              <input id="senha" type="password" placeholder="••••••••" value="demo1234" required />
            </div>
            <button class="btn btn-primary btn-block" type="submit">Entrar no painel</button>
          </form>

          <div class="note mt-3">Demonstração: qualquer e-mail e senha entram. Nada é enviado.</div>
          <p class="center small mt-2">
            <a routerLink="/prototipo" style="color: var(--muted); text-decoration: none">← Voltar às telas</a>
          </p>
        </div>
      </main>
    </div>
  `,
})
export class AdminLoginComponent {
  constructor(private router: Router) {}

  entrar(e: Event) {
    e.preventDefault();
    this.router.navigate(['/admin/dashboard']);
  }
}
