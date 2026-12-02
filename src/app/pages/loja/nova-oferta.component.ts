import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { DashShellComponent } from '../../shared/dash-shell.component';

@Component({
  selector: 'app-loja-nova-oferta',
  imports: [RouterLink, DashShellComponent, FormsModule],
  template: `
    <app-dash-shell tipo="loja" titulo="Nova oferta" subtitulo="Publique um excedente com desconto">
      <a actions class="btn btn-ghost btn-sm" routerLink="/loja/ofertas">← Minhas ofertas</a>

      @if (!salvo) {
        <div class="panel">
          <div class="panel-head"><h2>Dados da oferta</h2></div>

          <div class="field">
            <label>Título</label>
            <input [(ngModel)]="form.titulo" placeholder="Cesta de pães e bolos do dia" />
          </div>
          <div class="field">
            <label>Descrição</label>
            <textarea [(ngModel)]="form.descricao" rows="3" placeholder="O que vai na sacola?"></textarea>
          </div>

          <div class="field-row">
            <div class="field">
              <label>Categoria</label>
              <select [(ngModel)]="form.categoria">
                <option>Padaria</option>
                <option>Restaurante</option>
                <option>Mercado</option>
                <option>Café</option>
                <option>Doces</option>
                <option>Saudável</option>
              </select>
            </div>
            <div class="field">
              <label>Quantidade disponível</label>
              <input type="number" [(ngModel)]="form.estoque" min="1" />
            </div>
          </div>

          <div class="field-row">
            <div class="field">
              <label>Preço original (R$)</label>
              <input type="number" [(ngModel)]="form.original" min="0" step="0.01" />
            </div>
            <div class="field">
              <label>Preço promocional (R$)</label>
              <input type="number" [(ngModel)]="form.preco" min="0" step="0.01" />
              @if (form.preco >= form.original) {
                <p class="hint" style="color: var(--danger)">O preço promocional deve ser menor que o original.</p>
              }
            </div>
          </div>

          <div class="field-row">
            <div class="field">
              <label>Início da retirada</label>
              <input type="time" [(ngModel)]="form.inicio" />
            </div>
            <div class="field">
              <label>Fim da retirada</label>
              <input type="time" [(ngModel)]="form.fim" />
            </div>
          </div>

          <div class="row between mt-2">
            <label class="check"><input type="checkbox" [(ngModel)]="form.entrega" /> Aceitar entrega por motoboy</label>
            <button class="btn btn-orange" (click)="publicar()">Publicar oferta</button>
          </div>
        </div>
      } @else {
        <div class="panel center">
          <div style="font-size: 2rem">✅</div>
          <h2 class="mt-2">Oferta publicada!</h2>
          <p class="muted small mt-1">Ela já aparece para os clientes próximos. Você pode pausar quando quiser.</p>
          <div class="row mt-3" style="justify-content: center">
            <button class="btn btn-soft" (click)="salvo = false">Publicar outra</button>
            <a class="btn btn-primary" routerLink="/loja/ofertas">Ver minhas ofertas</a>
          </div>
        </div>
      }
    </app-dash-shell>
  `,
})
export class LojaNovaOfertaComponent {
  salvo = false;
  form = {
    titulo: '',
    descricao: '',
    categoria: 'Padaria',
    estoque: 5,
    original: 25,
    preco: 12,
    inicio: '18:00',
    fim: '20:00',
    entrega: true,
  };

  publicar() {
    if (!this.form.titulo || this.form.preco >= this.form.original) return;
    this.salvo = true;
  }
}
