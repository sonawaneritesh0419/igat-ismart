import { appConfig } from "@/shared/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-print="hide"
      className="flex shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t bg-card px-3 py-2 text-xs text-muted-foreground laptop:px-6"
    >
      <span>
        {appConfig.productName} v{appConfig.version} · {appConfig.environment}
      </span>
      <span>
        © {year} {appConfig.companyName}
      </span>
    </footer>
  );
}
