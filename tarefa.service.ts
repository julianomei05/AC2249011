import { Injectable } from '@angular/core';
import { BehaviorSubject, map, Observable } from 'rxjs';
import { Tarefa } from '../models/tarefa';

@Injectable({ providedIn: 'root' })
export class TarefaService {
  private readonly _tarefas$ = new BehaviorSubject<Tarefa[]>([]);
  private nextId = 1;

  listar(): Observable<Tarefa[]> {
    return this._tarefas$.asObservable();
  }

  private get value(): Tarefa[] {
    return this._tarefas$.getValue();
  }

  adicionar(titulo: string): void {
    const novo: Tarefa = {
      id: this.nextId++,
      titulo: titulo.trim(),
      concluida: false,
      criadaEm: new Date(),
    };
    if (!novo.titulo) return;
    this._tarefas$.next([novo, ...this.value]);
  }

  remover(id: number): void {
    this._tarefas$.next(this.value.filter(t => t.id !== id));
  }

  marcarConcluida(id: number): void {
    this._tarefas$.next(
      this.value.map(t => (t.id === id ? { ...t, concluida: !t.concluida } : t))
    );
  }

  total$ = this.listar().pipe(map(ts => ts.length));
  concluidas$ = this.listar().pipe(map(ts => ts.filter(t => t.concluida).length));
  aFazer$ = this.listar().pipe(map(ts => ts.filter(t => !t.concluida).length));
}
