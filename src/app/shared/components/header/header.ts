import { Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';
import { NavigationEnd, Router, RouterLink, RouterLinkActive } from '@angular/router';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { JwtService } from '../../../core/services/jwt.service';
import { ThemeToggleComponent } from '../theme-toggle/theme-toggle';


const AUTH_ROUTES = ['/login', '/register', '/forgot-password', '/reset-password'];

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, ThemeToggleComponent],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent {
  private readonly router = inject(Router);
  private readonly jwtService = inject(JwtService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);


  readonly isAdminPage = signal(this.checkAdminPage(this.router.url));
  readonly themeService = inject(ThemeService);
  readonly menuOpen = signal(false);
  readonly userName = signal(this.jwtService.getUsername());
  readonly userRole = computed(() => {
    const role = this.jwtService.getRole() ?? '';
    return role.replace(/^ROLE_/, '');
  }); readonly userInitial = computed(() => this.userName()?.charAt(0)?.toUpperCase() || 'U');
  readonly isAuthPage = signal(this.checkAuthPage(this.router.url));

  constructor() {
    this.router.events
      .pipe(
        filter((e): e is NavigationEnd => e instanceof NavigationEnd),
        takeUntilDestroyed()
      )
      .subscribe(e => {
        this.isAuthPage.set(this.checkAuthPage(e.urlAfterRedirects));
        this.isAdminPage.set(this.checkAdminPage(e.urlAfterRedirects));
      });
  }

  private checkAuthPage(url: string): boolean {
    return AUTH_ROUTES.includes(url.split('?')[0]);
  }

  private checkAdminPage(url: string): boolean {
    const path = url.split('?')[0];

    return path === '/admin' || path.startsWith('/admin/');
  }

  toggleMenu(): void { this.menuOpen.update(v => !v); }
  toggleProfileMenu(): void {
    this.menuOpen.update(open => !open);
  }
  closeMenu(): void { this.menuOpen.set(false); }

  @HostListener('document:click', ['$event'])
  onDocumentClick(e: MouseEvent): void {
    if (!this.host.nativeElement.contains(e.target as Node)) this.closeMenu();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void { this.closeMenu(); }


  logout(): void {
    this.closeMenu();
    this.jwtService.clearSession();
    this.router.navigate(['/login']);
  }
}