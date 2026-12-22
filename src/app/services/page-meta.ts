import { DOCUMENT } from '@angular/common';
import { inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/**
 * Título, descripción y URL canónica propios de una página (se llama en el constructor del componente;
 * funciona al prerenderizar). Sin esto la página hereda los de la portada y Google la toma como copia.
 */
export function setPageMeta(
  path: string,
  title: string,
  description: string,
  opts: { url?: string; image?: string; imageAlt?: string; siteName?: string } = {},
): void {
  const url = opts.url ?? `https://savvytrix.com${path}`;
  inject(Title).setTitle(title);
  const meta = inject(Meta);
  meta.updateTag({ name: 'description', content: description });
  meta.updateTag({ property: 'og:title', content: title });
  meta.updateTag({ property: 'og:description', content: description });
  meta.updateTag({ property: 'og:url', content: url });
  meta.updateTag({ name: 'twitter:title', content: title });
  meta.updateTag({ name: 'twitter:description', content: description });
  if (opts.siteName) meta.updateTag({ property: 'og:site_name', content: opts.siteName });
  if (opts.image) {
    for (const p of ['og:image', 'og:image:secure_url']) meta.updateTag({ property: p, content: opts.image });
    meta.updateTag({ property: 'og:image:type', content: opts.image.endsWith('.png') ? 'image/png' : 'image/jpeg' });
    meta.updateTag({ name: 'twitter:image', content: opts.image });
    if (opts.imageAlt) {
      meta.updateTag({ property: 'og:image:alt', content: opts.imageAlt });
      meta.updateTag({ name: 'twitter:image:alt', content: opts.imageAlt });
    }
  }
  const doc = inject(DOCUMENT);
  let link = doc.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = doc.createElement('link');
    link.setAttribute('rel', 'canonical');
    doc.head.appendChild(link);
  }
  link.setAttribute('href', url);
}
