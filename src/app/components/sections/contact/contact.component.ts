import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SectionWrapperComponent } from '../../shared/section-wrapper/section-wrapper.component';
import { CtaService, wa } from '../../../services/cta.service';
import { SavvyDataService } from '../../../services/savvy-data.service';
import { BrandService } from '../../../services/brand.service';
import { TECH_NEEDS } from '../../../data/savvytech';

/**
 * Formulario de cotización. Envía a /api/contacto (worker → correo con Email Routing).
 * Si el correo no sale, abre WhatsApp con los mismos datos: nunca se pierde un cliente.
 */
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [SectionWrapperComponent, FormsModule],
  templateUrl: './contact.component.html',
})
export class ContactComponent implements OnInit {
  /** Opción de "¿Qué necesitas?" preseleccionada (páginas por nicho). */
  readonly preset = input('');
  /** Plan elegido en la sección Planes (se muestra y se envía con la solicitud). */
  readonly cta = inject(CtaService);
  private readonly data = inject(SavvyDataService);

  private readonly brand = inject(BrandService);
  /** En SavvyTech la sección va más sobria (sin franja de color ni mayúsculas). */
  readonly tech = this.brand.isTech;

  /** Textos del formulario según la marca (Savvytrix o SavvyTech). */
  readonly copy = computed(() =>
    this.brand.isTech()
      ? {
          eyebrow: 'Escríbenos',
          title: 'Cuéntanos qué está fallando y te ayudamos.',
          intro: 'Te respondemos por WhatsApp. Si es algo puntual lo resolvemos de una; si quieres un plan, te ayudamos a elegir el que te sirve.',
          points: ['Te respondemos por WhatsApp.', 'Diagnóstico remoto, sin que tengas que salir.', 'Sabes cuánto cuesta antes de empezar.'],
          businessLabel: 'Ciudad o negocio',
          businessPlaceholder: 'Ej.: Casa en Montería o Ferretería El Puerto',
          messagePlaceholder: 'Qué está fallando o qué necesitas',
          submit: 'Enviar solicitud',
          greeting: 'Hola, necesito ayuda de SavvyTech.',
        }
      : {
          eyebrow: 'Cotiza sin compromiso',
          title: 'Cuéntanos qué necesitas y te enviamos tu cotización.',
          intro: 'Ajustamos la propuesta a tu negocio y a tu presupuesto. Si prefieres empezar por algo más sencillo, también lo hacemos.',
          points: ['Te respondemos por WhatsApp con una propuesta clara.', 'Auditoría gratis de tu negocio en Google, si la pides.', 'Sin letra pequeña: sabes qué incluye antes de empezar.'],
          businessLabel: 'Negocio y ciudad',
          businessPlaceholder: 'Ej.: Ferretería El Puerto, Montería',
          messagePlaceholder: 'Qué vendes, a quién y qué te gustaría lograr',
          submit: 'Quiero mi cotización',
          greeting: 'Hola, quiero cotizar con Savvytrix.',
        },
  );

  private readonly siteNeeds = [
    'Página web para mi negocio',
    'Tienda en línea',
    'Aparecer en Google en mi ciudad',
    'Sistema de ventas (SavvyPOS)',
    'Sistema para empresa de internet (Savvy Wisp)',
    'Soporte técnico (SavvyTech)',
    'Software o sistema a la medida',
    'Auditoría gratis de mi negocio en Google',
    'Algo más sencillo / otro',
  ];

  readonly needs = this.brand.isTech() ? TECH_NEEDS : this.siteNeeds;

  form = { name: '', phone: '', business: '', need: this.needs[0], message: '', website: '' };
  readonly sending = signal(false);

  ngOnInit(): void {
    if (this.preset() && this.needs.includes(this.preset())) this.form.need = this.preset();
  }

  readonly sent = signal(false);
  readonly error = signal('');

  private waText(): string {
    const f = this.form;
    return [
      this.copy().greeting,
      `Nombre: ${f.name}`,
      this.cta.plan() ? `Plan: ${this.cta.plan()}` : '',
      f.business ? `${this.copy().businessLabel}: ${f.business}` : '',
      `Necesito: ${f.need}`,
      f.message ? `Detalle: ${f.message}` : '',
    ].filter(Boolean).join('\n');
  }

  get waUrl(): string {
    return wa(this.waText(), this.data.whatsappNumber());
  }

  async submit(): Promise<void> {
    if (this.sending()) return;
    const f = this.form;
    if (!f.name.trim() || f.phone.replace(/\D/g, '').length < 7) {
      this.error.set('Escribe tu nombre y un teléfono o WhatsApp válido.');
      return;
    }
    this.error.set('');
    this.sending.set(true);
    try {
      const r = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...f, plan: this.cta.plan(), source: location.pathname }),
      });
      if (!r.ok) throw new Error(String(r.status));
      this.sent.set(true);
    } catch {
      // Respaldo: el mensaje sale por WhatsApp con los datos ya escritos.
      window.open(this.waUrl, '_blank', 'noopener');
      this.sent.set(true);
    } finally {
      this.sending.set(false);
      document.getElementById('cotizar')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}
