import { pageMetaFromRoute } from "@/shared/components/common";
import type { AirlineCreationFormValues } from "../types/airlineCreation.types";

export const ROUTE_ID = "masters.airline-creation";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the airline creation master data.");

export const FORM_ID = "airline-creation-form";

// Status radio buttons (as in the old system)
export const STATUS_OPTIONS = [
  { value: "INTERNATIONAL", label: "International" },
  { value: "DOMESTIC", label: "Domestic" },
];

export const defaultValues: AirlineCreationFormValues = {
  name: "",
  airlineCode: "",
  ticketPrefix: "",
  gsaCode: "",
  // The old system selects International by default
  status: "INTERNATIONAL",
  passengerCheckDigit: "",
  cargoCheckDigit: "",
  address: "",
  addressLine2: "",
  contactPerson: "",
  email: "",
  telephone: "",
  passengerIata: "",
  viaa: "",
  gsaCommission: "",
  vusaComponentsRequired: false,
  cargoIata: "",
  cargoGsaCommission: "",
  otherCommission: "",
  rm1: "",
  rm2: "",
  rm3: "",
  pm1: "",
  pm2: "",
  pm3: "",
  voidChargesMandatory: false,
  voidCharges: "",
  ptaChargesMandatory: false,
  ptaCharges: "",
  cargoVoid: "",
  reissueCharges: false,
  tdsSlabs: false,
  taxes: false,
  sunGlCodes: false,
  spaLinking: false,
  psrReporting: false,
  dueCarrier: false,
  cargoRateTypes: false,
  sequentialAirwayReporting: false,
  csrReportingAsPerManifest: false,
};
