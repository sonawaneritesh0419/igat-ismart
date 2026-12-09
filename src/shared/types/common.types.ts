// A single breadcrumb item. The last item is not clickable.
export type BreadcrumbEntry = {
  label: string;
  to?: string;
};

// Each page exports its own pageMeta.
// PageContainer uses it to display the PageHeader card.
export type PageMeta = {
  title: string;
  description?: string;
  breadcrumb: BreadcrumbEntry[];
};

// One sidebar menu item.
// Modules and categories have children, while pages have a path.
// The icon value is a Lucide icon name mapped in sidebarConfig.ts.

export type MenuItem = {
  id: string;
  label: string;
  path?: string;
  icon?: string;
  permission?: string;
  legacy?: boolean;
  children?: MenuItem[];
};

// Simple dropdown option: Sends "code" to the backend and displays "name" to the user.
export type LookupOption = {
  code: string;
  name: string;
};
