import { Component, signal, inject, PLATFORM_ID, afterNextRender, DestroyRef, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ThemeSwitcherComponent } from '../../ui/theme-switcher/theme-switcher.component';
import { ButtonComponent } from '../../ui/button/button.component';
import { CtaService } from '../../../services/cta.service';
import { BrandService } from '../../../services/brand.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ThemeSwitcherComponent, ButtonComponent],
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
  private platformId = inject(PLATFORM_ID);
  private destroyRef = inject(DestroyRef);
  readonly cta = inject(CtaService);
  isScrolled = signal(false);
  mobileMenuOpen = signal(false);

  readonly brand = inject(BrandService);

  /** SavvyTech tiene su propio menú (secciones de su página) y su botón principal. */
  readonly navLinks = computed(() => (this.brand.isTech() ? this.techLinks : this.siteLinks));
  readonly mainCta = computed(() =>
    this.brand.isTech() ? { label: 'Ver planes', href: '#planes' } : { label: 'Cotiza tu sitio', href: '/#cotizar' },
  );

  private readonly techLinks = [
    { label: 'Servicios', href: '#servicios' },
    { label: 'Planes', href: '#planes' },
    { label: 'Cómo funciona', href: '#como-funciona' },
    { label: 'Cobertura', href: '#cobertura' },
    { label: 'Preguntas', href: '#preguntas' },
  ];

  private readonly siteLinks = [
    { label: 'Soluciones', href: '/#soluciones' },
    { label: 'Negocios', href: '/#negocios' },
    { label: 'Desarrollos', href: '/#desarrollos' },
    { label: 'Planes', href: '/#planes' },
    { label: 'Cómo funciona', href: '/#proceso' },
    { label: 'Preguntas', href: '/#preguntas' },
  ];

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) return;

      const onScroll = () => this.isScrolled.set(window.scrollY > 50);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      this.destroyRef.onDestroy(() => window.removeEventListener('scroll', onScroll));
    });
  }

  toggleMobile(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobile(): void {
    this.mobileMenuOpen.set(false);
  }
}
