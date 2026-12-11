// PSR reporting setup: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type PsrReportingSetupFormValues = {
  locationWise: boolean;
  manualIncludingMpds: boolean;
  automatedIncludingMpds: boolean;
  cutAndPayGsa: boolean;
  eTicketPsr: boolean;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type PsrReportingSetupRequest = Partial<PsrReportingSetupFormValues>;

// 201 Created
export type PsrReportingSetupResponse = { documentNumber: string };
