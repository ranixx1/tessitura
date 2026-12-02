
import { Component } from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <main class="admin-page">
      <header class="admin-header">
        <div class="admin-heading">
          <span class="admin-eyebrow">ESPAÇO DE GESTÃO</span>
          <h1>Administração</h1>
              <p>Gerencie usuários, equipes e portais da plataforma.</p>       
             </div>
      </header>

      <nav class="admin-nav" aria-label="Administração">
        <a
          routerLink="users"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }">
          <span class="nav-indicator"></span>
          <span>Usuários</span>
        </a>

        <a
          routerLink="times"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }">
          <span class="nav-indicator"></span>
          <span>Times</span>
        </a>

        <a
          routerLink="portals"
          routerLinkActive="active"
          [routerLinkActiveOptions]="{ exact: true }">
          <span class="nav-indicator"></span>
          <span>Portais</span>
        </a>
      </nav>
      

      

      <section class="admin-content">
        <router-outlet />
      </section>
    </main>
  `,
  styleUrl: './admin-layout.scss'
})
export class AdminLayoutComponent { }
