import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'prototipo',
    loadComponent: () =>
      import('./pages/prototipo/prototipo.component').then((m) => m.PrototipoComponent),
  },

  // ---------- Cliente ----------
  {
    path: 'app/login',
    loadComponent: () => import('./pages/app/login.component').then((m) => m.AppLoginComponent),
  },
  {
    path: 'app/cadastro',
    loadComponent: () => import('./pages/app/cadastro.component').then((m) => m.AppCadastroComponent),
  },
  {
    path: 'app/recuperar',
    loadComponent: () =>
      import('./pages/app/recuperar.component').then((m) => m.AppRecuperarComponent),
  },
  {
    path: 'app/explorar',
    loadComponent: () =>
      import('./pages/app/explorar.component').then((m) => m.AppExplorarComponent),
  },
  {
    path: 'app/busca',
    loadComponent: () => import('./pages/app/busca.component').then((m) => m.AppBuscaComponent),
  },
  {
    path: 'app/oferta/:id',
    loadComponent: () => import('./pages/app/oferta.component').then((m) => m.AppOfertaComponent),
  },
  {
    path: 'app/reserva/:id',
    loadComponent: () => import('./pages/app/reserva.component').then((m) => m.AppReservaComponent),
  },
  {
    path: 'app/pagamento/:id',
    loadComponent: () =>
      import('./pages/app/pagamento.component').then((m) => m.AppPagamentoComponent),
  },
  {
    path: 'app/codigo/:id',
    loadComponent: () => import('./pages/app/codigo.component').then((m) => m.AppCodigoComponent),
  },
  {
    path: 'app/pedidos',
    loadComponent: () => import('./pages/app/pedidos.component').then((m) => m.AppPedidosComponent),
  },
  {
    path: 'app/pedidos/:id',
    loadComponent: () => import('./pages/app/pedido.component').then((m) => m.AppPedidoComponent),
  },
  {
    path: 'app/favoritos',
    loadComponent: () =>
      import('./pages/app/favoritos.component').then((m) => m.AppFavoritosComponent),
  },
  {
    path: 'app/avaliacoes',
    loadComponent: () =>
      import('./pages/app/avaliacoes.component').then((m) => m.AppAvaliacoesComponent),
  },
  {
    path: 'app/perfil',
    loadComponent: () => import('./pages/app/perfil.component').then((m) => m.AppPerfilComponent),
  },
  {
    path: 'app/enderecos',
    loadComponent: () =>
      import('./pages/app/enderecos.component').then((m) => m.AppEnderecosComponent),
  },
  {
    path: 'app/denuncia/:id',
    loadComponent: () => import('./pages/app/denuncia.component').then((m) => m.AppDenunciaComponent),
  },

  // ---------- Estabelecimento ----------
  {
    path: 'loja/login',
    loadComponent: () => import('./pages/loja/login.component').then((m) => m.LojaLoginComponent),
  },
  {
    path: 'loja/cadastro',
    loadComponent: () =>
      import('./pages/loja/cadastro.component').then((m) => m.LojaCadastroComponent),
  },
  {
    path: 'loja/dashboard',
    loadComponent: () =>
      import('./pages/loja/dashboard.component').then((m) => m.LojaDashboardComponent),
  },
  {
    path: 'loja/ofertas',
    loadComponent: () => import('./pages/loja/ofertas.component').then((m) => m.LojaOfertasComponent),
  },
  {
    path: 'loja/ofertas/nova',
    loadComponent: () =>
      import('./pages/loja/nova-oferta.component').then((m) => m.LojaNovaOfertaComponent),
  },
  {
    path: 'loja/estoque',
    loadComponent: () => import('./pages/loja/estoque.component').then((m) => m.LojaEstoqueComponent),
  },
  {
    path: 'loja/retiradas',
    loadComponent: () =>
      import('./pages/loja/retiradas.component').then((m) => m.LojaRetiradasComponent),
  },
  {
    path: 'loja/entregas',
    loadComponent: () =>
      import('./pages/loja/entregas.component').then((m) => m.LojaEntregasComponent),
  },
  {
    path: 'loja/perfil',
    loadComponent: () => import('./pages/loja/perfil.component').then((m) => m.LojaPerfilComponent),
  },

  // ---------- Administração ----------
  {
    path: 'admin/login',
    loadComponent: () => import('./pages/admin/login.component').then((m) => m.AdminLoginComponent),
  },
  {
    path: 'admin/dashboard',
    loadComponent: () =>
      import('./pages/admin/dashboard.component').then((m) => m.AdminDashboardComponent),
  },
  {
    path: 'admin/lojas',
    loadComponent: () => import('./pages/admin/lojas.component').then((m) => m.AdminLojasComponent),
  },
  {
    path: 'admin/avaliacoes',
    loadComponent: () =>
      import('./pages/admin/avaliacoes.component').then((m) => m.AdminAvaliacoesComponent),
  },
  {
    path: 'admin/denuncias',
    loadComponent: () =>
      import('./pages/admin/denuncias.component').then((m) => m.AdminDenunciasComponent),
  },
  {
    path: 'admin/reclamacoes',
    loadComponent: () =>
      import('./pages/admin/reclamacoes.component').then((m) => m.AdminReclamacoesComponent),
  },

  {
    path: '**',
    loadComponent: () => import('./pages/not-found.component').then((m) => m.NotFoundComponent),
  },
];
