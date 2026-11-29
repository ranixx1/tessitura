import { Component } from '@angular/core';
@Component({
  selector: 'app-logo',
  standalone: true,
  template: `
    <svg viewBox="0 0 150 40" role="img" aria-label="Tessitura" focusable="false">
      <rect x="13" y="6" width="8" height="26" rx="1.5" fill="#1d4ed8" />
      <rect x="4" y="15" width="26" height="8" rx="1.5" fill="#1e3a8a" />
      <text x="38" y="28" font-size="22" font-weight="700" letter-spacing="-0.02em"
        fill="currentColor" font-family="Inter, system-ui, sans-serif">tessitura</text>
    </svg>`,
  styles: `:host { display: inline-flex; color: var(--color-text-primary); }
           svg { display: block; height: 100%; width: auto; overflow: visible; }`,
})
export class LogoComponent {}