import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { APP_LINKS_CONFIG } from '../config/app-links.config';

export interface RouteSeoData {
  readonly title: string;
  readonly description: string;
  readonly keywords: string;
  readonly path: string;
  readonly breadcrumbLabel: string;
  readonly pageType?: 'home' | 'download' | 'features' | 'pricing' | 'comparison' | 'docs' | 'faq';
}

const DEFAULT_SEO: RouteSeoData = {
  title: 'OnSteroid — Open-Core API Client | Free, Pro Personal & Enterprise',
  description:
    'Local-first, high-performance API client with top-level st.* JavaScript & Python scripting, selective field cipher locks, 9+ format imports, Trigger automation, and Enterprise BRD Studio.',
  keywords:
    'API client, open-core API testing, OnSteroid, st script JS Python, Monaco editor API client, offline API client, Swagger OpenAPI Postman Insomnia import, BRD documentation studio',
  path: '/',
  breadcrumbLabel: 'Home',
  pageType: 'home'
};

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly doc = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);

  initRouteSeoListener(): void {
    this.applyForCurrentRoute();
    const sub = this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe(() => {
        this.applyForCurrentRoute();
      });
    this.destroyRef.onDestroy(() => sub.unsubscribe());
  }

  updateSeo(seoData: Partial<RouteSeoData>): void {
    const merged: RouteSeoData = {
      ...DEFAULT_SEO,
      ...seoData
    };

    const siteRoot = APP_LINKS_CONFIG.homepageSiteUrl.replace(/\/+$/, '');
    const normalizedPath = merged.path.startsWith('/') ? merged.path : `/${merged.path}`;
    const canonicalUrl = normalizedPath === '/' ? `${siteRoot}/` : `${siteRoot}${normalizedPath}`;
    const ogImageUrl = `${siteRoot}/icons/onsteroids-icon-512.png`;

    // 1. Document Title
    this.title.setTitle(merged.title);

    // 2. Standard SEO Meta Tags
    this.meta.updateTag({ name: 'description', content: merged.description });
    this.meta.updateTag({ name: 'keywords', content: merged.keywords });
    this.meta.updateTag({ name: 'author', content: 'OnSteroid Open Source Team' });
    this.meta.updateTag({
      name: 'robots',
      content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    });

    // 3. Open Graph Tags
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'OnSteroid' });
    this.meta.updateTag({ property: 'og:title', content: merged.title });
    this.meta.updateTag({ property: 'og:description', content: merged.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: ogImageUrl });
    this.meta.updateTag({
      property: 'og:image:alt',
      content: 'OnSteroid — High-Performance Open-Source API Client'
    });
    this.meta.updateTag({ property: 'og:locale', content: 'en_US' });

    // 4. Twitter / X Card Tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: merged.title });
    this.meta.updateTag({ name: 'twitter:description', content: merged.description });
    this.meta.updateTag({ name: 'twitter:image', content: ogImageUrl });

    // 5. Canonical Link Element
    this.updateCanonicalLink(canonicalUrl);

    // 6. Structured Data (JSON-LD)
    this.updateStructuredData(merged, canonicalUrl, siteRoot, ogImageUrl);
  }

  private applyForCurrentRoute(): void {
    let snapshot: ActivatedRouteSnapshot | null = this.router.routerState.snapshot.root;
    let routeSeo: Partial<RouteSeoData> | undefined;

    while (snapshot) {
      if (snapshot.data && snapshot.data['seo']) {
        routeSeo = snapshot.data['seo'] as Partial<RouteSeoData>;
      }
      snapshot = snapshot.firstChild;
    }

    this.updateSeo(routeSeo ?? {});
  }

  private updateCanonicalLink(url: string): void {
    const head = this.doc.head;
    if (!head) return;

    let linkEl = head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!linkEl) {
      linkEl = this.doc.createElement('link');
      linkEl.setAttribute('rel', 'canonical');
      head.appendChild(linkEl);
    }
    linkEl.setAttribute('href', url);
  }

  private updateStructuredData(
    seo: RouteSeoData,
    canonicalUrl: string,
    siteRoot: string,
    logoUrl: string
  ): void {
    const head = this.doc.head;
    if (!head) return;

    const softwareSchema: Record<string, unknown> = {
      '@type': 'SoftwareApplication',
      name: 'OnSteroid',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Windows 10, Windows 11, macOS 11+, Linux (x86_64), Web Browser',
      softwareVersion: APP_LINKS_CONFIG.version,
      url: `${siteRoot}/`,
      downloadUrl: `${siteRoot}/download`,
      image: logoUrl,
      description: seo.description,
      license: 'https://opensource.org/licenses/MIT',
      offers: [
        {
          '@type': 'Offer',
          name: 'Community Core (MIT)',
          price: '0.00',
          priceCurrency: 'USD'
        },
        {
          '@type': 'Offer',
          name: 'Pro Workstation (Personal)',
          price: '9.00',
          priceCurrency: 'USD'
        }
      ],
      featureList: [
        'Top-level st.* JavaScript & Python dual-runtime scripting engine',
        'Selective JSON, XML, Form-Data, and Header cipher locks before dispatch',
        '9+ collection imports: Postman, OpenAPI/Swagger, Insomnia v4/v5, Redoc, Scalar, Stoplight, Bruno, Hoppscotch, HAR & WSDL',
        'Triggers & scheduled automation with mutual loop detection',
        'Enterprise BRD Studio with custom headings, Data Dictionary & TestRail XML export',
        'Local-first privacy with optional cloud sync and OTP-verified organization domain licensing'
      ]
    };

    const breadcrumbItems: Record<string, unknown>[] = [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${siteRoot}/`
      }
    ];

    if (seo.path !== '/') {
      breadcrumbItems.push({
        '@type': 'ListItem',
        position: 2,
        name: seo.breadcrumbLabel,
        item: canonicalUrl
      });
    }

    const breadcrumbSchema: Record<string, unknown> = {
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems
    };

    const websiteSchema: Record<string, unknown> = {
      '@type': 'WebSite',
      name: 'OnSteroid',
      url: `${siteRoot}/`,
      description: DEFAULT_SEO.description,
      publisher: {
        '@type': 'Organization',
        name: 'OnSteroid',
        url: `${siteRoot}/`,
        logo: {
          '@type': 'ImageObject',
          url: logoUrl
        },
        sameAs: [APP_LINKS_CONFIG.githubUrl]
      }
    };

    const graph: Record<string, unknown>[] = [websiteSchema, softwareSchema, breadcrumbSchema];

    if (seo.pageType === 'faq') {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Is OnSteroid free and open source?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes! OnSteroid follows an open-core model: the Community Core is MIT-licensed and free forever with full local REST/GraphQL/SOAP testing and st.* scripting. Commercial Pro ($9/mo or $84/yr Personal) and Enterprise Domain-OTP plans add multi-environments, sandbox terminal npm tooling, scheduled triggers, BRD exports, and organizational governance.'
            }
          },
          {
            '@type': 'Question',
            name: 'Why should I download the desktop app first instead of using the web version?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'The native Electron desktop app dispatches HTTP/HTTPS requests directly at the OS level, eliminating browser CORS errors, supporting localhost and self-signed SSL certificates, and providing unrestricted local disk storage.'
            }
          },
          {
            '@type': 'Question',
            name: 'How does top-level st.* JavaScript & Python scripting work?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Write column-0 JavaScript or Python scripts without wrapper functions using st.request, st.response, st.test(), st.env, st.linkResponseToRequest(), and st.linkRequestToRequest() inside an isolated execution sandbox.'
            }
          },
          {
            '@type': 'Question',
            name: 'Can I import collections from Postman, OpenAPI, Insomnia, Scalar, Redoc, or WSDL?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. OnSteroid supports drag-and-drop JSON capsules plus 9+ specifications including Postman v2.0/v2.1, OpenAPI/Swagger JSON & YAML, Insomnia v4/v5, Redoc, Scalar, Stoplight, Thunder Client, Hoppscotch, Bruno, HAR, and WSDL/SOAP.'
            }
          }
        ]
      });
    }

    const payload = {
      '@context': 'https://schema.org',
      '@graph': graph
    };

    let scriptEl = head.querySelector<HTMLScriptElement>('script#onsteroid-jsonld');
    if (!scriptEl) {
      scriptEl = this.doc.createElement('script');
      scriptEl.id = 'onsteroid-jsonld';
      scriptEl.type = 'application/ld+json';
      head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify(payload);
  }
}
