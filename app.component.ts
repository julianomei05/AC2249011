import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
    <nav class="topbar">
      <a routerLink="/cadastrar" routerLinkActive="active">Cadastrar</a>
      <a routerLink="/lista" routerLinkActive="active">Lista</a>
    </nav>
    <router-outlet />
  `,
  styles: [`
    .topbar { display:flex; gap:1rem; padding: .75rem 1rem; background: #0d47a1; }
    .topbar a { color:#fff; text-decoration:none; font-weight:500; }
    .topbar a.active { text-decoration: underline; }
  `]
})
export class AppComponent {}
