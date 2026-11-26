import { Routes } from '@angular/router';
import { RouteSeoData } from './services/seo.service';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.HomeComponent),
    title: 'OnSteroid — Open-Core API Client | Fast, Private, Pro & Enterprise',
    data: {
      seo: {
        title: 'OnSteroid — Open-Core API Client | Fast, Private, Pro & Enterprise',
        description:
          'High-performance open-core API client featuring top-level st.* JavaScript & Python scripting, selective field cipher locks, 9+ collection imports (Postman, OpenAPI, Insomnia v5, Scalar, Redoc), Trigger chaining, and Enterprise BRD Studio.',
        keywords:
          'OnSteroid, API client, REST client, st script JS Python, Monaco editor, open-core API testing, desktop API client, Swagger OpenAPI Postman Insomnia client',
        path: '/',
        breadcrumbLabel: 'Home',
        pageType: 'home'
      } satisfies RouteSeoData
    }
  },
  {
    path: 'pricing',
    loadComponent: () => import('./pages/pricing/pricing').then((m) => m.PricingComponent),
    title: 'Pricing & Plans — Free, Pro ($9/mo) & Enterprise | OnSteroid',
    data: {
      seo: {
        title: 'Pricing & Plans — Free, Pro ($9/mo) & Enterprise | OnSteroid',
        description:
          'Compare OnSteroid Free Community Core (MIT), Pro Personal Workstation ($9/mo or $84/yr), and Enterprise Domain-OTP plans with BRD compliance studio and TestRail XML export.',
        keywords:
          'OnSteroid pricing, API client plans, Pro personal license key, Enterprise domain OTP license, TestRail BRD API studio',
        path: '/pricing',
        breadcrumbLabel: 'Pricing',
        pageType: 'pricing'
      } satisfies RouteSeoData
    }
  },
  {
    path: 'download',
    loadComponent: () => import('./pages/download/download').then((m) => m.DownloadComponent),
    title: 'Download OnSteroid Desktop Client (Windows, macOS, Linux)',
    data: {
      seo: {
        title: 'Download OnSteroid Desktop Client (Windows, macOS, Linux)',
        description:
          'Download the standalone OnSteroid Desktop Client for Windows (.exe, .zip), macOS (.dmg Universal), and Linux (.AppImage, .deb). Enjoy native HTTP/HTTPS speed with zero CORS blocks.',
        keywords:
          'Download OnSteroid, API client Windows download, API client macOS Apple Silicon, Linux AppImage REST client, native API client installer',
        path: '/download',
        breadcrumbLabel: 'Download',
        pageType: 'download'
      } satisfies RouteSeoData
    }
  },
  {
    path: 'features',
    loadComponent: () => import('./pages/features/features').then((m) => m.FeaturesComponent),
    title: 'Features — Payload Encryption, Monaco Editor & Sandboxed Scripts | OnSteroid',
    data: {
      seo: {
        title: 'Features — Payload Encryption, Monaco Editor & Sandboxed Scripts | OnSteroid',
        description:
          'Explore OnSteroid capabilities: custom JavaScript pre-dispatch encryption scripting, isolated iframe sandbox test functions, embedded VS Code Monaco editor, and drag-and-drop JSON capsule and Swagger/OpenAPI import.',
        keywords:
          'API payload encryption script, sandboxed pre-request script, Monaco JSON editor, JSON capsule drag and drop import, OpenAPI Swagger client',
        path: '/features',
        breadcrumbLabel: 'Features',
        pageType: 'features'
      } satisfies RouteSeoData
    }
  },
  {
    path: 'desktop-vs-web',
    loadComponent: () =>
      import('./pages/desktop-vs-web/desktop-vs-web').then((m) => m.DesktopVsWebComponent),
    title: 'Desktop vs Web Client — Architectural Comparison | OnSteroid',
    data: {
      seo: {
        title: 'Desktop vs Web Client — Architectural Comparison | OnSteroid',
        description:
          'Compare the OnSteroid Native Electron Desktop App against the Web Browser Client across CORS handling, localhost access, self-signed SSL certificates, and offline storage.',
        keywords:
          'Desktop vs Web API client, bypass CORS desktop REST client, localhost API testing, self-signed SSL API client, Electron API workspace',
        path: '/desktop-vs-web',
        breadcrumbLabel: 'Desktop vs Web',
        pageType: 'comparison'
      } satisfies RouteSeoData
    }
  },
  {
    path: 'docs',
    loadComponent: () => import('./pages/docs/docs').then((m) => m.DocsComponent),
    title: 'Documentation, st.* Scripting Reference & Quickstart | OnSteroid',
    data: {
      seo: {
        title: 'Documentation, st.* Scripting Reference & Quickstart | OnSteroid',
        description:
          'Official OnSteroid developer documentation: quickstart guide, top-level st.* JS & Python scripting reference, field encryption locks, 9+ collection imports, and licensing.',
        keywords:
          'OnSteroid documentation, st script reference, JavaScript Python API tests, st.linkResponseToRequest, import Swagger Postman Insomnia OpenAPI guide',
        path: '/docs',
        breadcrumbLabel: 'Documentation',
        pageType: 'docs'
      } satisfies RouteSeoData
    }
  },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq/faq').then((m) => m.FaqComponent),
    title: 'FAQ — Architecture, Privacy, Open-Core Plans & Scripting | OnSteroid',
    data: {
      seo: {
        title: 'FAQ — Architecture, Privacy, Open-Core Plans & Scripting | OnSteroid',
        description:
          'Answers to frequently asked questions about OnSteroid MIT Open-Core, Personal Pro ($9/mo), Enterprise domain-OTP onboarding, local-first storage, st.* scripting, and collection imports.',
        keywords:
          'OnSteroid FAQ, private API client no telemetry, open-core MIT Pro Enterprise, personal license anti-bypass, enterprise domain OTP',
        path: '/faq',
        breadcrumbLabel: 'FAQ',
        pageType: 'faq'
      } satisfies RouteSeoData
    }
  },
  {
    path: 'privacy',
    loadComponent: () => import('./pages/privacy/privacy').then((m) => m.PrivacyComponent),
    title: 'Privacy Policy & Local Data Architecture | OnSteroid',
    data: {
      seo: {
        title: 'Privacy Policy & Local-First Data Architecture | OnSteroid',
        description:
          'OnSteroid Privacy Policy: Local-first by default with optional backend cloud sync when logged in, zero third-party telemetry, direct OS dispatch on desktop, and custom proxy relay on web.',
        keywords:
          'OnSteroid privacy policy, local first API client, optional cloud sync API workspace, zero telemetry, private REST client',
        path: '/privacy',
        breadcrumbLabel: 'Privacy Policy'
      } satisfies RouteSeoData
    }
  },
  {
    path: '**',
    redirectTo: ''
  }
];
