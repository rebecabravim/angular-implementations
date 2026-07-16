import { Routes } from '@angular/router';
import { AppShellComponent } from './features/app-shell/app-shell.component';
import { HomeComponent } from './features/home/home.component';

export const routes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'visao-geral',
      },
      {
        path: 'visao-geral',
        component: HomeComponent,
        data: {
          title: 'Visao Geral',
        },
      },
      {
        path: 'projetos',
        component: HomeComponent,
        data: {
          title: 'Projetos',
        },
      },
      {
        path: 'biblioteca/guias',
        component: HomeComponent,
        data: {
          title: 'Guias',
        },
      },
      {
        path: 'biblioteca/modelos',
        component: HomeComponent,
        data: {
          title: 'Modelos',
        },
      },
      {
        path: 'espacos',
        component: HomeComponent,
        data: {
          title: 'Espacos',
        },
      },
      {
        path: 'documentos',
        component: HomeComponent,
        data: {
          title: 'Documentos',
        },
      },
      {
        path: 'relatorios/resumos',
        component: HomeComponent,
        data: {
          title: 'Resumos',
        },
      },
      {
        path: 'relatorios/painel',
        component: HomeComponent,
        data: {
          title: 'Painel',
        },
      },
      {
        path: 'relatorios/exportacoes',
        component: HomeComponent,
        data: {
          title: 'Exportacoes',
        },
      },
      {
        path: 'acessos/usuarios',
        component: HomeComponent,
        data: {
          title: 'Usuarios',
        },
      },
      {
        path: 'acessos/grupos',
        component: HomeComponent,
        data: {
          title: 'Grupos',
        },
      },
      {
        path: 'acessos/permissoes',
        component: HomeComponent,
        data: {
          title: 'Permissoes',
        },
      },
    ],
  },
];
