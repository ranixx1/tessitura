
import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly storageKey = 'tessitura-theme';

  readonly theme = signal<Theme>('light');

  constructor() {
    const savedTheme = this.getSavedTheme();
    this.setTheme(savedTheme);
  }

  setTheme(theme: Theme): void {
    this.theme.set(theme);

    this.document.documentElement.setAttribute('data-theme', theme);

    try {
      this.document.defaultView?.localStorage.setItem(
        this.storageKey,
        theme
      );
    } catch {
    }
  }

  toggleTheme(): void {
    const newTheme = this.theme() === 'light' ? 'dark' : 'light';
    this.setTheme(newTheme);
  }

  private getSavedTheme(): Theme {
    try {
      const savedTheme = this.document.defaultView?.localStorage.getItem(
        this.storageKey
      );

      return savedTheme === 'dark' ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  }
}
