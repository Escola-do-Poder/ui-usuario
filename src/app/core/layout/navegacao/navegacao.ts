import { GrupoNavegacao } from '../models/sidebar.interface';
import { generateId } from '@shared/utils/id';

export const Navegacao: GrupoNavegacao[] = [
  {
    id: generateId('grupo-navegacao'),
    tituloGrupo: 'Atende+',
    itensNavegacao: [
      {
        id: generateId('item-navegacao'),
        icone: 'lucideLayoutDashboard',
        titulo: 'Dashboard',
      },
      {
        id: generateId('item-navegacao'),
        // icone: 'between-vertical-end',
        icone: 'lucideAlignVerticalJustifyStart',
        titulo: 'Filas',
      },
      {
        id: generateId('item-navegacao'),
        icone: 'lucideAirplay',
        titulo: 'Guichês',
      },
      {
        id: generateId('item-navegacao'),
        icone: 'lucideHandPlatter',
        titulo: 'Atendimento',
      },
      {
        id: generateId('item-navegacao'),
        icone: 'lucideTvMinimal',
        titulo: 'Painel TV',
      },
      {
        id: generateId('item-navegacao'),
        icone: 'lucideBookUser',
        titulo: 'Agendamentos',
      },
      {
        id: generateId('item-navegacao'),
        icone: 'lucideChartColumn',
        titulo: 'Relatórios',
      },
      {
        id: generateId('item-navegacao'),
        icone: 'lucideUsers',
        rota: '/usuarios-perfis',
        titulo: 'Usuários e Perfis',
      },
      {
        id: generateId('item-navegacao'),
        icone: 'lucideSettings',
        rota: '/configuracoes',
        titulo: 'Configurações',
      },
    ],
  },
];
