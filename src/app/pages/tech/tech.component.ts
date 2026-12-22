import { Component, computed, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';

import { SectionWrapperComponent } from '../../components/shared/section-wrapper/section-wrapper.component';
import { CtaStripComponent } from '../../components/shared/cta-strip/cta-strip.component';
import { ContactComponent } from '../../components/sections/contact/contact.component';
import { ButtonComponent } from '../../components/ui/button/button.component';
import { SavvyDataService } from '../../services/savvy-data.service';
import { CtaService } from '../../services/cta.service';
import { setPageMeta } from '../../services/page-meta';
import { TechIconComponent } from './tech-icon.component';
import { TechPlansComponent } from './tech-plans.component';
import {
  TECH_BENEFITS,
  TECH_COVERAGE,
  TECH_FAMILY,
  TECH_FAQS,
  TECH_HERO,
  TECH_PAINS,
  TECH_SEO,
  TECH_SERVICES,
  TECH_STEPS,
  TECH_TRUST,
  TECH_URL,
  TECH_SERVICE_PHOTOS,
  TechIcon,
  TechPhoto,
  techImg,
  techSrcset,
} from '../../data/savvytech';

/** Mosaico de servicios con foto: orden, tamaño en la grilla de 4 columnas y descripción de la foto. */
const TILE_LAYOUT: { icon: TechIcon; span: string; big?: boolean; alt: string }[] = [
  { icon: 'laptop', span: 'sm:col-span-2 lg:col-span-2 lg:row-span-2', big: true, alt: 'Computador portátil abierto por dentro, con ventiladores y tarjeta a la vista' },
  { icon: 'satellite', span: 'sm:col-span-2 lg:col-span-2', alt: 'Antena de internet satelital Starlink instalada sobre una roca' },
  { icon: 'camera', span: '', alt: 'Cámara de seguridad instalada en una fachada moderna' },
  { icon: 'printer', span: '', alt: 'Impresora multifuncional sobre un mueble' },
  { icon: 'wifi', span: 'sm:col-span-2 lg:col-span-2', alt: 'Equipos de red en un rack con los cables organizados' },
  { icon: 'router', span: '', alt: 'Televisor inteligente instalado en la pared de una sala' },
  { icon: 'shield', span: '', alt: 'Procesador montado en la tarjeta madre de un computador' },
];

/**
 * SavvyTech (tech.savvytrix.com). Se prerenderiza en /tech y el worker la sirve en la raíz del
 * subdominio. Encabezado, pie, formulario y botones son los mismos del sitio (cambian por
 * BrandService). Lo administrable viene del panel (cliente `savvytech`).
 */
@Component({
  selector: 'app-tech',
  standalone: true,
  imports: [SectionWrapperComponent, CtaStripComponent, ContactComponent, ButtonComponent, TechIconComponent, TechPlansComponent],
  templateUrl: './tech.component.html',
  styles: `
    /* Titulares: Inter apretado y en peso medio, sin negrilla gruesa (más sobrio). */
    :host ::ng-deep .tech-display {
      font-weight: 600;
      letter-spacing: -0.035em;
      line-height: 1.02;
    }
    :host ::ng-deep .tech-title {
      font-weight: 600;
      letter-spacing: -0.03em;
      line-height: 1.08;
    }
  `,
})
export class TechComponent {
  private readonly data = inject(SavvyDataService);
  readonly cta = inject(CtaService);

  readonly pains = TECH_PAINS;
  readonly img = techImg;
  readonly srcset = techSrcset;
  readonly waPath =
    'M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z';

  /** Servicios con foto (mosaico) y el resto en lista. */
  readonly tiles = TILE_LAYOUT.flatMap((l) => {
    const s = TECH_SERVICES.find((x) => x.icon === l.icon);
    const photo = TECH_SERVICE_PHOTOS[l.icon] as TechPhoto;
    if (!s || !photo) return [];
    const big = !!l.big;
    const wide = l.span.includes('lg:col-span-2');
    return [{ ...s, photo, span: l.span, big, alt: l.alt, w: wide ? 640 : 320, h: big ? 520 : 260 }];
  });
  readonly moreServices = TECH_SERVICES.filter((s) => !TILE_LAYOUT.some((l) => l.icon === s.icon));
  readonly benefits = TECH_BENEFITS.map((b, i) => ({ ...b, icon: ['calm', 'bolt', 'wrench', 'tag'][i] ?? 'calm' }));
  readonly trust = TECH_TRUST.map((b, i) => ({ ...b, icon: ['badge', 'shield', 'clock', 'family'][i] ?? 'badge' }));
  readonly coverage = TECH_COVERAGE;
  readonly family = TECH_FAMILY;

  readonly hero = computed(() => {
    const h = this.data.hero();
    return {
      eyebrow: h?.eyebrow || TECH_HERO.eyebrow,
      titleTop: h?.titleTop || TECH_HERO.titleTop,
      titleMain: h?.titleMain || TECH_HERO.titleMain,
      subtitle: h?.subtitle || TECH_HERO.subtitle,
      ctaLabel: h?.ctaLabel || TECH_HERO.ctaLabel,
    };
  });

  readonly steps = computed(() => this.data.process() ?? TECH_STEPS);
  readonly faqs = computed(() => this.data.faqs() ?? TECH_FAQS);
  readonly closing = computed(() => {
    const c = this.data.cta();
    return {
      title: c['closingTitle'] || 'Tu tecnología funcionando, sin buscar técnico a última hora.',
      text: c['closingText'] || 'Escríbenos hoy: te decimos qué plan te sirve o resolvemos lo que te está fallando.',
    };
  });

  constructor() {
    setPageMeta('/tech', TECH_SEO.title, TECH_SEO.description, {
      url: `${TECH_URL}/`,
      image: TECH_SEO.image,
      imageAlt: 'SavvyTech · Soporte técnico remoto con plan mensual',
      siteName: 'SavvyTech',
    });
    this.structuredData();
  }

  /** Datos para Google: el servicio con sus planes y las preguntas frecuentes. */
  private structuredData(): void {
    const doc = inject(DOCUMENT);
    if (doc.getElementById('tech-ld')) return;
    const ld = doc.createElement('script');
    ld.id = 'tech-ld';
    ld.type = 'application/ld+json';
    ld.text = JSON.stringify([
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'SavvyTech',
        serviceType: 'Soporte técnico remoto',
        url: `${TECH_URL}/`,
        description: TECH_SEO.description,
        provider: { '@type': 'Organization', name: 'Savvytrix Solutions', url: 'https://savvytrix.com/' },
        areaServed: TECH_COVERAGE.map((c) => ({ '@type': 'Place', name: `${c}, Colombia` })),
        offers: [
          { '@type': 'Offer', name: 'Plan Esencial', price: '25000', priceCurrency: 'COP' },
          { '@type': 'Offer', name: 'Plan Profesional', price: '59000', priceCurrency: 'COP' },
          { '@type': 'Offer', name: 'Plan Total', price: '119000', priceCurrency: 'COP' },
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: TECH_FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ]).replace(/</g, '\\u003c');
    doc.head.appendChild(ld);
  }
}
