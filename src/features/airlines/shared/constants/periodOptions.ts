// Period dropdowns used by the Airlines commission screens (as on the old system screens)

// Fortnight: 1st = day 1 to 15, 2nd = day 16 to month end
export const FORTNIGHT_OPTIONS = [
  { value: "1", label: "1st fortnight" },
  { value: "2", label: "2nd fortnight" },
];

// Month: Jan to Dec (value = month number "01".."12"; the financial year comes from the header)
export const MONTH_OPTIONS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((label, index) => ({
  value: String(index + 1).padStart(2, "0"),
  label,
}));

// Sale / Refund radio
export const SALE_OR_REFUND_OPTIONS = [
  { value: "SALE", label: "Sale" },
  { value: "REFUND", label: "Refund" },
];

// Station dropdown (old screens show "Select station"; the real list is to be confirmed by the client)
export const STATION_OPTIONS = [
  { value: "BOM", label: "BOM - Mumbai" },
  { value: "DEL", label: "DEL - Delhi" },
  { value: "MAA", label: "MAA - Chennai" },
  { value: "CCU", label: "CCU - Kolkata" },
  { value: "BLR", label: "BLR - Bengaluru" },
];
