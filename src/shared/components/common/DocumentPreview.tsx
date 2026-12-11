import { useRef, type ReactNode } from "react";
import { Printer, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/shared/components/ui/dialog";
import { Button } from "./Button";

type DocumentPreviewProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  // Document content (receipt, invoice, credit note)
  children: ReactNode;
};

// Copies the content into a hidden iframe and prints it.
// Only the document is printed, not the rest of the app.
// The app's CSS is also copied so the document looks the same.
function printContent(element: HTMLElement, title: string) {
  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0;";
  document.body.appendChild(frame);
  const doc = frame.contentDocument;
  if (!doc) return;
  const styles = Array.from(document.querySelectorAll('link[rel="stylesheet"], style'))
    .map((node) => node.outerHTML)
    .join("");
  doc.open();
  doc.write(
    `<!doctype html><html><head><title>${title}</title>${styles}</head>` +
      `<body style="background:white;padding:24px">${element.innerHTML}</body></html>`,
  );
  doc.close();
  const run = () => {
    frame.contentWindow?.focus();
    frame.contentWindow?.print();
    setTimeout(() => frame.remove(), 1000);
  };
  // Wait for the CSS to load before printing.
  setTimeout(run, 300);
}

// Shows a preview of the document before printing ( Print option for receipt-style screens).
export function DocumentPreview({ open, onOpenChange, title, description, children }: DocumentPreviewProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-3xl" showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && <DialogDescription>{description}</DialogDescription>}
        </DialogHeader>
        <div ref={contentRef} className="rounded-lg border bg-card p-4 text-sm">
          {children}
        </div>
        <DialogFooter>
          <Button variant="secondary" icon={X} label="Close" onClick={() => onOpenChange(false)} />
          <Button
            variant="primary"
            icon={Printer}
            label="Print"
            onClick={() => contentRef.current && printContent(contentRef.current, title)}
          />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
