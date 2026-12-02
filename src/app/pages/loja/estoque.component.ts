import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { OFERTAS, brl } from '../../core/data';

interface EstoqueItem {
  id: string;
  titulo: string;
  preco: number;
  estoque: number;
  reservado: number;
  pausada: boolean;
}

@Component({
  selector: 'app-loja-estoque',
  imports: [RouterLink, DashShellComponent],
  template: `
    <app-dash-shell tipo="loja" titulo="Estoque" subtitulo="Ajuste quantidades e evite reservas sem produto">
      <a actions class="btn btn-orange btn-sm" routerLink="/loja/ofertas/nova">+ Nova oferta</a>

      <div class="panel">
        <table class="table">
          <thead>
            <tr><th>Oferta</th><th>Preço</th><th>Disponível</th><th>Reservado</th><th>Ajustar</th><th>Status</th></tr>
          </thead>
          <tbody>
            @for (o of itens; track o.id) {
              <tr>
                <td><b>{{ o.titulo }}</b></td>
                <td>{{ brl(o.preco) }}</td>
                <td><b>{{ o.estoque }}</b></td>
                <td>{{ o.reservado }}</td>
                <td>
                  <div class="qty">
                    <button (click)="menos(o)" [disabled]="o.estoque === 0">−</button>
                    <span>{{ o.estoque }}</span>
                    <button (click)="mais(o)">+</button>
                  </div>
                </td>
                <td>
                  <button class="chip" (click)="o.pausada = !o.pausada">
                    {{ o.pausada ? 'Pausada' : 'Ativa' }}
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="grid grid-3 mt-3">
        <div class="kpi"><div class="label">Unidades disponíveis</div><b>{{ total }}</b></div>
        <div class="kpi"><div class="label">Reservadas</div><b>7</b></div>
        <div class="kpi"><div class="label">Ofertas ativas</div><b>{{ ativas }}</b></div>
      </div>

      <div class="note mt-3">
        Quando o estoque chega a zero, a oferta é encerrada automaticamente e deixa de aparecer na busca.
      </div>
    </app-dash-shell>
  `,
})
export class LojaEstoqueComponent {
  brl = brl;
  itens: EstoqueItem[] = OFERTAS.slice(0, 4).map((o) => ({
    id: o.id,
    titulo: o.titulo,
    preco: o.preco,
    estoque: o.estoque,
    reservado: Math.min(2, o.estoque),
    pausada: false,
  }));

  get total(): number {
    return this.itens.reduce((n, o) => n + o.estoque, 0);
  }

  get ativas(): number {
    return this.itens.filter((o) => !o.pausada).length;
  }

  mais(o: EstoqueItem) {
    o.estoque++;
  }

  menos(o: EstoqueItem) {
    if (o.estoque > 0) o.estoque--;
  }
}
