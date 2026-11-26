import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../components/icon/icon';
import { DownloadService } from '../../services/download.service';

interface ComparisonRow {
  readonly feature: string;
  readonly category: 'Core' | 'Automation' | 'Enterprise & Governance';
  readonly free: string;
  readonly pro: string;
  readonly enterprise: string;
}

@Component({
  selector: 'app-pricing',
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative overflow-x-clip bg-white text-zinc-900">
      <!-- ================================================================= -->
      <!-- PRICING HERO                                                      -->
      <!-- ================================================================= -->
      <section
        class="bleed-under-nav relative isolate overflow-clip border-b border-zinc-200/70 bg-linear-to-b from-[#F0F7FF] via-[#F8FBFF] to-white pb-14 md:pb-20"
        aria-labelledby="pricing-heading"
      >
        <div class="bg-grid mask-radial pointer-events-none absolute inset-0 -z-20 opacity-75" aria-hidden="true"></div>
        <div
          class="pointer-events-none absolute inset-x-0 -top-28 -z-10 mx-auto h-80 w-full max-w-[56rem] rounded-full bg-brand-500/15 blur-[110px]"
          aria-hidden="true"
        ></div>

        <div class="container-page pt-10 text-center sm:pt-16">
          <span class="eyebrow animate-fade-up">
            <app-icon name="key" class="size-3.5" />
            <span>Open-Core Plans &amp; Instant Licensing</span>
          </span>

          <h1
            id="pricing-heading"
            class="animate-fade-up mx-auto mt-4 max-w-3xl text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.08] font-semibold tracking-[-0.035em] text-zinc-950"
          >
            Start Free. Scale to <span class="text-gradient-brand">Pro</span> or <span class="text-gradient-brand">Enterprise</span>.
          </h1>

          <p class="section-lead animate-fade-up mx-auto mt-4 max-w-2xl">
            Every developer gets full local-first REST, GraphQL, SOAP, and <code class="rounded bg-zinc-100 px-1.5 py-0.5 font-mono text-xs text-brand-700">st.*</code> scripting free forever under the MIT Community Core. Unlock Pro for personal power workflows, or onboard your whole company via OTP-verified domain seats.
          </p>

          <!-- Billing Cycle Toggle -->
          <div class="animate-fade-up mt-8 inline-flex items-center gap-1 rounded-full border border-zinc-200/90 bg-white p-1.5 shadow-xs" role="group" aria-label="Billing interval">
            <button
              type="button"
              (click)="setBillingCycle('monthly')"
              class="rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer"
              [class]="billingCycle() === 'monthly' ? 'bg-zinc-950 text-white shadow-xs' : 'text-zinc-600 hover:text-zinc-950'"
            >
              Monthly ($9/mo)
            </button>
            <button
              type="button"
              (click)="setBillingCycle('annual')"
              class="inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer"
              [class]="billingCycle() === 'annual' ? 'bg-brand-600 text-white shadow-xs' : 'text-zinc-600 hover:text-zinc-950'"
            >
              <span>Annual ($84/yr)</span>
              <span
                class="rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider"
                [class]="billingCycle() === 'annual' ? 'bg-white/20 text-white' : 'bg-emerald-100 text-emerald-700'"
              >
                Save 22%
              </span>
            </button>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- 3-TIER PLAN CARDS (FREE / PRO PERSONAL / ENTERPRISE)              -->
      <!-- ================================================================= -->
      <section class="py-14 sm:py-20" aria-labelledby="plans-grid-heading">
        <div class="container-page">
          <h2 id="plans-grid-heading" class="sr-only">OnSteroid Subscription Plans</h2>

          <div class="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
            <!-- 1. FREE (COMMUNITY CORE) -->
            <article class="card flex flex-col justify-between p-6 sm:p-8">
              <div>
                <div class="flex items-center justify-between gap-2">
                  <span class="rounded-full bg-zinc-100 px-3 py-1 text-xs font-bold tracking-wide text-zinc-700 uppercase">
                    Free
                  </span>
                  <span class="rounded-md border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-700">
                    MIT Open-Core
                  </span>
                </div>

                <h3 class="mt-4 text-2xl font-bold tracking-tight text-zinc-950">Community Core</h3>
                <p class="mt-1.5 text-sm text-zinc-600">
                  Full local-native API client for individuals. Sign up or work offline with zero paywalls.
                </p>

                <div class="mt-6 flex items-baseline gap-1.5">
                  <span class="text-4xl font-bold tracking-tight text-zinc-950">$0</span>
                  <span class="text-sm font-medium text-zinc-500">/ forever</span>
                </div>
                <p class="mt-1 text-xs text-zinc-500">
                  Includes Sign Up &amp; Sign In (optional) • Upgrade to Pro anytime
                </p>

                <ul class="mt-6 space-y-2.5 text-sm text-zinc-700">
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span>REST, GraphQL, WebSocket &amp; SOAP 1.1/1.2 WSDL</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span>Top-level <code class="font-mono text-xs text-brand-700">st.*</code> JavaScript &amp; Python scripting</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span>9+ imports (Postman, OpenAPI/Swagger, Insomnia v4/v5, Redoc, Scalar, Stoplight, Bruno, Hoppscotch, HAR)</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span>Horizontal scrolling for 100+ deeply nested folders</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span>Per-field &amp; per-header cipher locks + Cookie Jar</span>
                  </li>
                </ul>
              </div>

              <div class="mt-8 space-y-2.5 border-t border-zinc-100 pt-6">
                <a routerLink="/download" class="btn btn-secondary w-full justify-center">
                  <app-icon name="download" class="size-4" />
                  <span>Download Desktop Free</span>
                </a>
                <a
                  [href]="downloadService.webAppUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-ghost w-full justify-center"
                >
                  <span>Sign Up / Launch Web App</span>
                  <app-icon name="arrow-up-right" class="size-3.5" />
                </a>
              </div>
            </article>

            <!-- 2. PRO (SINGLE UNIFIED PERSONAL TIER) -->
            <article class="relative flex flex-col justify-between rounded-2xl border-2 border-brand-500 bg-zinc-950 p-6 text-white shadow-[0_24px_60px_-20px_rgb(37_99_235/0.35)] sm:p-8">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="rounded-full bg-brand-500/20 px-3 py-1 text-xs font-bold tracking-wide text-brand-300 uppercase ring-1 ring-brand-400/40">
                    Pro • Personal
                  </span>
                  <span class="rounded-md border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                    1 Personal Seat
                  </span>
                </div>

                <h3 class="mt-4 text-2xl font-bold tracking-tight text-white">Pro Workstation</h3>
                <p class="mt-1.5 text-sm text-zinc-300">
                  Unified Pro plan, <strong class="text-white">Personal by default</strong> (<code class="font-mono text-xs text-sky-300">individual/personal</code>). Includes Sign Up, Sign In &amp; instant <code class="font-mono text-xs text-sky-300">ONST-PRO-...</code> key activation.
                </p>

                <div class="mt-6 flex items-baseline gap-2">
                  <span class="text-4xl font-bold tracking-tight text-white">
                    {{ billingCycle() === 'annual' ? '$84' : '$9' }}
                  </span>
                  <span class="text-sm font-medium text-zinc-400">
                    {{ billingCycle() === 'annual' ? '/ year ($7/mo)' : '/ month' }}
                  </span>
                </div>
                <p class="mt-1 text-xs text-emerald-400">
                  {{ billingCycle() === 'annual' ? 'Billed annually — $24 savings vs monthly' : 'Switch to annual anytime ($84/yr) to save 22%' }}
                </p>

                <ul class="mt-6 space-y-2.5 text-sm text-zinc-200">
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-400" [strokeWidth]="2.5" />
                    <span>Everything in Free Community Core</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-400" [strokeWidth]="2.5" />
                    <span><strong>Multi-Environment Switcher</strong> &amp; live presets</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-400" [strokeWidth]="2.5" />
                    <span><strong>Integrated Sandbox Terminal</strong> with <code class="font-mono text-xs text-sky-300">npm install</code></span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-400" [strokeWidth]="2.5" />
                    <span><strong>Triggers &amp; Scheduled Automation</strong> with mutual loop guard (<code class="font-mono text-xs text-amber-300">A→B→A</code>)</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-400" [strokeWidth]="2.5" />
                    <span><strong>Local Mock Server</strong> + 8-language Code Generator</span>
                  </li>
                </ul>
              </div>

              <div class="mt-8 space-y-2.5 border-t border-white/10 pt-6">
                <div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <button
                    type="button"
                    (click)="openProCheckout('paystack')"
                    class="btn btn-primary w-full justify-center cursor-pointer"
                  >
                    <app-icon name="bolt" class="size-4" />
                    <span>Paystack ({{ billingCycle() === 'annual' ? '$84' : '$9' }})</span>
                  </button>
                  <button
                    type="button"
                    (click)="openProCheckout('stripe')"
                    class="btn btn-ghost-dark w-full justify-center cursor-pointer border-white/25"
                  >
                    <app-icon name="key" class="size-4 text-brand-400" />
                    <span>Stripe ({{ billingCycle() === 'annual' ? '$84' : '$9' }})</span>
                  </button>
                </div>
                <p class="text-center text-[11px] text-zinc-400">
                  Instant <code class="font-mono text-zinc-200">ONST-PRO-...</code> key issued after payment • Free users redeem in Account Menu
                </p>
              </div>
            </article>

            <!-- 3. ENTERPRISE (DOMAIN OTP - SIGN IN ONLY) -->
            <article class="card flex flex-col justify-between border-amber-300/70 bg-linear-to-b from-amber-50/40 via-white to-white p-6 sm:p-8">
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold tracking-wide text-amber-800 uppercase">
                    Enterprise
                  </span>
                  <span class="rounded-md border border-amber-300 bg-amber-50 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-800">
                    Sign-In Only • Domain OTP
                  </span>
                </div>

                <h3 class="mt-4 text-2xl font-bold tracking-tight text-zinc-950">Organization &amp; BRD Suite</h3>
                <p class="mt-1.5 text-sm text-zinc-600">
                  Provisioned by company <code class="font-mono text-xs text-amber-700">&#64;domain</code> or volume key. <strong class="text-zinc-900">Sign In only</strong> — first-time teammates receive an OTP automatically to set a corporate password.
                </p>

                <div class="mt-6 flex items-baseline gap-1.5">
                  <span class="text-4xl font-bold tracking-tight text-zinc-950">Custom</span>
                  <span class="text-sm font-medium text-zinc-500">/ per organization</span>
                </div>
                <p class="mt-1 text-xs text-zinc-500">
                  Multi-seat volume licensing (25, 50, 250+ seats) • Strict Personal-key anti-bypass
                </p>

                <ul class="mt-6 space-y-2.5 text-sm text-zinc-700">
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span>Everything in Pro Workstation</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span><strong>Enterprise BRD Studio:</strong> Unlimited Custom Headings, Data Dictionary &amp; PDF/HTML export</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span><strong>TestRail XML Export:</strong> One-click QA test suite generation</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span><strong>Company &#64;domain OTP Auto-Seat:</strong> Verify corporate email once via OTP &amp; unlock instantly</span>
                  </li>
                  <li class="flex items-start gap-2.5">
                    <app-icon name="check" class="mt-0.5 size-4 shrink-0 text-emerald-600" [strokeWidth]="2.5" />
                    <span><strong>Governance Vault:</strong> Secret Vault, mTLS certs, RBAC capsule locks &amp; Load Tester</span>
                  </li>
                </ul>
              </div>

              <div class="mt-8 space-y-2.5 border-t border-amber-200/60 pt-6">
                <a
                  [href]="downloadService.webAppUrl()"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn w-full justify-center bg-amber-600 text-white hover:bg-amber-700"
                >
                  <app-icon name="shield-check" class="size-4" />
                  <span>Enterprise Sign In (Work Email)</span>
                  <app-icon name="arrow-up-right" class="size-3.5" />
                </a>
                <a
                  [href]="enterpriseContactHref()"
                  class="btn btn-secondary w-full justify-center"
                >
                  <span>Provision Organization Domain</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- CHECKOUT & LICENSE ARCHITECTURE EXPLAINER                         -->
      <!-- ================================================================= -->
      <section class="border-t border-zinc-200/80 bg-zinc-50/70 py-14 sm:py-16" aria-labelledby="licensing-security-heading">
        <div class="container-page">
          <div class="mx-auto max-w-4xl rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
            <div class="grid gap-6 md:grid-cols-2">
              <div>
                <span class="eyebrow">
                  <app-icon name="lock" class="size-3.5" />
                  <span>Personal Pro vs Enterprise Isolation</span>
                </span>
                <h2 id="licensing-security-heading" class="mt-3 text-xl font-semibold text-zinc-950">
                  Built-in Anti-Bypass License Enforcement
                </h2>
                <p class="mt-2 text-sm leading-relaxed text-zinc-600">
                  OnSteroid stores explicit <code class="font-mono text-xs text-brand-700">LicenseType</code>, <code class="font-mono text-xs text-brand-700">IndividualType</code>, and <code class="font-mono text-xs text-brand-700">AllowedEmail</code> domain rules directly on every license record.
                </p>
                <p class="mt-2 text-sm leading-relaxed text-zinc-600">
                  All Pro plans default to <strong>Personal Individual</strong> (<code class="font-mono text-xs text-sky-700">individual/personal</code>, 1 seat) and are strictly validated on both the SQL Server stored procedures and client runtime so personal keys can never bypass or escalate into Enterprise features.
                </p>
              </div>

              <div class="rounded-xl border border-zinc-200 bg-zinc-950 p-4 font-mono text-xs text-zinc-200">
                <div class="mb-2 flex items-center justify-between border-b border-white/10 pb-2 text-[11px] text-zinc-400">
                  <span>Enterprise First-Time Sign-In Flow</span>
                  <span class="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300">No Public Sign Up</span>
                </div>
                <ol class="space-y-1.5 text-[11.5px] leading-relaxed">
                  <li><span class="text-amber-300">1.</span> Admin binds <code class="text-emerald-300">&#64;yourcompany.com</code> license</li>
                  <li><span class="text-amber-300">2.</span> Employee enters work email under <strong>Enterprise → Sign In</strong></li>
                  <li><span class="text-amber-300">3.</span> First-time email triggers 6-digit <strong>OTP verification</strong></li>
                  <li><span class="text-amber-300">4.</span> Employee sets password &amp; receives auto-seated ENT access</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- FEATURE COMPARISON MATRIX                                         -->
      <!-- ================================================================= -->
      <section class="border-t border-zinc-200/80 py-14 sm:py-20" aria-labelledby="compare-heading">
        <div class="container-page">
          <div class="mx-auto max-w-2xl text-center">
            <h2 id="compare-heading" class="section-title">Compare All Capabilities</h2>
            <p class="section-lead mt-2.5">Clear boundaries across Community, Personal Pro, and Enterprise.</p>
          </div>

          <div class="mt-10 overflow-x-auto rounded-2xl border border-zinc-200 bg-white shadow-xs">
            <table class="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr class="border-b border-zinc-200 bg-zinc-50/90 text-xs font-bold tracking-wider text-zinc-600 uppercase">
                  <th class="px-5 py-4">Capability</th>
                  <th class="px-4 py-4">Free</th>
                  <th class="px-4 py-4 text-brand-700">Pro (Personal)</th>
                  <th class="px-4 py-4 text-amber-700">Enterprise</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-zinc-100">
                @for (row of comparisonRows; track row.feature) {
                  <tr class="transition-colors hover:bg-zinc-50/60">
                    <td class="px-5 py-3.5 font-medium text-zinc-900">{{ row.feature }}</td>
                    <td class="px-4 py-3.5 text-zinc-600">{{ row.free }}</td>
                    <td class="px-4 py-3.5 font-medium text-zinc-900">{{ row.pro }}</td>
                    <td class="px-4 py-3.5 font-medium text-zinc-900">{{ row.enterprise }}</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <!-- ================================================================= -->
      <!-- CHECKOUT / KEY DELIVERY MODAL (WHEN PAYSTACK/STRIPE CLICKED)      -->
      <!-- ================================================================= -->
      @if (checkoutProvider(); as provider) {
        <div
          class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pro-checkout-title"
          (click)="closeCheckout()"
        >
          <div
            class="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-2xl"
            (click)="$event.stopPropagation()"
          >
            <div class="flex items-start justify-between gap-3">
              <div>
                <span class="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-bold text-brand-700 uppercase">
                  {{ provider === 'paystack' ? 'Paystack Checkout' : 'Stripe Checkout' }}
                </span>
                <h2 id="pro-checkout-title" class="mt-2 text-lg font-bold text-zinc-950">
                  Activate Pro (Personal Workstation)
                </h2>
              </div>
              <button
                type="button"
                (click)="closeCheckout()"
                aria-label="Close checkout dialog"
                class="rounded-lg p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 cursor-pointer"
              >
                <app-icon name="x" class="size-4" />
              </button>
            </div>

            <div class="mt-4 rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm">
              <div class="flex items-center justify-between font-semibold text-zinc-950">
                <span>Pro ({{ billingCycle() === 'annual' ? 'Annual' : 'Monthly' }} · Personal Seat)</span>
                <span>{{ billingCycle() === 'annual' ? '$84.00/yr' : '$9.00/mo' }}</span>
              </div>
              <p class="mt-1 text-xs text-zinc-600">
                Includes Multi-Environments, Sandbox Terminal (npm), Triggers + Loop Guard, and Mock Server. Enforced as Personal Individual (1 seat).
              </p>
            </div>

            <div class="mt-4 space-y-2 text-xs text-zinc-600">
              <p class="font-semibold text-zinc-900">After checkout issues your <code class="font-mono text-brand-700">ONST-PRO-XXXX-...</code> key:</p>
              <ol class="list-decimal space-y-1 pl-4">
                <li>Sign Up or Sign In to OnSteroid (Desktop or Web).</li>
                <li>Open <strong>Account Menu → Have a Key? Redeem Code</strong> (or enter on Pro Sign-Up).</li>
                <li>Paste your key once — OTP verification activates Pro immediately.</li>
              </ol>
            </div>

            <div class="mt-6 flex flex-col gap-2.5 sm:flex-row">
              @if (hasExternalCheckoutUrl(provider)) {
                <a
                  [href]="externalCheckoutUrl(provider)"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-primary flex-1 justify-center"
                >
                  <span>Proceed to {{ provider === 'paystack' ? 'Paystack' : 'Stripe' }}</span>
                  <app-icon name="arrow-up-right" class="size-4" />
                </a>
              } @else {
                <a
                  [href]="proKeyRequestHref(provider)"
                  class="btn btn-primary flex-1 justify-center"
                >
                  <app-icon name="key" class="size-4" />
                  <span>Request Instant Key ({{ provider === 'paystack' ? 'Paystack' : 'Stripe' }})</span>
                </a>
              }
              <button
                type="button"
                (click)="closeCheckout()"
                class="btn btn-secondary justify-center cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      }
    </div>
  `
})
export class PricingComponent {
  readonly downloadService = inject(DownloadService);
  readonly billingCycle = signal<'annual' | 'monthly'>('annual');
  readonly checkoutProvider = signal<'paystack' | 'stripe' | null>(null);

  readonly comparisonRows: readonly ComparisonRow[] = [
    { feature: 'REST, GraphQL, WebSocket & SOAP 1.1/1.2', category: 'Core', free: 'Included', pro: 'Included', enterprise: 'Included' },
    { feature: 'Top-level st.* JavaScript & Python Scripts', category: 'Core', free: 'Included', pro: 'Included', enterprise: 'Included' },
    { feature: '9+ Format Imports (Postman, OpenAPI, Insomnia v5, Scalar, Redoc, Bruno)', category: 'Core', free: 'Included', pro: 'Included', enterprise: 'Included' },
    { feature: 'Sign Up & Sign In Flow', category: 'Core', free: 'Sign Up & Sign In', pro: 'Sign Up & Sign In', enterprise: 'Sign In Only (OTP)' },
    { feature: 'Multi-Environment Switcher & Variables', category: 'Automation', free: '—', pro: 'Included', enterprise: 'Included' },
    { feature: 'Integrated Sandbox Terminal (npm install)', category: 'Automation', free: '—', pro: 'Included', enterprise: 'Included' },
    { feature: 'Scheduled Triggers & Mutual Loop Guard', category: 'Automation', free: '—', pro: 'Included', enterprise: 'Included' },
    { feature: 'Local Mock Server & 8-Language Codegen', category: 'Automation', free: 'Basic Codegen', pro: 'Full Mock + Codegen', enterprise: 'Full Mock + Codegen' },
    { feature: 'License Scope', category: 'Enterprise & Governance', free: 'Personal / Open-Core', pro: 'Personal Default (1 Seat)', enterprise: 'Organization Domain / Seats' },
    { feature: 'BRD Studio, Custom Headings & TestRail XML', category: 'Enterprise & Governance', free: '—', pro: 'Blocked (Anti-Bypass)', enterprise: 'Included' },
    { feature: 'Company @domain OTP Auto-Seat Onboarding', category: 'Enterprise & Governance', free: '—', pro: 'Blocked (Anti-Bypass)', enterprise: 'Included' },
    { feature: 'Secret Vault, mTLS Certs, RBAC & Load Tester', category: 'Enterprise & Governance', free: '—', pro: 'Blocked (Anti-Bypass)', enterprise: 'Included' }
  ];

  readonly enterpriseContactHref = computed(() => {
    const email = this.downloadService.config().billing.enterpriseSalesEmail;
    return `mailto:${email}?subject=${encodeURIComponent('OnSteroid Enterprise Domain License Inquiry')}`;
  });

  setBillingCycle(cycle: 'annual' | 'monthly'): void {
    this.billingCycle.set(cycle);
  }

  openProCheckout(provider: 'paystack' | 'stripe'): void {
    const ext = this.externalCheckoutUrl(provider);
    if (ext && typeof window !== 'undefined') {
      window.open(ext, '_blank', 'noopener,noreferrer');
      return;
    }
    this.checkoutProvider.set(provider);
  }

  closeCheckout(): void {
    this.checkoutProvider.set(null);
  }

  externalCheckoutUrl(provider: 'paystack' | 'stripe'): string {
    const b = this.downloadService.config().billing;
    if (provider === 'paystack') {
      return this.billingCycle() === 'annual' ? b.paystackProAnnualUrl : b.paystackProMonthlyUrl;
    }
    return this.billingCycle() === 'annual' ? b.stripeProAnnualUrl : b.stripeProMonthlyUrl;
  }

  hasExternalCheckoutUrl(provider: 'paystack' | 'stripe'): boolean {
    return !!this.externalCheckoutUrl(provider);
  }

  proKeyRequestHref(provider: 'paystack' | 'stripe'): string {
    const email = this.downloadService.config().billing.supportEmail;
    const planLabel = this.billingCycle() === 'annual' ? 'Pro Personal Annual ($84/yr)' : 'Pro Personal Monthly ($9/mo)';
    return `mailto:${email}?subject=${encodeURIComponent(`OnSteroid ${planLabel} via ${provider.toUpperCase()}`)}`;
  }
}
