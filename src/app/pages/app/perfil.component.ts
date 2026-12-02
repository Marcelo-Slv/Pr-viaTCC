import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AppFrameComponent } from '../../shared/app-frame.component';

@Component({
  selector: 'app-app-perfil',
  imports: [RouterLink, AppFrameComponent],
  template: `
    <app-frame>
      <div class="center" style="padding: 8px 0 4px">
        <div class="avatar" style="width: 76px; height: 76px; margin: 0 auto; font-size: 1.4rem">AS</div>
        <h2 class="mt-2">Ana Souza</h2>
        <p class="muted small">ana.souza@exemplo.com</p>
        <span class="badge ok mt-1">Cliente desde 2026</span>
      </div>

      <div class="grid grid-3 mt-3" style="gap: 10px">
        <div class="card center" style="padding: 14px 8px">
          <b style="display: block; font-size: 1.2rem; color: var(--green)">12</b>
          <span class="muted" style="font-size: .66rem">pedidos</span>
        </div>
        <div class="card center" style="padding: 14px 8px">
          <b style="display: block; font-size: 1.2rem; color: var(--green)">8 kg</b>
          <span class="muted" style="font-size: .66rem">comida salva</span>
        </div>
        <div class="card center" style="padding: 14px 8px">
          <b style="display: block; font-size: 1.2rem; color: var(--green)">R$ 240</b>
          <span class="muted" style="font-size: .66rem">economizados</span>
        </div>
      </div>

      <div class="grid mt-3" style="gap: 8px">
        <a class="card" routerLink="/app/pedidos" style="display: flex; align-items: center; gap: 12px; text-decoration: none; padding: 14px 16px">
          <span>🧾</span><b class="small" style="flex: 1">Meus pedidos</b><span class="muted">›</span>
        </a>
        <a class="card" routerLink="/app/favoritos" style="display: flex; align-items: center; gap: 12px; text-decoration: none; padding: 14px 16px">
          <span>❤️</span><b class="small" style="flex: 1">Favoritos</b><span class="muted">›</span>
        </a>
        <a class="card" routerLink="/app/avaliacoes" style="display: flex; align-items: center; gap: 12px; text-decoration: none; padding: 14px 16px">
          <span>⭐</span><b class="small" style="flex: 1">Avaliações</b><span class="muted">›</span>
        </a>
        <a class="card" routerLink="/app/enderecos" style="display: flex; align-items: center; gap: 12px; text-decoration: none; padding: 14px 16px">
          <span>📍</span><b class="small" style="flex: 1">Endereços de entrega</b><span class="muted">›</span>
        </a>
      </div>

      <div class="card soft mt-3">
        <div class="row between">
          <div>
            <b class="small">Notificações</b>
            <p class="muted" style="font-size: .7rem">Avisos de status e ofertas próximas</p>
          </div>
          <span class="badge ok">Ativas</span>
        </div>
      </div>

      <a class="btn btn-ghost btn-block mt-3" routerLink="/app/login">Sair da conta</a>
      <p class="small muted center mt-2">OffFood · protótipo visual</p>
    </app-frame>
  `,
})
export class AppPerfilComponent {}
