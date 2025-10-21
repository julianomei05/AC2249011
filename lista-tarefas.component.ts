import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { Tarefa } from '../models/tarefa';
import { TarefaService } from '../services/tarefa.service';

@Component({
  selector: 'app-lista-tarefas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <section class="card">
      <header class="header">
        <h2>Lista de Tarefas</h2>
        <div class="stats">
          <span>Total: {{ total$ | async }}</span>
          <span>A fazer: {{ aFazer$ | async }}</span>
          <span>Concluídas: {{ concluidas$ | async }}</span>
        </div>
      </header>

      <ng-container *ngIf="(tarefas$ | async) as tarefas">
        <p *ngIf="tarefas.length === 0" class="empty">Nenhuma tarefa cadastrada</p>

        <ul *ngIf="tarefas.length > 0" class="lista">
          <li *ngFor="let t of tarefas" [class.done]="t.concluida">
            <div class="info">
              <input type="checkbox" [checked]="t.concluida" (change)="toggleConcluir(t.id)" />
              <span class="titulo">{{ t.titulo }}</span>
              <small class="data">{{ t.criadaEm | date:'short' }}</small>
            </div>

            <div class="acoes">
              <button class="concluir" (click)="toggleConcluir(t.id)">
                {{ t.concluida ? 'Desfazer' : 'Concluir' }}
              </button>
              <button class="remover" (click)="remover(t.id)">Remover</button>
            </div>
          </li>
        </ul>
      </ng-container>

      <p class="hint">
        <a routerLink="/cadastrar">Voltar ao cadastro</a>
      </p>
    </section>
  `,
  styles: [`
    .card { max-width: 840px; margin: 2rem auto; padding: 1.5rem; border: 1px solid #e3e3e3; border-radius: 12px; }
    .header { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
    .stats { display: flex; gap: .75rem; font-size: .95rem; }
    .empty { padding: .75rem; background: #fafafa; border: 1px dashed #ddd; border-radius: 8px; }
    .lista { list-style: none; padding: 0; margin: 0; display: grid; gap: .5rem; }
    li { display: flex; align-items: center; justify-content: space-between; gap: .5rem; padding: .6rem .75rem; border: 1px solid #eee; border-radius: 10px; }
    .info { display: flex; align-items: center; gap: .5rem; }
    .titulo { font-weight: 500; }
    .data { color: #777; }
    .acoes { display: flex; gap: .5rem; }
    button { padding: .45rem .7rem; border: 0; border-radius: 8px; cursor: pointer; }
    .concluir { background: #4caf50; color: white; }
    .remover { background: #e53935; color: white; }
    li.done .titulo { text-decoration: line-through; color: #666; }
  `]
})
export class ListaTarefasComponent {

  readonly tarefaService = inject(TarefaService);

  tarefas$: Observable<Tarefa[]> = this.tarefaService.listar();
  total$ = this.tarefaService.total$;
  concluidas$ = this.tarefaService.concluidas$;
  aFazer$ = this.tarefaService.aFazer$;

  remover(id: number): void {
    this.tarefaService.remover(id);
  }

  toggleConcluir(id: number): void {
    this.tarefaService.marcarConcluida(id);
  }
}

