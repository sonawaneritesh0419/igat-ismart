import type { SelectLookup } from "@/shared/types";

// Ticket details: form aani API che types (doc section 6)

// Ek ol (line item)
export type TicketDetailsLine = { from: string; to: string; class: string; airline: string; flightNumber: string; date: string; stopover: string };

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type TicketDetailsFormValues = {
  passengerName: string;
  ticketNumber: string;
  pnr: string;
  airline: string;
  dateOfIssue: string;
  costCentre: string;
  fare: string;
  nonCommissionableFare: string;
  tax: string;
  airlineGst: string;
  netValue: string;
  lines: TicketDetailsLine[];
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type TicketDetailsRequest = Partial<Omit<TicketDetailsFormValues, "netValue">>;

// 201 Created
export type TicketDetailsResponse = { documentNumber: string };

export type TicketDetailsLookups = { airlines: SelectLookup; costCentres: SelectLookup };
