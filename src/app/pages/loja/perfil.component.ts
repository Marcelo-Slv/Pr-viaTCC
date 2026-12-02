import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DashShellComponent } from '../../shared/dash-shell.component';

@Component({
  selector: 'app-loja-perfil',
  imports: [RouterLink, DashShellComponent, FormsModule],
  template: `
    <app-dash-shell tipo="loja" titulo="Perfil da loja" subtitulo="Dados cadastrais e status do estabelecimento">
      <a actions class="btn btn-ghost btn-sm" routerLink="/loja/dashboard">← Dashboard</a>

      <div class="grid grid-2" style="align-items: start">
        <div class="panel" style="margin-top: 0">
          <div class="panel-head"><h2>Dados do estabelecimento</h2></div>
          <div class="field">
            <label>Nome fantasia</label>
            <input [(ngModel)]="loja.nome" />
          </div>
          <div class="field-row">
            <div class="field">
              <label>CNPJ</label>
              <input [(ngModel)]="loja.cnpj" />
            </div>
            <div class="field">
              <label>Categoria</label>
              <select [(ngModel)]="loja.categoria">
                <option>Padaria</option>
                <option>Restaurante</option>
                <option>Mercado</option>
                <option>Café</option>
                <option>Doces</option>
              </select>
            </div>
          </div>
          <div class="field">
            <label>Endereço</label>
            <input [(ngModel)]="loja.endereco" />
          </div>
          <div class="field-row">
            <div class="field">
              <label>E-mail</label>
              <input [(ngModel)]="loja.email" />
            </div>
            <div class="field">
              <label>Telefone</label>
              <input [(ngModel)]="loja.telefone" />
            </div>
          </div>
          <button class="btn btn-primary" (click)="salvar()">Salvar alterações</button>
          @if (salvo) {
            <span class="badge ok" style="margin-left: 10px">Salvo!</span>
          }
        </div>

        <div class="grid" style="gap: 16px">
          <div class="panel" style="margin-top: 0">
            <div class="panel-head"><h2>Status do cadastro</h2></div>
            <span class="badge ok">✓ Aprovado</span>
            <p class="muted small mt-2">Seu estabelecimento está apto a publicar ofertas e receber reservas.</p>
          </div>

          <div class="panel" style="margin-top: 0">
            <div class="panel-head"><h2>Reputação</h2></div>
            <div class="row between">
              <span class="small muted">Avaliação média</span>
              <b style="color: var(--green)">4,8 ★</b>
            </div>
            <div class="row between mt-1">
              <span class="small muted">Avaliações</span>
              <b class="small">32</b>
            </div>
            <div class="row between mt-1">
              <span class="small muted">Reservas concluídas</span>
              <b class="small">148</b>
            </div>
          </div>

          <div class="panel" style="margin-top: 0">
            <div class="panel-head"><h2>Preferências</h2></div>
            <label class="check mb-2"><input type="checkbox" checked /> Aceitar entrega por motoboy</label>
            <label class="check mb-2"><input type="checkbox" checked /> Notificar novas reservas</label>
            <label class="check"><input type="checkbox" /> Pausar ofertas automaticamente ao esgotar</label>
          </div>
        </div>
      </div>
    </app-dash-shell>
  `,
})
export class LojaPerfilComponent {
  salvo = false;
  loja = {
    nome: 'Padaria Vila Nova',
    cnpj: '12.345.678/0001-90',
    categoria: 'Padaria',
    endereco: 'Rua das Flores, 120 · Centro',
    email: 'contato@vilanova.com',
    telefone: '(11) 98765-4321',
  };

  salvar() {
    this.salvo = true;
    setTimeout(() => (this.salvo = false), 2500);
  }
}
