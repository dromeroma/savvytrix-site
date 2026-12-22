import { Component, computed, input } from '@angular/core';

/** Trazos de 24×24 (estilo de línea, como el resto de íconos del sitio). */
const PATHS: Record<string, string> = {
  laptop: 'M5 5h14a1 1 0 0 1 1 1v9H4V6a1 1 0 0 1 1-1z M2 19h20',
  printer: 'M7 9V3h10v6 M7 18H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M7 14h10v7H7z',
  satellite: 'M4 10a7.3 7.3 0 0 0 10 10z M9 15l3-3 M17 13a6 6 0 0 0-6-6 M21 13A10 10 0 0 0 11 3',
  camera: 'M3 7h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H3z M16 10.5 21 8v8l-5-2.5',
  wifi: 'M5 12.55a11 11 0 0 1 14.08 0 M1.42 9a16 16 0 0 1 21.16 0 M8.53 16.11a6 6 0 0 1 6.95 0 M12 20h.01',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z M9 12l2 2 4-4',
  router: 'M3 14h18v6H3z M7 17h.01 M11 17h.01 M16 14V9 M13 7.5a4 4 0 0 1 6 0',
  backup: 'M20 16.6A5 5 0 0 0 18 7h-1.3A8 8 0 1 0 4 15.3 M12 12v9 M8 16l4-4 4 4',
  idea: 'M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',
  cart: 'M6 6h15l-1.5 9h-12z M6 6 5 3H2 M9 20h.01 M18 20h.01',
  headset: 'M3 14v-3a9 9 0 0 1 18 0v3 M21 19a2 2 0 0 1-2 2h-1v-7h3z M3 19a2 2 0 0 0 2 2h1v-7H3z',
  calm: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
  bolt: 'M13 2 3 14h9l-1 8 10-12h-9z',
  wrench: 'M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z',
  tag: 'M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z M7.5 7.5h.01',
  badge: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12z M8.2 13.9 7 22l5-3 5 3-1.2-8.1',
  clock: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z M12 6v6l4 2',
  chat: 'M21 11.5a8.4 8.4 0 0 1-12.2 7.6L3 21l1.9-5.8A8.5 8.5 0 1 1 21 11.5z',
  family: 'M12 2 2 7l10 5 10-5z M2 17l10 5 10-5 M2 12l10 5 10-5',
};

@Component({
  selector: 'app-tech-icon',
  standalone: true,
  template: `
    <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path [attr.d]="d()" />
    </svg>
  `,
  host: { class: 'inline-flex shrink-0' },
})
export class TechIconComponent {
  readonly name = input.required<string>();
  readonly size = input(24);
  readonly d = computed(() => PATHS[this.name()] ?? PATHS['shield']);
}
