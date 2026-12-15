import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-app-login',
  imports: [RouterLink],
  template: `
    <div class="auth-page">
      <aside class="auth-visual">
        <img src="img/PrincipalLogin.avif" alt="Comida saudável" />
        <div class="overlay"></div>
        <div class="copy">
          <span class="badge" style="background: rgba(255,255,255,.16); color: #fff">Demonstração · Cliente</span>
          <h2 class="mt-2">Comida boa transforma qualquer momento.</h2>
          <p>Descubra ofertas perto de você, pague menos e ajude a reduzir o desperdício.</p>
        </div>
      </aside>

      <main class="auth-main">
        <div class="auth-card">
          <a class="brand" routerLink="/">Off<span>Food</span></a>
          <span class="eyebrow">Bem-vindo de volta</span>
          <h1>Que bom ter você por aqui.</h1>
          <p class="lead">Entre para ver as ofertas próximas e acompanhar suas reservas.</p>

          <form (submit)="entrar($event)">
            <div class="field">
              <label for="email">E-mail</label>
              <input id="email" type="email" placeholder="seuemail@exemplo.com" value="ana@exemplo.com" required />
            </div>
            <div class="field">
              <label for="senha">Senha</label>
              <input id="senha" type="password" placeholder="••••••••" value="demo1234" required />
            </div>

            <div class="row between mb-3">
              <label class="check"><input type="checkbox" /> Lembrar de mim</label>
              <a routerLink="/app/recuperar" class="small" style="color: var(--orange); font-weight: 700; text-decoration: none">Esqueci minha senha</a>
            </div>

            <button class="btn btn-primary btn-block" type="submit">Entrar</button>
          </form>

          <p class="auth-foot">Ainda não tem conta? <a routerLink="/app/cadastro">Criar conta</a></p>

          <div class="note mt-3">Demonstração: qualquer e-mail e senha entram. Nada é enviado a um servidor.</div>
          <p class="center small mt-2">
            <a routerLink="/prototipo" style="color: var(--muted); text-decoration: none">← Voltar às telas</a>
          </p>
        </div>
      </main>
    </div>
  `,
})
export class AppLoginComponent {
  constructor(private router: Router) {}

  entrar(e: Event) {
    e.preventDefault();
    this.router.navigate(['/app/explorar']);
  }
}
