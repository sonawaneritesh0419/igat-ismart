import { Button } from "@/shared/components/common";

// "Ticket details" button (wireframe): form chi values thevun Ticket details screen var jato.
// Parat aalyavar form tasach bharlela milto (saleInvoiceSlice.draft).
export function TicketDetails({ onOpen, disabled }: { onOpen: () => void; disabled?: boolean }) {
  return <Button variant="next" label="Ticket details" onClick={onOpen} disabled={disabled} />;
}
