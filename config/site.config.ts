/**
 * Central, non-secret site configuration.
 *
 * Everything that is "parametric" about the site (brand, contact details,
 * navigation, social links, SEO defaults) lives here. Secrets (SMTP
 * credentials, recipients) live in environment variables — see `.env.example`.
 *
 * Labels are i18n keys (see `i18n/locales/*.json`), never hard-coded text.
 */

export interface NavItem {
  /** i18n key for the label */
  label: string
  /** Route path without locale prefix */
  to: string
}

export interface Credential {
  /** Badge image under /public (transparent background) */
  image: string
  width: number
  height: number
  /** i18n key: short caption shown under the badge and used as alt text */
  label: string
}

export interface SocialLink {
  label: string
  /** Any lucide icon name, e.g. `lucide:linkedin` */
  icon: string
  href: string
}

export const siteConfig = {
  name: 'Spectravia',
  /** Canonical production URL, no trailing slash (overridable via NUXT_PUBLIC_SITE_URL) */
  url: 'https://spectravia.net',

  brand: {
    /** Full logo (mark + wordmark + tagline). Replace the file to rebrand. */
    logo: '/images/brand/spectravia-logo-official.webp',
    /** Header logo: the official logo without the tagline (unreadable at header size) */
    logoCompact: '/images/brand/spectravia-logo-header.webp',
    /** Square mark used for favicon / social cards */
    mark: '/images/brand/spectravia-mark.svg',
    /** Default social share image (1200x630 recommended) */
    ogImage: '/images/brand/og-default.jpg',
    themeColor: '#0B0A1A',
  },

  contact: {
    /** Split on purpose: the address is never written out in the built HTML/JS (see ProtectedEmail) */
    emailUser: 'hi',
    emailDomain: 'spectravia.net',
    phone: '',
    /** i18n key for the address / region line */
    region: 'footer.region',
  },

  /** Primary navigation (header) */
  nav: [
    { label: 'nav.home', to: '/' },
    { label: 'nav.services', to: '/services' },
    { label: 'nav.aiApproach', to: '/ai-approach' },
    { label: 'nav.industries', to: '/industries' },
    { label: 'nav.caseStudies', to: '/case-studies' },
    { label: 'nav.partners', to: '/partners' },
    { label: 'nav.about', to: '/about' },
  ] satisfies NavItem[],

  /** Call-to-action shown in the header */
  headerCta: { label: 'nav.contact', to: '/contact' } satisfies NavItem,

  /** Footer link columns */
  footer: {
    columns: [
      {
        title: 'footer.company',
        links: [
          { label: 'nav.about', to: '/about' },
          { label: 'nav.services', to: '/services' },
          { label: 'nav.aiApproach', to: '/ai-approach' },
          { label: 'nav.industries', to: '/industries' },
          { label: 'nav.caseStudies', to: '/case-studies' },
          { label: 'nav.contact', to: '/contact' },
        ],
      },
      {
        title: 'footer.partners',
        links: [
          { label: 'partners.fifthingenium', to: '/partners/fifthingenium' },
          { label: 'partners.blippar', to: '/partners/blippar' },
          { label: 'partners.nextworld', to: '/partners/nextworld' },
          { label: 'partners.rpm', to: '/partners/rpm' },
          { label: 'partners.mattermind', to: '/partners/mattermind' },
        ],
      },
    ] satisfies { title: string, links: NavItem[] }[],
    legal: [
      { label: 'nav.privacy', to: '/privacy' },
    ] satisfies NavItem[],
  },

  /** Certification / partner-programme badges: home "Certified & recognised" strip and footer */
  credentials: [
    { image: '/images/credentials/claude-certified.webp', width: 597, height: 600, label: 'credentials.claude' },
    { image: '/images/credentials/microsoft-solutions-partner.webp', width: 1206, height: 622, label: 'credentials.microsoft' },
  ] as Credential[],

  social: [
    // { label: 'LinkedIn', icon: 'lucide:linkedin', href: 'https://www.linkedin.com/company/spectravia' },
  ] as SocialLink[],

  /** Contact form behaviour (client side). Server limits are in runtimeConfig. */
  contactForm: {
    messageMaxLength: 4000,
    /** Topics offered in the form; values are i18n keys under `contact.topics` */
    topics: ['call', 'ai', 'xr', 'platforms', 'partnership', 'general'],
  },
} as const

export type SiteConfig = typeof siteConfig
