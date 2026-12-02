import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppFrameComponent } from '../../shared/app-frame.component';

@Component({
  selector: 'app-app-enderecos',
  imports: [AppFrameComponent, FormsModule],
  template: `
    <app-frame>
      <div class="phone-head">
        <div>
          <h2>Endereços</h2>
          <p>Onde você quer receber</p>
        </div>
        <button class="btn btn-soft btn-sm" (click)="novo = !novo">{{ novo ? 'Cancelar' : '+ Novo' }}</button>
      </div>

      @if (novo) {
        <div class="card soft mb-3">
          <div class="field">
            <label>Nome do endereço</label>
            <input [(ngModel)]="form.nome" placeholder="Casa, trabalho..." />
          </div>
          <div class="field">
            <label>Rua e número</label>
            <input [(ngModel)]="form.rua" placeholder="Rua das Flores, 120" />
          </div>
          <div class="field-row">
            <div class="field">
              <label>Bairro</label>
              <input [(ngModel)]="form.bairro" placeholder="Centro" />
            </div>
            <div class="field">
              <label>CEP</label>
              <input [(ngModel)]="form.cep" placeholder="00000-000" />
            </div>
          </div>
          <button class="btn btn-primary btn-block" (click)="salvar()">Salvar endereço</button>
        </div>
      }

      <div class="grid" style="gap: 10px">
        @for (e of enderecos; track e.rua) {
          <div class="card">
            <div class="row between">
              <b class="small">{{ e.nome }}</b>
              @if (e.padrao) {
                <span class="badge ok">Padrão</span>
              }
            </div>
            <p class="muted small mt-1">{{ e.rua }} · {{ e.bairro }}</p>
            <p class="muted" style="font-size: .7rem">CEP {{ e.cep }}</p>
            <div class="row mt-2" style="gap: 8px">
              <button class="chip" (click)="definir(e)">Usar como padrão</button>
              <button class="chip" (click)="remover(e)">Remover</button>
            </div>
          </div>
        } @empty {
          <div class="card soft center">
            <div style="font-size: 1.6rem">📍</div>
            <p class="muted small mt-1">Nenhum endereço cadastrado.</p>
          </div>
        }
      </div>

      <p class="small muted mt-3">A entrega é feita por motoboy parceiro. Confirme a cobertura no checkout.</p>
    </app-frame>
  `,
})
export class AppEnderecosComponent {
  novo = false;
  form = { nome: '', rua: '', bairro: '', cep: '' };
  enderecos = [
    { nome: 'Casa', rua: 'Rua das Flores, 120', bairro: 'Centro', cep: '01000-000', padrao: true },
    { nome: 'Trabalho', rua: 'Av. Paulista, 900', bairro: 'Bela Vista', cep: '01310-100', padrao: false },
  ];

  salvar() {
    if (!this.form.nome || !this.form.rua) return;
    this.enderecos.push({ ...this.form, padrao: false });
    this.form = { nome: '', rua: '', bairro: '', cep: '' };
    this.novo = false;
  }

  definir(e: { padrao: boolean }) {
    this.enderecos.forEach((x) => (x.padrao = false));
    e.padrao = true;
  }

  remover(e: { rua: string }) {
    this.enderecos = this.enderecos.filter((x) => x.rua !== e.rua);
  }
}
