// Breadcrumb madhil ek item. Shevtchya item la "to" nasto (link nahi).
export type BreadcrumbEntry = {
  label: string;
  to?: string;
};

// Pratyek page aapla pageMeta export karto (doc section 3.6).
// PageContainer yavarun PageHeader card dakhavto.
export type PageMeta = {
  title: string;
  description?: string;
  breadcrumb: BreadcrumbEntry[];
};

// Sidebar menu cha ek item (doc section 5). Module aani category la "children" astat,
// page la "path" asto. "icon" he Lucide icon che nav aahe (sidebarConfig.ts madhe map).
export type MenuItem = {
  id: string;
  label: string;
  path?: string;
  icon?: string;
  permission?: string;
  legacy?: boolean;
  children?: MenuItem[];
};

// Dropdown sathi sadha option: backend la "code" jato, user la "name" disto.
export type LookupOption = {
  code: string;
  name: string;
};

// Screen la dilela dropdown (select) aani server-search (lookup) list
export type SelectLookup = { options: LookupOption[]; loading: boolean };
export type SearchLookup = SelectLookup & { onSearch: (text: string) => void };
