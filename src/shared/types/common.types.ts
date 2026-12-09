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
  actions?: React.ReactNode;
};
