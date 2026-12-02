import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-app-cadastro',
  imports: [RouterLink],
  template: `
    <div class="auth-page">
      <aside class="auth-visual">
        <img src="img/SaboresParaDescobrir.avif" alt="Comida" />
        <div class="overlay"></div>
        <div class="copy">
          <span class="badge" style="background: rgba(255,255,255,.16); color: #fff">Protótipo · Cliente</span>
          <h2 class="mt-2">Seu próximo sabor começa aqui.</h2>
          <p>Crie sua conta para reservar ofertas com desconto perto de você.</p>
        </div>
      </aside>

      <main class="auth-main">
        <div class="auth-card">
          <a class="brand" routerLink="/">Off<span>Food</span></a>
          <span class="eyebrow">Criar conta</span>
          <h1>Vamos começar?</h1>
          <p class="lead">Leva menos de um minuto. Depois é só escolher e reservar.</p>

          <form (submit)="criar($event)">
            <div class="field">
              <label for="nome">Nome completo</label>
              <input id="nome" type="text" placeholder="Seu nome" required />
            </div>
            <div class="field">
              <label for="email">E-mail</label>
              <input id="email" type="email" placeholder="seuemail@exemplo.com" required />
            </div>
            <div class="field-row">
              <div class="field">
                <label for="senha">Senha</label>
                <input id="senha" type="password" placeholder="••••••••" required />
              </div>
              <div class="field">
                <label for="confirma">Confirmar senha</label>
                <input id="confirma" type="password" placeholder="••••••••" required />
              </div>
            </div>
            <label class="check mb-3"><input type="checkbox" required /> Aceito os termos e a política de privacidade</label>

            <button class="btn btn-primary btn-block" type="submit">Criar minha conta</button>
          </form>

          <p class="auth-foot">Já tem conta? <a routerLink="/app/login">Entrar</a></p>
          <p class="center small mt-2">
            <a routerLink="/prototipo" style="color: var(--muted); text-decoration: none">← Voltar ao protótipo</a>
          </p>
        </div>
      </main>
    </div>
  `,
})
export class AppCadastroComponent {
  constructor(private router: Router) {}

  criar(e: Event) {
    e.preventDefault();
    this.router.navigate(['/app/explorar']);
  }
}
