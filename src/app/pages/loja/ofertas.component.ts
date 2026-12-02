import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DashShellComponent } from '../../shared/dash-shell.component';
import { OFERTAS, brl, pct } from '../../core/data';

interface OfertaLoja {
  id: string;
  titulo: string;
  categoria: string;
  preco: number;
  original: number;
  estoque: number;
  janela: string;
  status: 'Ativa' | 'Pausada' | 'Encerrada';
}

@Component({
  selector: 'app-loja-ofertas',
  imports: [RouterLink, DashShellComponent],
  template: `
    <app-dash-shell tipo="loja" titulo="Minhas ofertas" subtitulo="Publique, pause e encerre ofertas">
      <a actions class="btn btn-orange btn-sm" routerLink="/loja/ofertas/nova">+ Nova oferta</a>

      <div class="panel">
        <table class="table">
          <thead>
            <tr><th>Oferta</th><th>Preço</th><th>Estoque</th><th>Retirada</th><th>Status</th><th></th></tr>
          </thead>
          <tbody>
            @for (o of ofertas; track o.id) {
              <tr>
                <td><b>{{ o.titulo }}</b><br /><span class="muted small">{{ o.categoria }} · -{{ pct(o.original, o.preco) }}%</span></td>
                <td>{{ brl(o.preco) }}</td>
                <td>{{ o.estoque }}</td>
                <td class="small">{{ o.janela }}</td>
                <td>
                  <span class="badge" [class.ok]="o.status === 'Ativa'" [class.warn]="o.status === 'Pausada'" [class.danger]="o.status === 'Encerrada'">{{ o.status }}</span>
                </td>
                <td>
                  @if (o.status === 'Ativa') {
                    <button class="chip" (click)="pausar(o)">Pausar</button>
                  } @else if (o.status === 'Pausada') {
                    <button class="chip" (click)="reativar(o)">Reativar</button>
                  } @else {
                    <span class="muted small">—</span>
                  }
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>

      <div class="note mt-3">
        Ofertas encerradas por esgotamento ou fim da janela não podem ser reativadas. Publique uma nova
        oferta para continuar vendendo.
      </div>
    </app-dash-shell>
  `,
})
export class LojaOfertasComponent {
  brl = brl;
  pct = pct;
  ofertas: OfertaLoja[] = OFERTAS.slice(0, 5).map((o, i) => ({
    id: o.id,
    titulo: o.titulo,
    categoria: o.categoria,
    preco: o.preco,
    original: o.precoOriginal,
    estoque: o.estoque,
    janela: o.retirada,
    status: i === 3 ? 'Pausada' : 'Ativa',
  }));

  pausar(o: OfertaLoja) {
    o.status = 'Pausada';
  }

  reativar(o: OfertaLoja) {
    o.status = 'Ativa';
  }
}
