import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';
import { Oferta, brl, ofertaPorId } from '../../core/data';

@Component({
  selector: 'app-app-pagamento',
  imports: [AppFrameComponent],
  template: `
    <app-frame>
      <div class="phone-head">
        <div>
          <h2>Pagamento</h2>
          <p>Escolha como pagar sua reserva</p>
        </div>
        <span class="badge ok">🔒 Seguro</span>
      </div>

      <div class="card soft">
        <div class="row between">
          <span class="small muted">{{ oferta.titulo }}</span>
          <b class="small">{{ brl(oferta.preco) }}</b>
        </div>
        <div class="row between mt-1">
          <span class="small muted">Taxa de entrega</span>
          <b class="small">{{ brl(0) }}</b>
        </div>
        <div class="row between mt-2" style="border-top: 1px solid var(--line); padding-top: 10px">
          <span class="small" style="font-weight: 800">Total</span>
          <b style="font-size: 1.1rem; color: var(--orange)">{{ brl(oferta.preco) }}</b>
        </div>
      </div>

      <span class="small mt-3" style="font-weight: 700; display: block">Forma de pagamento</span>

      <div class="grid mt-2" style="gap: 10px">
        @for (m of metodos; track m.id) {
          <button class="card" style="display: flex; align-items: center; gap: 12px; text-align: left" [style.borderColor]="metodo === m.id ? 'var(--green-3)' : 'var(--line)'" (click)="metodo = m.id">
            <span style="font-size: 1.3rem">{{ m.ico }}</span>
            <div style="flex: 1">
              <b class="small">{{ m.nome }}</b>
              <p class="muted" style="font-size: .7rem">{{ m.desc }}</p>
            </div>
            <span class="badge" [class.ok]="metodo === m.id">{{ metodo === m.id ? 'Selecionado' : 'Escolher' }}</span>
          </button>
        }
      </div>

      @if (metodo === 'pix') {
        <div class="code-box mt-3">
          <div style="font-size: 1.8rem">▦</div>
          <p class="small muted mt-1">QR Code Pix simulado</p>
        </div>
      }

      <button class="btn btn-orange btn-block mt-3" (click)="pagar()">Confirmar pagamento</button>
      <p class="small muted center mt-2">Simulação: nenhum valor é cobrado.</p>
    </app-frame>
  `,
})
export class AppPagamentoComponent {
  oferta: Oferta;
  brl = brl;
  metodo = 'pix';
  metodos = [
    { id: 'pix', nome: 'Pix', desc: 'Aprovação imediata', ico: '⚡' },
    { id: 'credito', nome: 'Cartão de crédito', desc: 'Em até 3x sem juros', ico: '💳' },
    { id: 'debito', nome: 'Cartão de débito', desc: 'Débito na hora', ico: '🏦' },
  ];

  constructor(
    route: ActivatedRoute,
    private router: Router,
  ) {
    this.oferta = ofertaPorId(route.snapshot.paramMap.get('id'));
  }

  pagar() {
    this.router.navigate(['/app/codigo', 'PED-1042']);
  }
}
