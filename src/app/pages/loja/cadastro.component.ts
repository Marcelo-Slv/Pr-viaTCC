import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-loja-cadastro',
  imports: [RouterLink],
  template: `
    <div class="auth-page">
      <aside class="auth-visual">
        <img src="img/ConfortoOndeEstiver.avif" alt="Loja" />
        <div class="overlay"></div>
        <div class="copy">
          <span class="badge" style="background: rgba(255,255,255,.16); color: #fff">Protótipo · Estabelecimento</span>
          <h2 class="mt-2">Menos perda, mais clientes.</h2>
          <p>Cadastre sua loja e comece a vender os excedentes com desconto.</p>
        </div>
      </aside>

      <main class="auth-main">
        <div class="auth-card">
          <a class="brand" routerLink="/">Off<span>Food</span></a>
          <span class="eyebrow">Cadastro da loja</span>
          <h1>Vamos cadastrar seu negócio.</h1>
          <p class="lead">Após o envio, a administração analisa e aprova o cadastro.</p>

          <form (submit)="criar($event)">
            <div class="field">
              <label for="nome">Nome do estabelecimento</label>
              <input id="nome" type="text" placeholder="Padaria Vila Nova" required />
            </div>
            <div class="field-row">
              <div class="field">
                <label for="cnpj">CNPJ</label>
                <input id="cnpj" type="text" placeholder="00.000.000/0000-00" required />
              </div>
              <div class="field">
                <label for="cat">Categoria</label>
                <select id="cat">
                  <option>Padaria</option>
                  <option>Restaurante</option>
                  <option>Mercado</option>
                  <option>Café</option>
                  <option>Doces</option>
                </select>
              </div>
            </div>
            <div class="field">
              <label for="end">Endereço</label>
              <input id="end" type="text" placeholder="Rua, número e bairro" required />
            </div>
            <div class="field">
              <label for="email">E-mail</label>
              <input id="email" type="email" placeholder="contato@sualoja.com" required />
            </div>
            <div class="field">
              <label for="senha">Senha</label>
              <input id="senha" type="password" placeholder="••••••••" required />
            </div>
            <button class="btn btn-primary btn-block" type="submit">Enviar cadastro</button>
          </form>

          <p class="auth-foot">Já tem loja cadastrada? <a routerLink="/loja/login">Entrar</a></p>
          <p class="center small mt-2">
            <a routerLink="/prototipo" style="color: var(--muted); text-decoration: none">← Voltar ao protótipo</a>
          </p>
        </div>
      </main>
    </div>
  `,
})
export class LojaCadastroComponent {
  constructor(private router: Router) {}

  criar(e: Event) {
    e.preventDefault();
    this.router.navigate(['/loja/dashboard']);
  }
}
