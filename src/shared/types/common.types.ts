// One breadcrumb item. The last item does not have "to" (it is not a link).
export type BreadcrumbEntry = {
  label: string;
  to?: string;
};

// Each page exports its own pageMeta .
// PageContainer uses it to display the PageHeader card.
export type PageMeta = {
  title: string;
  description?: string;
  breadcrumb: BreadcrumbEntry[];
};

// One sidebar menu item. Modules and categories have "children",
// while pages have a "path". "icon" is the name of a Lucide icon (mapped in sidebarConfig.ts).

export type MenuItem = {
  id: string;
  label: string;
  path?: string;
  icon?: string;
  permission?: string;
  legacy?: boolean;
  children?: MenuItem[];
};

// Simple dropdown option: The backend receives "code", and the user sees "name".
export type LookupOption = {
  code: string;
  name: string;
};

// Dropdown (select) and server-search (lookup) lists provided to the screen.
export type SelectLookup = { options: LookupOption[]; loading: boolean };
export type SearchLookup = SelectLookup & { onSearch: (text: string) => void };

// Home: Card / chart data (backend contract: Proposed).
export type KpiWidgetData = {
  // Decimal text (amount) or number.
  value: string;
  format: "amount" | "count";
  // Percentage change compared to the previous week (for example, 12.5 or -3).
  change?: number;
  caption?: string;
};
export type ChartWidgetData = {
  series: { key: string; label: string }[];
  points: ({ label: string } & Record<string, string | number>)[];
};
