import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { PEDIDOS } from '../../core/data';

@Component({
  selector: 'app-app-avaliacoes',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <div class="phone-head">
        <div>
          <h2>Avaliações</h2>
          <p>Conte como foi sua experiência</p>
        </div>
      </div>

      @if (!enviado) {
        <div class="grid" style="gap: 12px">
          @for (p of pedidos; track p.id) {
            <div class="card">
              <div class="row" style="gap: 12px">
                <img [src]="p.imagem" [alt]="p.titulo" style="width: 48px; height: 48px; border-radius: 10px; object-fit: cover" />
                <div style="flex: 1">
                  <b class="small">{{ p.loja }}</b>
                  <p class="muted" style="font-size: .7rem">{{ p.titulo }}</p>
                </div>
              </div>

              <div class="row between mt-2">
                <span class="small muted">Higiene</span>
                <span class="stars">
                  @for (n of estrelas; track n) {
                    <span (click)="notas[p.id] = n" style="cursor: pointer; opacity: n <= (notas[p.id] || 0) ? 1 : .3">★</span>
                  }
                </span>
              </div>
              <div class="row between mt-1">
                <span class="small muted">Atendimento</span>
                <span class="stars">
                  @for (n of estrelas; track n) {
                    <span style="opacity: n <= 4 ? 1 : .3">★</span>
                  }
                </span>
              </div>

              <textarea class="mt-2" rows="2" placeholder="Deixe um comentário (opcional)" style="width: 100%; padding: 10px; border: 1px solid var(--line); border-radius: 10px; font-size: .8rem; background: #fafbfa"></textarea>
            </div>
          }
        </div>

        <button class="btn btn-orange btn-block mt-3" (click)="enviar()">Enviar avaliações</button>
        <p class="small muted center mt-2">Só é possível avaliar pedidos concluídos.</p>
      } @else {
        <div class="card soft center mt-3">
          <div style="font-size: 2rem">⭐</div>
          <h3 class="mt-1">Obrigado!</h3>
          <p class="muted small mt-1">Sua avaliação ajuda outros clientes e melhora a plataforma.</p>
          <a class="btn btn-soft btn-sm mt-2" routerLink="/app/pedidos">Ver meus pedidos</a>
        </div>
      }
    </app-frame>
  `,
})
export class AppAvaliacoesComponent {
  pedidos = PEDIDOS.slice(0, 3);
  estrelas = [1, 2, 3, 4, 5];
  notas: Record<string, number> = {};
  enviado = false;

  enviar() {
    this.enviado = true;
  }
}
