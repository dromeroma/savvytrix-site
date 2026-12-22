import { inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Routes } from '@angular/router';
import { TECH_HOST } from './data/savvytech';

/** En tech.savvytrix.com la raíz es SavvyTech (el worker sirve el HTML de /tech en "/"). */
const onTechHost = () => (inject(DOCUMENT).location?.host || '').toLowerCase() === TECH_HOST;
import { NICHES } from './data/solutions';
import { CITIES } from './data/cities';

export const routes: Routes = [
  {
    path: '',
    canMatch: [onTechHost],
    loadComponent: () => import('./pages/tech/tech.component').then(m => m.TechComponent),
  },
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent),
  },
  // Una ruta estática por nicho: se prerenderiza cada página (SEO).
  ...NICHES.map((n) => ({
    path: `soluciones/${n.slug}`,
    data: { slug: n.slug },
    loadComponent: () => import('./pages/solution/solution.component').then(m => m.SolutionComponent),
  })),
  // Una página por ciudad o región (SEO local), también prerenderizada.
  ...CITIES.map((c) => ({
    path: `diseno-web/${c.slug}`,
    data: { slug: c.slug },
    loadComponent: () => import('./pages/city/city.component').then(m => m.CityComponent),
  })),
  // SavvyTech: se sirve en la raíz de tech.savvytrix.com (el worker la toma de /tech).
  {
    path: 'tech',
    loadComponent: () => import('./pages/tech/tech.component').then(m => m.TechComponent),
  },
  {
    path: 'privacidad',
    loadComponent: () => import('./pages/privacy/privacy.component').then(m => m.PrivacyComponent),
  },
  {
    path: 'terminos',
    loadComponent: () => import('./pages/terms/terms.component').then(m => m.TermsComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
