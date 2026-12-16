/**
 * Extra depth for the largest case studies: scale, scope map and engineering.
 *
 * Numbers describe the codebase, not the client's business. Counted from the
 * Gomila OMS repository in December 2026. Do not add business figures (orders,
 * revenue, branches, customers) without the client's written approval.
 */

export type DepthStat = { num: string; label: string };
export type DepthGroup = { no: string; title: string; items: string[] };
export type DepthPoint = { title: string; desc: string };

export type ProjectDepth = {
  role: string;
  stats: DepthStat[];
  statsNote: string;
  map: {
    title: string;
    lede: string;
    integrations: string[];
    groups: DepthGroup[];
    teams: string[];
  };
  engineering: { title: string; lede: string; items: DepthPoint[] };
};

export const projectDepth: Record<string, ProjectDepth> = {
  "gomila-oms": {
    role: "Lead developer: architecture, database, integrations and delivery, in a small in-house team.",
    stats: [
      { num: "6", label: "MONTHS FROM FIRST COMMIT TO THE SYSTEM THE FACTORY RUNS ON" },
      { num: "1,100+", label: "API ENDPOINTS" },
      { num: "370+", label: "SCREENS ACROSS THE OPERATION" },
      { num: "65", label: "SCHEDULED BACKGROUND JOBS" },
      { num: "20", label: "STAFF ROLES, EACH SEEING ONLY ITS OWN WORK" },
      { num: "1,500+", label: "AUTOMATED TEST FILES" },
    ],
    statsNote: "Counted from the codebase in December 2026. Business figures are kept private.",
    map: {
      title: "The whole factory.\nOne system.",
      lede: "This is not an order screen attached to a store. Raw material, production, stock, sales, delivery and accounting share one database and one set of rules.",
      integrations: [
        "Shopify store",
        "Candela POS",
        "Courier APIs",
        "Facebook & Instagram",
        "WhatsApp",
        "Meta Ads",
        "Email (Amazon SES)",
      ],
      groups: [
        {
          no: "01",
          title: "Sell",
          items: [
            "Shared inbox for website, Facebook and Instagram",
            "WhatsApp workspace",
            "Online sales desk, ownership and commission",
            "Abandoned carts and email campaigns",
          ],
        },
        {
          no: "02",
          title: "Make",
          items: [
            "Made-to-order specifications",
            "Production stages through quality control and packing",
            "Product development",
            "B-grade pairs and refurbishment",
          ],
        },
        {
          no: "03",
          title: "Source & store",
          items: [
            "Raw material store: requisitions, purchase orders, receipts",
            "Inspection, issues, bills of materials and wastage",
            "Warehouse, branch transfers and replenishment",
            "Stock kept in line with the store and the POS",
          ],
        },
        {
          no: "04",
          title: "Deliver",
          items: [
            "Courier booking and tracking",
            "Dispatch and gate passes",
            "Riders and cash collection",
            "Returns, exchanges and redispatch",
          ],
        },
        {
          no: "05",
          title: "Account",
          items: [
            "Chart of accounts, vouchers and ledgers",
            "Trial balance, bank reconciliation and cheques",
            "Point-of-sale invoices posted automatically",
            "Payment and branch cash reconciliation",
          ],
        },
        {
          no: "06",
          title: "Grow & watch",
          items: [
            "Ads tracker from plan to filming to live spend",
            "Sales, logistics and stock reports",
            "Sync history and failed-job alerts",
            "System health monitoring",
          ],
        },
      ],
      teams: [
        "Online sales",
        "Production & QC",
        "Raw material store",
        "Warehouse & dispatch",
        "Branches",
        "Riders",
        "Finance",
        "Management",
      ],
    },
    engineering: {
      title: "Built for real load.\nAnd real money.",
      lede: "A factory system handles stock, cash and customer data every minute. These are the rules the codebase enforces.",
      items: [
        {
          title: "Access checked on every request",
          desc: "Twenty roles, managers pinned to their own branch and riders scoped to their own work. Every rule shown in the interface is checked again on the server.",
        },
        {
          title: "No heavy screens by default",
          desc: "Lists are paged on the server and totals come from SQL. Automated guardrail tests fail when code adds an unbounded query.",
        },
        {
          title: "Fails safe under pressure",
          desc: "When the database is struggling, new code answers that it is busy and waits, instead of falling back to a heavier query and making things worse.",
        },
        {
          title: "Background jobs that never post twice",
          desc: "Shopify reconciliation, stock sync and courier tracking run on schedules, with locks, run logs and booking intents so a retry cannot duplicate work.",
        },
        {
          title: "Careful database change",
          desc: "More than 1,300 migrations, each numbered, recorded in the database and checked by a script before release.",
        },
        {
          title: "Documented with the code",
          desc: "Architecture, data ownership and decision records live in the repository, so the next developer or AI agent works within the same rules.",
        },
      ],
    },
  },
};
