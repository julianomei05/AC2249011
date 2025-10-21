import { Routes } from '@angular/router';
import { CadastrarTarefaComponent } from '../cadastrar-tarefa/cadastrar-tarefa.component';
import { ListaTarefasComponent } from '../lista-tarefas/lista-tarefas.component';

export const routes: Routes = [
  { path: '', redirectTo: 'cadastrar', pathMatch: 'full' },
  { path: 'cadastrar', component: CadastrarTarefaComponent, title: 'Cadastrar Tarefa' },
  { path: 'lista', component: ListaTarefasComponent, title: 'Lista de Tarefas' },
  { path: '**', redirectTo: 'cadastrar' },
];
