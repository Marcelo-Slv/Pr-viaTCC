import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-loja-login',
  imports: [RouterLink],
  template: `
    <div class="auth-page">
      <aside class="auth-visual">
        <img src="img/LugaresEspeciais.avif" alt="Estabelecimento" />
        <div class="overlay"></div>
        <div class="copy">
          <span class="badge" style="background: rgba(255,255,255,.16); color: #fff">Demonstração · Estabelecimento</span>
          <h2 class="mt-2">Sua sobra vira oportunidade.</h2>
          <p>Publique excedentes, reduza perdas e atraia novos clientes para a sua loja.</p>
        </div>
      </aside>

      <main class="auth-main">
        <div class="auth-card">
          <a class="brand" routerLink="/">Off<span>Food</span></a>
          <span class="eyebrow">Painel da loja</span>
          <h1>Bem-vindo de volta.</h1>
          <p class="lead">Entre com o CNPJ da sua loja para gerenciar ofertas e retiradas.</p>

          <form (submit)="entrar($event)">
            <div class="field">
              <label for="cnpj">CNPJ</label>
              <input id="cnpj" type="text" placeholder="00.000.000/0000-00" required />
            </div>
            <div class="field">
              <label for="senha">Senha</label>
              <input id="senha" type="password" placeholder="••••••••" required />
            </div>
            <div class="row between mb-3">
              <label class="check"><input type="checkbox" /> Lembrar de mim</label>
              <a routerLink="/app/recuperar" class="small" style="color: var(--orange); font-weight: 700; text-decoration: none">Esqueci a senha</a>
            </div>
            <button class="btn btn-primary btn-block" type="submit">Entrar no painel</button>
          </form>

          <p class="auth-foot">Ainda não cadastrou a loja? <a routerLink="/loja/cadastro">Cadastrar estabelecimento</a></p>
          <div class="note mt-3">Demonstração: qualquer CNPJ e senha entram. Nada é enviado.</div>
          <p class="center small mt-2">
            <a routerLink="/prototipo" style="color: var(--muted); text-decoration: none">← Voltar às telas</a>
          </p>
        </div>
      </main>
    </div>
  `,
})
export class LojaLoginComponent {
  constructor(private router: Router) {}

  entrar(e: Event) {
    e.preventDefault();
    this.router.navigate(['/loja/dashboard']);
  }
}
