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
} from '../../data/savvytech';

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
})
export class TechComponent {
  private readonly data = inject(SavvyDataService);
  readonly cta = inject(CtaService);

  readonly pains = TECH_PAINS;
  readonly services = TECH_SERVICES;
  readonly benefits = TECH_BENEFITS.map((b, i) => ({ ...b, icon: ['calm', 'bolt', 'wrench', 'tag'][i] ?? 'calm' }));
  readonly trust = TECH_TRUST.map((b, i) => ({ ...b, icon: ['badge', 'shield', 'clock', 'family'][i] ?? 'badge' }));
  readonly coverage = TECH_COVERAGE;
  readonly family = TECH_FAMILY;

  /** Estado de ejemplo del panel del hero (ilustración, no datos de clientes). */
  readonly status = [
    { icon: 'laptop', label: 'Computador', state: 'Optimizado' },
    { icon: 'wifi', label: 'Internet y WiFi', state: 'Estable' },
    { icon: 'camera', label: 'Cámaras', state: 'En línea' },
    { icon: 'printer', label: 'Impresora', state: 'Lista' },
  ];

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
