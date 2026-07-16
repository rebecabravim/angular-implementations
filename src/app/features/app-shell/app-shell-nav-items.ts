import { AppShellNavItem } from './app-shell-nav-item.model';

export const APP_SHELL_NAV_ITEMS: readonly AppShellNavItem[] = [
  {
    label: 'Visao Geral',
    route: '/visao-geral',
    icon: 'home',
  },
  {
    label: 'Projetos',
    route: '/projetos',
    icon: 'folder_open',
  },
  {
    label: 'Biblioteca',
    defaultRoute: '/biblioteca/guias',
    icon: 'library_books',
    children: [
      {
        label: 'Guias',
        route: '/biblioteca/guias',
        icon: 'menu_book',
      },
      {
        label: 'Modelos',
        route: '/biblioteca/modelos',
        icon: 'grid_view',
      },
    ],
  },
  {
    label: 'Espacos',
    route: '/espacos',
    icon: 'apartment',
  },
  {
    label: 'Documentos',
    route: '/documentos',
    icon: 'description',
  },
  {
    label: 'Relatorios',
    defaultRoute: '/relatorios/resumos',
    icon: 'bar_chart',
    children: [
      {
        label: 'Resumos',
        route: '/relatorios/resumos',
        icon: 'insert_chart',
      },
      {
        label: 'Painel',
        route: '/relatorios/painel',
        icon: 'monitoring',
      },
      {
        label: 'Exportacoes',
        route: '/relatorios/exportacoes',
        icon: 'download',
      },
    ],
  },
  {
    label: 'Acessos',
    defaultRoute: '/acessos/usuarios',
    icon: 'groups',
    children: [
      {
        label: 'Usuarios',
        route: '/acessos/usuarios',
        icon: 'person',
      },
      {
        label: 'Grupos',
        route: '/acessos/grupos',
        icon: 'group_work',
      },
      {
        label: 'Permissoes',
        route: '/acessos/permissoes',
        icon: 'shield_person',
      },
    ],
  },
];
