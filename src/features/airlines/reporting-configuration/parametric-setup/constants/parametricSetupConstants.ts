import { pageMetaFromRoute } from "@/shared/components/common";
import type { LinkedAccountRow, ParametricSetupFormValues } from "../types/parametricSetup.types";

export const ROUTE_ID = "airlines.parametric-setup";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Tick a setup to open it below, change it and submit.");

export const FORM_ID = "parametric-setup-form";

// The six setups (each checkbox opens its own part below)
export const SECTION_OPTIONS = [
  { name: "processControl", label: "Process control" },
  { name: "accountingControls", label: "Accounting controls" },
  { name: "sunGlCodes", label: "Linking of Sun G.L codes" },
  { name: "bankAccounts", label: "Linking of bank accounts" },
  { name: "creditCardCompany", label: "Linking of credit card company" },
  { name: "expenseAccounts", label: "Linking of expense accounts" },
] as const;

export const PROCESS_CONTROL_OPTIONS = [
  { name: "serviceTaxRegistrationNumbers", label: "S.Tax registration numbers" },
  { name: "emails", label: "Emails" },
  { name: "initializationOfAdmAcm", label: "Initialization of ADM's / ACM's" },
] as const;

export const ACCOUNTING_CONTROL_OPTIONS = [
  { name: "tdsOnHandling194H", label: "TDS on handling 194H / commission" },
  { name: "serviceTaxConfigurations", label: "Service tax configurations" },
  { name: "doNotReverseTdsIfCreditNoteLater", label: "Do not reverse TDS on handling if c/n is not raised in same month as invoice" },
  { name: "reverseServiceTaxOnPartRefund", label: "Reverse service tax in case of part refund" },
  { name: "rateOfExchangeConfigurations", label: "Rate of exchange configurations" },
] as const;

// Fixed system accounts and the Sun codes shown on the old screen (the server will send the saved ones)
export const SUN_GL_CODE_FIELDS = [
  { name: "counterVoidingAbsorption", label: "Counter voiding absorption" },
  { name: "imprestControlCashVoucher", label: "Imprest control a/c used in cash voucher" },
  { name: "travelImprestSale", label: "Travel imprest a/c in sale" },
  { name: "creditorsControl", label: "Creditors control a/c" },
  { name: "debtorsControl", label: "Debtors control a/c" },
  { name: "chequesInHand", label: "Cheques in hand" },
  { name: "creditCardControl", label: "Credit card control a/c" },
  { name: "costCentreControl", label: "Cost center control" },
  { name: "serviceTaxCounterSale", label: "Service tax on counter sale" },
  { name: "tdsHandlingAirProduct", label: "TDS on handling of air product" },
  { name: "shortAndExcessControl", label: "Short and excess control a/c" },
  { name: "incomeCargoVoiding", label: "Income in cargo voiding" },
  { name: "incentivePayableCargo", label: "Incentive payable in cargo" },
  { name: "serviceTaxCargo", label: "Service tax on cargo" },
  { name: "tdsHandlingCargoProduct", label: "TDS on handling of cargo product" },
  { name: "cargoControl", label: "Cargo control a/c" },
  { name: "cruiseControl", label: "Cruise control a/c" },
  { name: "cruiseIncome", label: "Cruise income a/c" },
  { name: "cruiseFluctuation", label: "Cruise fluctuation a/c" },
  { name: "cashAccount", label: "Cash account" },
  { name: "indigoServiceTax", label: "Indigo service tax" },
  { name: "bankCharges", label: "Bank charges" },
  { name: "cruiseServiceTax", label: "Cruise service tax" },
] as const;

// The old screens had 10 rows per linking list
export const MAX_LINKED_ROWS = 10;

export const emptyLinkedRow = (): LinkedAccountRow => ({ description: "", sunCode: "" });

export const defaultValues: ParametricSetupFormValues = {
  sections: { processControl: false, accountingControls: false, sunGlCodes: false, bankAccounts: false, creditCardCompany: false, expenseAccounts: false },
  processControl: { serviceTaxRegistrationNumbers: false, emails: false, initializationOfAdmAcm: false },
  accountingControls: { tdsOnHandling194H: false, serviceTaxConfigurations: false, doNotReverseTdsIfCreditNoteLater: false, reverseServiceTaxOnPartRefund: false, rateOfExchangeConfigurations: false },
  sunGlCodes: {
    counterVoidingAbsorption: "10001",
    imprestControlCashVoucher: "0",
    travelImprestSale: "0",
    creditorsControl: "10004",
    debtorsControl: "10005",
    chequesInHand: "152102",
    creditCardControl: "TC005",
    costCentreControl: "10007",
    serviceTaxCounterSale: "261130",
    tdsHandlingAirProduct: "261122",
    shortAndExcessControl: "412071",
    incomeCargoVoiding: "10010",
    incentivePayableCargo: "10011",
    serviceTaxCargo: "261107",
    tdsHandlingCargoProduct: "261122",
    cargoControl: "10014",
    cruiseControl: "10015",
    cruiseIncome: "10016",
    cruiseFluctuation: "10017",
    cashAccount: "152000",
    indigoServiceTax: "261135",
    bankCharges: "413001",
    cruiseServiceTax: "261130",
  },
  bankAccounts: [emptyLinkedRow()],
  creditCardAccounts: [emptyLinkedRow()],
  expenseAccounts: [emptyLinkedRow()],
};
