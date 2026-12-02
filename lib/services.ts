/**
 * Service landing pages linked from the WhatsApp Business catalogue.
 * Copy follows the catalogue descriptions so both say the same thing.
 */
export type ServicePage = {
  slug: string;
  no: string;
  label: string;
  name: string;
  heading: [string, string];
  metaTitle: string;
  metaDescription: string;
  lede: string;
  included: string[];
  recentWork: string;
  /** Names from the project catalogue, shown as cards linking to their case studies. */
  projects: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: "shopify-stores",
    no: "01",
    label: "COMMERCE",
    name: "Shopify Store Development",
    heading: ["SHOPIFY", "STORES."],
    metaTitle: "Shopify Store Development",
    metaDescription: "Complete Shopify stores, ready to sell. Theme setup, product upload, payments and shipping. Custom quote.",
    lede: "A complete Shopify store, ready to sell.",
    included: [
      "Theme setup and custom design to match your brand",
      "Product upload, collections and menus",
      "Payment, shipping and checkout setup",
      "Fast and mobile friendly",
    ],
    recentWork: "Peelaways.com, Gomila Intersole",
    projects: ["Gomila Intersole", "Gomila International"],
  },
  {
    slug: "custom-websites",
    no: "02",
    label: "WEBSITES",
    name: "Custom Website Development",
    heading: ["CUSTOM", "WEBSITES."],
    metaTitle: "Custom Website Development",
    metaDescription: "Fast business websites that rank on Google and are easy to update. Custom quote.",
    lede: "A fast, professional website for your business.",
    included: [
      "Custom design, no templates",
      "Built to rank on Google",
      "Easy for your team to update",
      "Contact forms, WhatsApp button and booking options",
    ],
    recentWork: "Bangrila Motors, UK Medical Aid",
    projects: ["Bangrila Motors", "UK Medical Aid", "NextGrid IT"],
  },
  {
    slug: "android-apps",
    no: "03",
    label: "MOBILE",
    name: "Android App Development",
    heading: ["ANDROID", "APPS."],
    metaTitle: "Android App Development",
    metaDescription: "Business apps designed, built and published on Google Play. Custom quote.",
    lede: "Your business in your customers’ pocket.",
    included: [
      "App design and development from start to finish",
      "Bookings, orders, accounts and notifications",
      "Published on Google Play under your name",
    ],
    recentWork: "Bangrila Motors booking app",
    projects: ["Bangrila Motors App"],
  },
  {
    slug: "business-software",
    no: "04",
    label: "SOFTWARE",
    name: "Business Software (CRM, Orders, Dashboards)",
    heading: ["BUSINESS", "SOFTWARE."],
    metaTitle: "Business Software, CRM and Dashboards",
    metaDescription: "Order management, CRM and sales dashboards built around how your business works. Custom quote.",
    lede: "Software built around how your business actually works.",
    included: [
      "Order management systems",
      "CRM to track customers and leads",
      "Sales and stock dashboards",
      "Replaces manual spreadsheets and paperwork",
    ],
    recentWork: "Gomila OMS, CEGA platform",
    projects: ["Gomila OMS", "CEGA", "Centro Built"],
  },
  {
    slug: "meta-ads",
    no: "05",
    label: "ADVERTISING",
    name: "Meta Ads Management",
    heading: ["META", "ADS."],
    metaTitle: "Meta Ads Management",
    metaDescription: "Facebook and Instagram ad campaigns with creatives, targeting and weekly reporting. Custom quote.",
    lede: "Facebook and Instagram ads that bring real customers.",
    included: [
      "Campaign setup and targeting",
      "Ad creatives and copy",
      "Pixel and tracking setup",
      "Weekly results report",
    ],
    recentWork: "Gomila Intersole campaigns",
    projects: [],
  },
];

export const getServicePage = (slug: string) => servicePages.find(service => service.slug === slug);
