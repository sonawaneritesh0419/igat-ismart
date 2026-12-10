import {
  BadgePercent,
  Banknote,
  Boxes,
  Car,
  Database,
  FileChartColumn,
  FileText,
  HandCoins,
  House,
  Package,
  Plane,
  ReceiptText,
  Truck,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

// Converts icon names received from the menu into Lucide icons (doc section 5).
// Add a new entry here whenever a new module or category needs an icon.


export const iconMap: Record<string, LucideIcon> = {
  House,
  Plane,
  Package,
  Car,
  Database,
  ReceiptText,
  Wallet,
  BadgePercent,
  FileChartColumn,
  Boxes,
  Banknote,
  HandCoins,
  Truck,
  Users,
  FileText,
};


// Uses a default document icon if the icon name is not found in the navigation map.
export function getMenuIcon(name: string | undefined): LucideIcon {
  return (name && iconMap[name]) || FileText;
}
