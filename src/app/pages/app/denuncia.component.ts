import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { Oferta, ofertaPorId } from '../../core/data';

@Component({
  selector: 'app-app-denuncia',
  imports: [RouterLink, AppFrameComponent, FormsModule],
  template: `
    <app-frame>
      <a routerLink="/app/explorar" class="small muted" style="text-decoration: none">← Voltar</a>

      <div class="phone-head mt-2">
        <div>
          <h2>Denunciar oferta</h2>
          <p>Ajude a manter a plataforma segura</p>
        </div>
      </div>

      @if (!enviado) {
        <div class="card soft mb-3">
          <div class="row" style="gap: 10px">
            <img [src]="oferta.imagem" [alt]="oferta.titulo" style="width: 48px; height: 48px; border-radius: 10px; object-fit: cover" />
            <div>
              <b class="small">{{ oferta.titulo }}</b>
              <p class="muted" style="font-size: .7rem">{{ oferta.loja }}</p>
            </div>
          </div>
        </div>

        <div class="field">
          <label>Motivo</label>
          <select [(ngModel)]="motivo">
            @for (m of motivos; track m) {
              <option [value]="m">{{ m }}</option>
            }
          </select>
        </div>

        <div class="field">
          <label>Descreva o problema</label>
          <textarea [(ngModel)]="descricao" rows="4" placeholder="Conte o que aconteceu..."></textarea>
          <p class="hint">Sua denúncia é anônima para o estabelecimento.</p>
        </div>

        <button class="btn btn-orange btn-block" (click)="enviar()">Enviar denúncia</button>
      } @else {
        <div class="card soft center mt-3">
          <div style="font-size: 2rem">🚩</div>
          <h3 class="mt-1">Denúncia registrada</h3>
          <p class="muted small mt-1">Nossa equipe vai analisar e tomar as providências.</p>
          <a class="btn btn-soft btn-sm mt-2" routerLink="/app/explorar">Voltar às ofertas</a>
        </div>
      }
    </app-frame>
  `,
})
export class AppDenunciaComponent {
  oferta: Oferta;
  motivos = ['Produto vencido', 'Preço divergente', 'Fotos enganosas', 'Higiene inadequada', 'Outro'];
  motivo = this.motivos[0];
  descricao = '';
  enviado = false;

  constructor(route: ActivatedRoute) {
    this.oferta = ofertaPorId(route.snapshot.paramMap.get('id'));
  }

  enviar() {
    this.enviado = true;
  }
}
