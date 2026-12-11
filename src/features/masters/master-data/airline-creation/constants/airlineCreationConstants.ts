import { pageMetaFromRoute } from "@/shared/components/common";
import type { AirlineCreationFormValues } from "../types/airlineCreation.types";

export const ROUTE_ID = "masters.airline-creation";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the airline creation master data.");

export const FORM_ID = "airline-creation-form";

// Dropdown options (Proposed: backend kadun khari list yeil)
export const STATUS_OPTIONS = [
  { value: "ACTIVE", label: "Active" },
  { value: "INACTIVE", label: "Inactive" },
];

export const defaultValues: AirlineCreationFormValues = {
  name: "",
  airlineCode: "",
  ticketPrefix: "",
  passengerCheckDigit: "",
  cargoCheckDigit: "",
  status: "",
  gsaCode: "",
  address: "",
  contactPerson: "",
  email: "",
  telephone: "",
  passengerIata: "",
  viaa: "",
  gsaCommission: "",
  cargoIata: "",
  cargoGsaCommission: "",
  otherCommission: "",
  voidCharges: "",
  ptaCharges: "",
  reissueCharges: "",
  taxes: false,
  sunGlCodes: false,
  psrReporting: false,
  cargoRateTypes: false,
};
