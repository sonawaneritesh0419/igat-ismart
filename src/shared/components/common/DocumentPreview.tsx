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
  // Document cha content (receipt, invoice, credit note)
  children: ReactNode;
};

// Content ek lapavleli iframe madhe copy karun print karto: fakt document print hote,
// app cha baki bhag nahi. App che CSS suddha copy hote, mhanje document tasach disto.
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
  // CSS load hoil itka vel thamba
  setTimeout(run, 300);
}

// Print purvi document che preview (doc section 7: receipt-style screens che Print)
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
