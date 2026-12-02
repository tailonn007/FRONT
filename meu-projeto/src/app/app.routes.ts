import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { FuncionariosPage } from './pages/funcionarios/funcionarios';

export const routes: Routes = [
  { path: '', component: HomePage },
  { path: 'funcionarios', component: FuncionariosPage },
  { path: '**', redirectTo: '' }
];
