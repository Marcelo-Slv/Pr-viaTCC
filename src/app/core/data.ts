export interface Oferta {
  id: string;
  titulo: string;
  loja: string;
  categoria: string;
  precoOriginal: number;
  preco: number;
  distancia: number;
  retirada: string;
  estoque: number;
  imagem: string;
  descricao: string;
  avaliacao: number;
  endereco: string;
}

export interface Pedido {
  id: string;
  ofertaId: string;
  titulo: string;
  loja: string;
  imagem: string;
  total: number;
  status: string;
  data: string;
  codigo: string;
  modalidade: 'Retirada' | 'Entrega';
}

export const brl = (n: number) => 'R$ ' + n.toFixed(2).replace('.', ',');
export const pct = (de: number, por: number) => Math.round((1 - por / de) * 100);

const IMGS = [
  'img/SaboresParaDescobrir.avif',
  'img/LugaresEspeciais.avif',
  'img/PrincipalLogin.avif',
];

export const CATEGORIAS = ['Todos', 'Padaria', 'Restaurante', 'Mercado', 'Café', 'Doces', 'Saudável'];

export const OFERTAS: Oferta[] = [
  {
    id: 'cesta-paes',
    titulo: 'Cesta de pães e bolos do dia',
    loja: 'Padaria Vila Nova',
    categoria: 'Padaria',
    precoOriginal: 25,
    preco: 12,
    distancia: 0.4,
    retirada: 'Hoje, 18h–20h',
    estoque: 6,
    imagem: IMGS[0],
    descricao: 'Cesta surpresa com pães artesanais, croissants e fatias de bolo do dia. Todos os itens estão próprios para consumo e foram produzidos hoje.',
    avaliacao: 4.8,
    endereco: 'Rua das Flores, 120 · Centro',
  },
  {
    id: 'marmita-executiva',
    titulo: 'Marmita executiva completa',
    loja: 'Cantina da Praça',
    categoria: 'Restaurante',
    precoOriginal: 32,
    preco: 18,
    distancia: 0.9,
    retirada: 'Hoje, 20h–21h',
    estoque: 4,
    imagem: IMGS[1],
    descricao: 'Arroz, feijão, proteína do dia, salada e acompanhamento. Preparada no almoço e vendida com desconto no fim do dia.',
    avaliacao: 4.6,
    endereco: 'Av. Central, 455 · Praça',
  },
  {
    id: 'sacola-hortifruti',
    titulo: 'Sacola de frutas e verduras',
    loja: 'Mercado Bom Preço',
    categoria: 'Mercado',
    precoOriginal: 40,
    preco: 19.9,
    distancia: 1.2,
    retirada: 'Hoje, 19h–21h',
    estoque: 9,
    imagem: IMGS[2],
    descricao: 'Seleção de frutas e verduras que perderam o padrão de vitrine, mas seguem frescas e próprias para consumo.',
    avaliacao: 4.7,
    endereco: 'Rua do Comércio, 88 · Jardim',
  },
  {
    id: 'combo-cafe',
    titulo: 'Combo café + pão de queijo',
    loja: 'Café Aconchego',
    categoria: 'Café',
    precoOriginal: 18,
    preco: 9.5,
    distancia: 0.7,
    retirada: 'Hoje, 17h–19h',
    estoque: 12,
    imagem: IMGS[2],
    descricao: 'Café coado na hora e três pães de queijo quentinhos. Ideal para o fim da tarde.',
    avaliacao: 4.9,
    endereco: 'Alameda Santos, 32 · Centro',
  },
  {
    id: 'bolo-fatias',
    titulo: 'Fatias de bolo caseiro',
    loja: 'Doce Encanto',
    categoria: 'Doces',
    precoOriginal: 22,
    preco: 11,
    distancia: 1.6,
    retirada: 'Hoje, 18h–20h',
    estoque: 5,
    imagem: IMGS[0],
    descricao: 'Quatro fatias de bolo caseiro em sabores variados, feitas hoje e embaladas individualmente.',
    avaliacao: 4.5,
    endereco: 'Rua das Acácias, 210 · Vila',
  },
  {
    id: 'salada-pronta',
    titulo: 'Salada pronta para levar',
    loja: 'Verde Vivo',
    categoria: 'Saudável',
    precoOriginal: 28,
    preco: 14,
    distancia: 2.1,
    retirada: 'Hoje, 19h–20h',
    estoque: 3,
    imagem: IMGS[1],
    descricao: 'Mix de folhas, legumes, grãos e molho separado. Montada hoje e conservada refrigerada.',
    avaliacao: 4.4,
    endereco: 'Rua Verde, 67 · Jardim',
  },
];

export const PEDIDOS: Pedido[] = [
  {
    id: 'PED-1042',
    ofertaId: 'cesta-paes',
    titulo: 'Cesta de pães e bolos do dia',
    loja: 'Padaria Vila Nova',
    imagem: IMGS[0],
    total: 12,
    status: 'Pronto para retirada',
    data: 'Hoje, 18:10',
    codigo: 'OF-7K2P',
    modalidade: 'Retirada',
  },
  {
    id: 'PED-1038',
    ofertaId: 'marmita-executiva',
    titulo: 'Marmita executiva completa',
    loja: 'Cantina da Praça',
    imagem: IMGS[1],
    total: 18,
    status: 'Saiu para entrega',
    data: 'Hoje, 19:35',
    codigo: 'OF-9M4Q',
    modalidade: 'Entrega',
  },
  {
    id: 'PED-1021',
    ofertaId: 'combo-cafe',
    titulo: 'Combo café + pão de queijo',
    loja: 'Café Aconchego',
    imagem: IMGS[2],
    total: 9.5,
    status: 'Concluído',
    data: 'Ontem, 17:50',
    codigo: 'OF-3H8R',
    modalidade: 'Retirada',
  },
  {
    id: 'PED-1010',
    ofertaId: 'sacola-hortifruti',
    titulo: 'Sacola de frutas e verduras',
    loja: 'Mercado Bom Preço',
    imagem: IMGS[2],
    total: 19.9,
    status: 'Não retirado',
    data: '12/11, 20:00',
    codigo: 'OF-5T1W',
    modalidade: 'Retirada',
  },
];

export const LOJAS = [
  { nome: 'Padaria Vila Nova', cnpj: '12.345.678/0001-90', categoria: 'Padaria', status: 'Aprovado', data: '10/11/2026' },
  { nome: 'Cantina da Praça', cnpj: '98.765.432/0001-11', categoria: 'Restaurante', status: 'Aprovado', data: '09/11/2026' },
  { nome: 'Mercado Bom Preço', cnpj: '45.678.912/0001-33', categoria: 'Mercado', status: 'Pendente', data: '12/11/2026' },
  { nome: 'Doce Encanto', cnpj: '33.222.111/0001-44', categoria: 'Doces', status: 'Pendente', data: '12/11/2026' },
  { nome: 'Verde Vivo', cnpj: '77.888.999/0001-55', categoria: 'Saudável', status: 'Rejeitado', data: '08/11/2026' },
];

export const AVALIACOES_ADMIN = [
  { cliente: 'Ana Souza', loja: 'Padaria Vila Nova', nota: 5, texto: 'Pães fresquinhos e atendimento ótimo.', status: 'Publicada' },
  { cliente: 'Bruno Lima', loja: 'Cantina da Praça', nota: 2, texto: 'A marmita chegou fria.', status: 'Pendente' },
  { cliente: 'Carla Dias', loja: 'Café Aconchego', nota: 5, texto: 'Melhor pão de queijo da região.', status: 'Publicada' },
  { cliente: 'Diego Alves', loja: 'Mercado Bom Preço', nota: 1, texto: 'Texto ofensivo removido pela moderação.', status: 'Removida' },
];

export const DENUNCIAS = [
  { id: 'DEN-31', oferta: 'Sacola de frutas e verduras', motivo: 'Produto vencido', denunciante: 'Ana Souza', status: 'Em análise' },
  { id: 'DEN-30', oferta: 'Combo café + pão de queijo', motivo: 'Preço divergente', denunciante: 'Bruno Lima', status: 'Procedente' },
  { id: 'DEN-29', oferta: 'Fatias de bolo caseiro', motivo: 'Fotos enganosas', denunciante: 'Carla Dias', status: 'Arquivada' },
];

export const RECLAMACOES = [
  { id: 'REC-18', pedido: 'PED-1038', assunto: 'Pedido não chegou', cliente: 'Bruno Lima', status: 'Aberto', prioridade: 'Alta' },
  { id: 'REC-17', pedido: 'PED-1021', assunto: 'Item faltando na sacola', cliente: 'Carla Dias', status: 'Resolvido', prioridade: 'Média' },
  { id: 'REC-16', pedido: 'PED-1010', assunto: 'Código de retirada inválido', cliente: 'Ana Souza', status: 'Em andamento', prioridade: 'Alta' },
];

export const EQUIPE = [
  { nome: 'Ryan Gustavo de Souza Morais', papel: 'Documentação e requisitos', iniciais: 'RS' },
  { nome: 'Enzo Fioraso dos Santos', papel: 'Modelagem e casos de uso', iniciais: 'EF' },
  { nome: 'Gustavo Silva de Souza', papel: 'Pesquisa de mercado', iniciais: 'GS' },
  { nome: 'Guilherme Bessa de Ávila', papel: 'Design e protótipo', iniciais: 'GB' },
  { nome: 'Marcelo Expedito da Silva', papel: 'Front-end e apresentação', iniciais: 'ME' },
  { nome: 'Rodrigo Mendoza Apaza', papel: 'Diagramas e validação', iniciais: 'RM' },
];

export const TELAS = [
  {
    grupo: 'Cliente',
    desc: 'Jornada de quem busca comida boa com desconto.',
    itens: [
      { nome: 'Login', rota: '/app/login', desc: 'Entrada do cliente' },
      { nome: 'Cadastro', rota: '/app/cadastro', desc: 'Criar conta' },
      { nome: 'Recuperar senha', rota: '/app/recuperar', desc: 'Redefinição por e-mail' },
      { nome: 'Explorar', rota: '/app/explorar', desc: 'Ofertas próximas' },
      { nome: 'Busca e filtros', rota: '/app/busca', desc: 'Categoria, preço e distância' },
      { nome: 'Detalhe da oferta', rota: '/app/oferta/cesta-paes', desc: 'Fotos, loja e estoque' },
      { nome: 'Reserva', rota: '/app/reserva/cesta-paes', desc: 'Quantidade e modalidade' },
      { nome: 'Pagamento', rota: '/app/pagamento/cesta-paes', desc: 'Pix, cartão ou débito' },
      { nome: 'Código de retirada', rota: '/app/codigo/PED-1042', desc: 'Código único da reserva' },
      { nome: 'Meus pedidos', rota: '/app/pedidos', desc: 'Histórico e status' },
      { nome: 'Acompanhar pedido', rota: '/app/pedidos/PED-1042', desc: 'Linha do tempo' },
      { nome: 'Favoritos', rota: '/app/favoritos', desc: 'Lojas salvas' },
      { nome: 'Avaliações', rota: '/app/avaliacoes', desc: 'Avaliar estabelecimento' },
      { nome: 'Perfil', rota: '/app/perfil', desc: 'Dados do cliente' },
      { nome: 'Endereços', rota: '/app/enderecos', desc: 'Endereços de entrega' },
      { nome: 'Denúncia', rota: '/app/denuncia/cesta-paes', desc: 'Reportar uma oferta' },
    ],
  },
  {
    grupo: 'Estabelecimento',
    desc: 'Painel de quem publica os excedentes.',
    itens: [
      { nome: 'Login da loja', rota: '/loja/login', desc: 'Entrada com CNPJ' },
      { nome: 'Cadastro da loja', rota: '/loja/cadastro', desc: 'Dados e CNPJ' },
      { nome: 'Dashboard', rota: '/loja/dashboard', desc: 'Visão geral' },
      { nome: 'Minhas ofertas', rota: '/loja/ofertas', desc: 'Lista e status' },
      { nome: 'Nova oferta', rota: '/loja/ofertas/nova', desc: 'Publicar excedente' },
      { nome: 'Estoque', rota: '/loja/estoque', desc: 'Quantidades e pausas' },
      { nome: 'Retiradas', rota: '/loja/retiradas', desc: 'Confirmar código' },
      { nome: 'Entregas', rota: '/loja/entregas', desc: 'Despacho ao parceiro' },
      { nome: 'Perfil da loja', rota: '/loja/perfil', desc: 'Dados e status' },
    ],
  },
  {
    grupo: 'Administração',
    desc: 'Aprovação, moderação e suporte.',
    itens: [
      { nome: 'Login admin', rota: '/admin/login', desc: 'Acesso restrito' },
      { nome: 'Dashboard', rota: '/admin/dashboard', desc: 'Indicadores' },
      { nome: 'Aprovar lojas', rota: '/admin/lojas', desc: 'Cadastros pendentes' },
      { nome: 'Moderar avaliações', rota: '/admin/avaliacoes', desc: 'Publicar ou remover' },
      { nome: 'Denúncias', rota: '/admin/denuncias', desc: 'Verificar ofertas' },
      { nome: 'Reclamações', rota: '/admin/reclamacoes', desc: 'Atendimento' },
    ],
  },
];

export const totalTelas = TELAS.reduce((n, g) => n + g.itens.length, 0);

export function badgeFor(status: string): string {
  const s = (status || '').toLowerCase();
  if (
    s.includes('aprov') ||
    s.includes('conclu') ||
    s.includes('public') ||
    s.includes('resolv') ||
    s.includes('proced') ||
    s.includes('entregue')
  )
    return 'ok';
  if (
    s.includes('pend') ||
    s.includes('análise') ||
    s.includes('andamento') ||
    s.includes('aberto') ||
    s.includes('prepar') ||
    s.includes('pausad')
  )
    return 'warn';
  if (
    s.includes('rejeit') ||
    s.includes('remov') ||
    s.includes('não') ||
    s.includes('cancel') ||
    s.includes('falha')
  )
    return 'danger';
  if (s.includes('saiu') || s.includes('pronto') || s.includes('entrega')) return 'orange';
  return '';
}

export function ofertaPorId(id: string | null): Oferta {
  return OFERTAS.find((o) => o.id === id) ?? OFERTAS[0];
}

export function pedidoPorId(id: string | null): Pedido {
  return PEDIDOS.find((p) => p.id === id) ?? PEDIDOS[0];
}
