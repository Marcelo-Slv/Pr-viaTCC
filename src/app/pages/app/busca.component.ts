import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { CATEGORIAS, OFERTAS, Oferta, brl, pct } from '../../core/data';

@Component({
  selector: 'app-app-busca',
  imports: [RouterLink, AppFrameComponent, FormsModule],
  template: `
    <app-frame>
      <div class="phone-head">
        <div>
          <h2>Buscar</h2>
          <p>Encontre ofertas perto de você</p>
        </div>
      </div>

      <div class="field">
        <input [(ngModel)]="termo" placeholder="Buscar por comida ou loja" />
      </div>

      <div class="row wrap mb-3" style="gap: 8px">
        @for (c of categorias; track c) {
          <button class="chip" [class.active]="categoria === c" (click)="categoria = c">{{ c }}</button>
        }
      </div>

      <div class="card soft mb-3">
        <div class="row between">
          <span class="small" style="font-weight: 700">Só até R$ 20</span>
          <button class="chip" [class.active]="barato" (click)="barato = !barato">
            {{ barato ? 'Ativado' : 'Desativado' }}
          </button>
        </div>
        <div class="row between mt-2">
          <span class="small muted">Distância máxima</span>
          <span class="badge">2 km</span>
        </div>
      </div>

      <p class="small muted mb-2">{{ resultados.length }} ofertas encontradas</p>

      <div class="offer-list">
        @for (o of resultados; track o.id) {
          <a class="offer-card" [routerLink]="['/app/oferta', o.id]">
            <div class="offer-thumb"><img [src]="o.imagem" [alt]="o.titulo" /></div>
            <div class="offer-info">
              <span class="badge orange" style="align-self: flex-start">-{{ pct(o.precoOriginal, o.preco) }}%</span>
              <h3>{{ o.titulo }}</h3>
              <span class="store">{{ o.loja }} · {{ o.distancia }} km</span>
              <div class="offer-price">
                <span class="old">{{ brl(o.precoOriginal) }}</span>
                <span class="new">{{ brl(o.preco) }}</span>
              </div>
            </div>
          </a>
        } @empty {
          <div class="card soft center">
            <div style="font-size: 1.6rem">🔎</div>
            <p class="muted small mt-1">Nada encontrado. Tente outra palavra ou categoria.</p>
          </div>
        }
      </div>
    </app-frame>
  `,
})
export class AppBuscaComponent {
  categorias = CATEGORIAS;
  termo = '';
  categoria = 'Todos';
  barato = false;
  ofertas = OFERTAS;
  brl = brl;
  pct = pct;

  get resultados(): Oferta[] {
    const t = this.termo.trim().toLowerCase();
    return this.ofertas.filter((o) => {
      const porTexto = !t || o.titulo.toLowerCase().includes(t) || o.loja.toLowerCase().includes(t);
      const porCategoria = this.categoria === 'Todos' || o.categoria === this.categoria;
      const porPreco = !this.barato || o.preco <= 20;
      return porTexto && porCategoria && porPreco;
    });
  }
}
