// Parametric setup: form and API types (fields follow the old system screens)

// One linked account row: description + Sun code
export type LinkedAccountRow = { description: string; sunCode: string };

// Form values. The six "sections" checkboxes show or hide their own part of the form.
export type ParametricSetupFormValues = {
  sections: {
    processControl: boolean;
    accountingControls: boolean;
    sunGlCodes: boolean;
    bankAccounts: boolean;
    creditCardCompany: boolean;
    expenseAccounts: boolean;
  };
  processControl: {
    serviceTaxRegistrationNumbers: boolean;
    emails: boolean;
    initializationOfAdmAcm: boolean;
  };
  accountingControls: {
    tdsOnHandling194H: boolean;
    serviceTaxConfigurations: boolean;
    doNotReverseTdsIfCreditNoteLater: boolean;
    reverseServiceTaxOnPartRefund: boolean;
    rateOfExchangeConfigurations: boolean;
  };
  // Sun code for each fixed system account
  sunGlCodes: {
    counterVoidingAbsorption: string;
    imprestControlCashVoucher: string;
    travelImprestSale: string;
    creditorsControl: string;
    debtorsControl: string;
    chequesInHand: string;
    creditCardControl: string;
    costCentreControl: string;
    serviceTaxCounterSale: string;
    tdsHandlingAirProduct: string;
    shortAndExcessControl: string;
    incomeCargoVoiding: string;
    incentivePayableCargo: string;
    serviceTaxCargo: string;
    tdsHandlingCargoProduct: string;
    cargoControl: string;
    cruiseControl: string;
    cruiseIncome: string;
    cruiseFluctuation: string;
    cashAccount: string;
    indigoServiceTax: string;
    bankCharges: string;
    cruiseServiceTax: string;
  };
  // Dynamic rows (+ adds, delete removes)
  bankAccounts: LinkedAccountRow[];
  creditCardAccounts: LinkedAccountRow[];
  expenseAccounts: LinkedAccountRow[];
};

export type LinkedAccountsName = "bankAccounts" | "creditCardAccounts" | "expenseAccounts";

// Body for the backend: the ticked sections and only their data
export type ParametricSetupRequest = {
  sections: string[];
  processControl?: ParametricSetupFormValues["processControl"];
  accountingControls?: ParametricSetupFormValues["accountingControls"];
  sunGlCodes?: Partial<ParametricSetupFormValues["sunGlCodes"]>;
  bankAccounts?: LinkedAccountRow[];
  creditCardAccounts?: LinkedAccountRow[];
  expenseAccounts?: LinkedAccountRow[];
};

// 201 Created
export type ParametricSetupResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type ParametricSetupPayload = { operation: "UPDATE"; data: ParametricSetupRequest };
