import type { ReactNode } from "react";
import type { PageMeta } from "@/shared/types";
import { PageHeader } from "./PageHeader";

type PageContainerProps = {
  pageMeta: PageMeta;
  actions?: ReactNode;
  filters?: ReactNode;
  children: ReactNode;
};

export function PageContainer({ pageMeta, actions, filters, children }: PageContainerProps) {
  return (
    <div className="flex flex-col gap-4">
      <PageHeader {...pageMeta} actions={actions} filters={filters} />
      {children}
    </div>
  );
}
