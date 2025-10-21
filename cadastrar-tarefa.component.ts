import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TarefaService } from '../services/tarefa.service';

@Component({
  selector: 'app-cadastrar-tarefa',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section class="card">
      <h2>Cadastrar Tarefa</h2>

      <form (ngSubmit)="cadastrar()">
        <label for="titulo">Título</label>
        <input id="titulo" name="titulo" [(ngModel)]="titulo" placeholder="Ex.: Estudar Angular" />

        <button type="submit">Cadastrar</button>
      </form>

      <p class="hint">
        Quer ver a lista? <a routerLink="/lista">Ir para a lista</a>
      </p>
    </section>
  `,
  styles: [`
    .card { max-width: 560px; margin: 2rem auto; padding: 1.5rem; border: 1px solid #e3e3e3; border-radius: 12px; }
    form { display: grid; gap: .75rem; }
    input { padding: .6rem .8rem; border: 1px solid #ccc; border-radius: 8px; }
    button { padding: .6rem 1rem; border: 0; border-radius: 8px; background: #1976d2; color: #fff; cursor: pointer; }
    button:hover { filter: brightness(0.95); }
    .hint { margin-top: .75rem; }
  `]
})
export class CadastrarTarefaComponent {
  titulo = '';

  constructor(private tarefaService: TarefaService) {}

  cadastrar(): void {
    this.tarefaService.adicionar(this.titulo);
    this.titulo = '';
  }
}
