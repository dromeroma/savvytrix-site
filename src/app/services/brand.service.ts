import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { TECH_HOST } from '../data/savvytech';

/**
 * ¿Qué marca de la familia se está mostrando? savvytrix.com (Savvytrix) o tech.savvytrix.com
 * (SavvyTech). La página de SavvyTech se prerenderiza en /tech y el worker la sirve en la raíz de
 * tech.savvytrix.com, así que se reconoce por la ruta (al prerenderizar) o por el dominio (en el
 * navegador). Encabezado, pie, botones y formulario usan esto para hablar como su marca.
 */
@Injectable({ providedIn: 'root' })
export class BrandService {
  private readonly doc = inject(DOCUMENT);
  private readonly path = signal('/');

  constructor() {
    const router = inject(Router);
    // Antes de la primera navegación router.url todavía es "/": se toma la dirección real.
    this.path.set((router.navigated ? router.url : this.doc.location?.pathname || router.url).split(/[?#]/)[0] || '/');
    router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      this.path.set((e as NavigationEnd).urlAfterRedirects.split(/[?#]/)[0] || '/');
    });
  }

  private readonly onTechHost = (this.doc.location?.host || '').toLowerCase() === TECH_HOST;

  readonly isTech = computed(() => this.onTechHost || this.path() === '/tech');

  /** Prefijo para enlazar a páginas de savvytrix.com (vacío cuando ya estamos ahí). */
  readonly home = computed(() => (this.isTech() ? 'https://savvytrix.com' : ''));
}
