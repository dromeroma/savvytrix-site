import { Component, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SectionWrapperComponent } from '../../components/shared/section-wrapper/section-wrapper.component';
import { SavvyDataService } from '../../services/savvy-data.service';
import { CtaService, wa } from '../../services/cta.service';
import {
  TECH_COMPARE,
  TECH_COMPARE_TITLE,
  TECH_PLANS,
  TECH_PRICING_TEXTS,
  TechCompareRow,
  TechPlan,
} from '../../data/savvytech';

/**
 * Planes de membresía de SavvyTech (la sección estrella): 4 tarjetas, tabla comparativa y el
 * formulario corto que guarda la solicitud en el panel (Solicitudes) con el plan elegido.
 * Planes, tabla y textos salen del panel Savvy Sites (cliente `savvytech`); si no responde,
 * se usa lo de data/savvytech.ts.
 */
@Component({
  selector: 'app-tech-plans',
  standalone: true,
  imports: [SectionWrapperComponent, FormsModule],
  template: `
    <app-section-wrapper sectionId="planes" extraClass="relative py-20 lg:py-28 bg-[var(--color-bg)]">
      <div class="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16 lg:items-end mb-14">
        <div class="lg:col-span-7">
          <p class="text-sm font-medium text-[var(--color-accent)]">{{ texts().eyebrow }}</p>
          <h2 class="mt-3 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-[var(--color-text)] text-balance">
            {{ texts().title }}
          </h2>
        </div>
        <p class="lg:col-span-5 text-lg text-[var(--color-text-muted)] leading-relaxed">{{ texts().intro }}</p>
      </div>

      <div class="relative grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
        @for (p of plans(); track p.slug) {
          <article class="relative flex flex-col rounded-[1.75rem] p-7 lg:p-8"
            [class]="p.featured
              ? 'bg-[var(--color-text)] text-[var(--color-bg)] shadow-[0_30px_70px_-30px_rgba(0,0,0,0.45)]'
              : 'border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-text)]'">
            <div class="flex items-start justify-between gap-3">
              <div>
                <h3 class="text-xl font-semibold tracking-tight">{{ p.name }}</h3>
                <p class="mt-1 text-sm opacity-65">{{ p.audience }}</p>
              </div>
              @if (p.badge) {
                <span class="whitespace-nowrap rounded-full bg-[var(--color-accent)] px-3 py-1 text-xs font-semibold text-white">{{ p.badge }}</span>
              }
            </div>

            <div class="mt-8 min-h-[4.75rem] border-b pb-7" [class]="p.featured ? 'border-current/15' : 'border-[var(--color-border)]'">
              @if (p.price) {
                <p class="flex flex-wrap items-baseline gap-x-2">
                  <span class="text-[2.5rem] font-semibold leading-none tracking-[-0.04em] tabular-nums">{{ p.price }}</span>
                  <span class="whitespace-nowrap text-sm opacity-65">{{ p.priceNote }}</span>
                </p>
              } @else {
                <p class="text-[2rem] font-semibold leading-none tracking-[-0.03em]">A tu medida</p>
                <p class="mt-2 text-sm opacity-65">{{ p.priceNote }}</p>
              }
            </div>

            <ul class="mt-7 space-y-3.5 flex-1">
              @for (h of p.highlights; track h) {
                <li class="flex items-start gap-3 text-sm leading-snug">
                  <svg class="w-4 h-4 mt-0.5 shrink-0 text-[var(--color-accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></svg>
                  <span [class.opacity-85]="p.featured">{{ h }}</span>
                </li>
              }
            </ul>

            <button type="button" (click)="open(p)"
              class="mt-9 inline-flex items-center justify-center rounded-xl px-5 py-3.5 text-sm font-semibold transition-all active:scale-[0.97] cursor-pointer"
              [class]="p.featured
                ? 'bg-[var(--color-accent)] text-white hover:brightness-110'
                : 'border border-[var(--color-text)]/20 text-[var(--color-text)] hover:border-[var(--color-text)] hover:bg-[var(--color-text)] hover:text-[var(--color-bg)]'">
              {{ p.price ? 'Suscribirme' : 'Cotizar' }}
            </button>
            <a [href]="waFor(p)" target="_blank" rel="noopener noreferrer"
              class="mt-2 inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-2 whitespace-nowrap text-sm font-medium opacity-65 hover:opacity-100">
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="#25D366"><path d="M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88M20.46 3.49A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41z"/></svg>
              Preguntar por WhatsApp
            </a>
          </article>
        }
      </div>

      @if (texts().note) {
        <p class="relative mt-8 text-sm text-[var(--color-text-muted)]">{{ texts().note }}</p>
      }

      <!-- Tabla comparativa -->
      @if (rows().length) {
        <div class="relative mt-16">
          <h3 class="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--color-text)]">{{ texts().compareTitle }}</h3>
          <p class="mt-2 text-sm text-[var(--color-text-muted)] sm:hidden">Desliza la tabla para ver todos los planes.</p>
          <div class="mt-8 overflow-x-auto rounded-[1.75rem] border border-[var(--color-border)] bg-[var(--color-card-bg)]">
            <table class="w-full min-w-[680px] border-collapse text-sm">
              <caption class="sr-only">Comparación de los planes de SavvyTech</caption>
              <thead>
                <tr>
                  <th scope="col" class="sticky left-0 z-10 bg-[var(--color-card-bg)] px-5 py-5 text-left font-semibold text-[var(--color-text-muted)]">Qué incluye</th>
                  @for (p of plans(); track p.slug) {
                    <th scope="col" class="px-4 py-5 text-center align-bottom"
                      [class.bg-[var(--color-accent)]/8]="p.featured">
                      <span class="block text-base font-semibold text-[var(--color-text)]">{{ p.name }}</span>
                      <span class="block text-xs font-medium text-[var(--color-text-muted)]">{{ p.price ? p.price + ' ' + p.priceNote : 'A tu medida' }}</span>
                    </th>
                  }
                </tr>
              </thead>
              <tbody>
                @for (r of rows(); track r.label) {
                  <tr class="border-t border-[var(--color-border)]">
                    <th scope="row" class="sticky left-0 z-10 w-36 bg-[var(--color-card-bg)] px-4 py-4 text-left text-[13px] font-medium text-[var(--color-text)] sm:w-auto sm:px-5 sm:text-sm">{{ r.label }}</th>
                    @for (p of plans(); track p.slug) {
                      <td class="px-4 py-4 text-center" [class.bg-[var(--color-accent)]/8]="p.featured">
                        @if (r.values[p.slug]; as v) {
                          <span class="text-[var(--color-text)]" [class.font-semibold]="p.featured">{{ v }}</span>
                        } @else {
                          <span class="text-[var(--color-text-muted)]" aria-label="No incluye">—</span>
                        }
                      </td>
                    }
                  </tr>
                }
                <tr class="border-t border-[var(--color-border)]">
                  <td class="sticky left-0 z-10 bg-[var(--color-card-bg)] px-5 py-5"></td>
                  @for (p of plans(); track p.slug) {
                    <td class="px-4 py-5 text-center" [class.bg-[var(--color-accent)]/8]="p.featured">
                      <button type="button" (click)="open(p)"
                        class="inline-flex items-center justify-center rounded-xl px-4 py-2.5 text-sm font-semibold transition-all active:scale-[0.97] cursor-pointer"
                        [class]="p.featured ? 'bg-[var(--color-accent)] text-white' : 'border-2 border-[var(--color-border)] text-[var(--color-text)] hover:border-[var(--color-accent)]'">
                        {{ p.price ? 'Suscribirme' : 'Cotizar' }}
                      </button>
                    </td>
                  }
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    </app-section-wrapper>

    <!-- Formulario corto (Suscribirme / Cotizar) -->
    <dialog #dlg (close)="onClose()" (click)="backdrop($event)" aria-labelledby="tech-dlg-title"
      class="m-auto w-[calc(100%-2rem)] max-w-md rounded-3xl border border-[var(--color-border)] bg-[var(--color-card-bg)] p-0 text-[var(--color-text)] shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm">
      @if (chosen(); as p) {
        <div class="p-6 sm:p-8">
          <div class="flex items-start justify-between gap-4">
            <div>
              <p class="text-sm font-medium text-[var(--color-accent)]">{{ p.price ? 'Suscripción' : 'Cotización empresarial' }}</p>
              <h3 id="tech-dlg-title" class="mt-1 text-2xl font-bold">Plan {{ p.name }}</h3>
              <p class="text-sm text-[var(--color-text-muted)]">{{ p.price ? p.price + ' ' + p.priceNote : p.priceNote }}</p>
            </div>
            <button type="button" (click)="close()" aria-label="Cerrar"
              class="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[var(--color-text-muted)] hover:bg-[var(--color-bg-alt)] hover:text-[var(--color-text)] cursor-pointer">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>
            </button>
          </div>

          @if (sent()) {
            <div class="py-8 text-center" role="status">
              <div class="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[var(--color-accent)]/15 text-[var(--color-accent)]">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>
              </div>
              <p class="mt-5 text-xl font-bold">¡Listo, {{ form.name.split(' ')[0] }}!</p>
              <p class="mt-2 text-sm text-[var(--color-text-muted)]">
                {{ p.price ? 'Te escribimos por WhatsApp para activar tu plan y enviarte los datos de pago.' : 'Te escribimos por WhatsApp para entender tu empresa y enviarte la propuesta.' }}
              </p>
              <a [href]="waText(p)" target="_blank" rel="noopener noreferrer"
                class="mt-6 inline-flex items-center justify-center rounded-xl border border-[var(--color-border)] px-5 py-3 text-sm font-semibold hover:border-[var(--color-accent)]">
                Adelantar la conversación por WhatsApp
              </a>
            </div>
          } @else {
            <form (ngSubmit)="submit(p)" class="mt-6 space-y-4" novalidate>
              <label class="block">
                <span class="text-sm font-medium">Nombre *</span>
                <input [(ngModel)]="form.name" name="name" required autocomplete="name" placeholder="Tu nombre"
                  class="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 outline-none focus:border-[var(--color-accent)]" />
              </label>
              @if (!p.price) {
                <label class="block">
                  <span class="text-sm font-medium">Empresa *</span>
                  <input [(ngModel)]="form.company" name="company" required autocomplete="organization" placeholder="Nombre de tu empresa"
                    class="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 outline-none focus:border-[var(--color-accent)]" />
                </label>
                <label class="block">
                  <span class="text-sm font-medium">Equipos y sedes</span>
                  <input [(ngModel)]="form.size" name="size" placeholder="Ej.: 25 computadores en 3 sedes"
                    class="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 outline-none focus:border-[var(--color-accent)]" />
                </label>
              }
              <label class="block">
                <span class="text-sm font-medium">WhatsApp *</span>
                <input [(ngModel)]="form.phone" name="phone" required type="tel" autocomplete="tel" inputmode="tel" placeholder="300 000 0000"
                  class="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 outline-none focus:border-[var(--color-accent)]" />
              </label>
              <label class="block">
                <span class="text-sm font-medium">Plan</span>
                <select [ngModel]="p.slug" (ngModelChange)="switchPlan($event)" name="plan"
                  class="mt-1.5 h-12 w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 outline-none focus:border-[var(--color-accent)]">
                  @for (o of plans(); track o.slug) {
                    <option [value]="o.slug">{{ o.name }}{{ o.price ? ' · ' + o.price + ' ' + o.priceNote : ' · a tu medida' }}</option>
                  }
                </select>
              </label>
              <input [(ngModel)]="form.website" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />

              @if (error()) {
                <p class="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-500" role="alert">{{ error() }}</p>
              }
              <button type="submit" [disabled]="sending()"
                class="w-full rounded-xl bg-[var(--color-accent)] px-6 py-3.5 font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-60 cursor-pointer">
                {{ sending() ? 'Enviando…' : (p.price ? 'Suscribirme al plan ' + p.name : 'Pedir cotización') }}
              </button>
              <p class="text-center text-xs text-[var(--color-text-muted)]">
                {{ p.price ? 'Pagas mes a mes por transferencia. Te enviamos los datos por WhatsApp.' : 'Usamos tus datos solo para responderte.' }}
              </p>
            </form>
          }
        </div>
      }
    </dialog>
  `,
})
export class TechPlansComponent {
  private readonly data = inject(SavvyDataService);
  private readonly cta = inject(CtaService);
  private readonly dlg = viewChild<ElementRef<HTMLDialogElement>>('dlg');

  /** Del panel (Servicios con precio); si no responde, los del código. */
  readonly plans = computed<TechPlan[]>(() => {
    const fromPanel = this.data.plans();
    if (!fromPanel) return TECH_PLANS;
    return fromPanel.map((o) => ({
      slug: o.slug,
      name: o.title,
      audience: o.summary,
      price: o.pricing.price || '',
      priceNote: o.pricing.priceNote || (o.pricing.price ? 'al mes' : 'Según tus sedes y equipos'),
      badge: o.pricing.badge || (o.pricing.featured ? 'Más popular' : ''),
      featured: !!o.pricing.featured,
      highlights: o.deliverables || [],
    }));
  });

  readonly rows = computed<TechCompareRow[]>(() => this.data.compare() ?? TECH_COMPARE);

  readonly texts = computed(() => {
    const t = this.data.pricingTexts() as typeof TECH_PRICING_TEXTS & { compareTitle?: string };
    return {
      eyebrow: t.eyebrow || TECH_PRICING_TEXTS.eyebrow,
      title: t.title || TECH_PRICING_TEXTS.title,
      intro: t.intro || TECH_PRICING_TEXTS.intro,
      note: t.note || TECH_PRICING_TEXTS.note,
      compareTitle: t.compareTitle || TECH_COMPARE_TITLE,
    };
  });

  readonly chosen = signal<TechPlan | null>(null);
  readonly sending = signal(false);
  readonly sent = signal(false);
  readonly error = signal('');
  form = { name: '', phone: '', company: '', size: '', website: '' };

  open(p: TechPlan): void {
    this.chosen.set(p);
    this.sent.set(false);
    this.error.set('');
    this.cta.plan.set(p.name);
    const d = this.dlg()?.nativeElement;
    if (d && !d.open) d.showModal();
  }

  close(): void {
    this.dlg()?.nativeElement.close();
  }

  onClose(): void {
    if (this.sent()) this.form = { name: '', phone: '', company: '', size: '', website: '' };
  }

  /** Clic fuera del recuadro (en el fondo oscuro) cierra. */
  backdrop(ev: MouseEvent): void {
    if (ev.target === this.dlg()?.nativeElement) this.close();
  }

  switchPlan(slug: string): void {
    const p = this.plans().find((x) => x.slug === slug);
    if (p) {
      this.chosen.set(p);
      this.cta.plan.set(p.name);
      this.error.set('');
    }
  }

  waFor(p: TechPlan): string {
    const msg = p.price
      ? `Hola, quiero el plan ${p.name} de SavvyTech (${p.price} ${p.priceNote}).`
      : 'Hola, quiero cotizar el plan Empresarial de SavvyTech para mi empresa.';
    return wa(msg, this.data.whatsappNumber());
  }

  waText(p: TechPlan): string {
    const f = this.form;
    const lines = p.price
      ? [`Hola, quiero suscribirme al plan ${p.name} de SavvyTech (${p.price} ${p.priceNote}).`, `Nombre: ${f.name}`]
      : ['Hola, quiero cotizar el plan Empresarial de SavvyTech.', `Nombre: ${f.name}`, f.company ? `Empresa: ${f.company}` : '', f.size ? `Equipos y sedes: ${f.size}` : ''];
    return wa(lines.filter(Boolean).join('\n'), this.data.whatsappNumber());
  }

  async submit(p: TechPlan): Promise<void> {
    if (this.sending()) return;
    const f = this.form;
    if (!f.name.trim() || f.phone.replace(/\D/g, '').length < 7) {
      this.error.set('Escribe tu nombre y un WhatsApp válido.');
      return;
    }
    if (!p.price && !f.company.trim()) {
      this.error.set('Escribe el nombre de tu empresa.');
      return;
    }
    this.error.set('');
    this.sending.set(true);
    try {
      const r = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: f.name,
          phone: f.phone,
          business: f.company,
          need: p.price ? 'Membresía SavvyTech' : 'Plan Empresarial SavvyTech',
          plan: p.name,
          offering: p.slug,
          message: f.size ? `Equipos y sedes: ${f.size}` : '',
          source: `${location.host}${location.pathname}`,
          website: f.website,
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
    } catch {
      // Respaldo: la solicitud sale por WhatsApp con los datos ya escritos.
      window.open(this.waText(p), '_blank', 'noopener');
    } finally {
      this.sent.set(true);
      this.sending.set(false);
    }
  }
}
