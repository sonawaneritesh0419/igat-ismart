import type { SelectLookup } from "@/shared/types";

// Employee access: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type EmployeeAccessFormValues = {
  employeeCode: string;
  employeeName: string;
  designation: string;
  location: string;
  reportingTo: string;
  email: string;
  backLogDays: string;
  airlinesAccess: boolean;
  cargoAccess: boolean;
  featurePermissions: string[];
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type EmployeeAccessRequest = Partial<EmployeeAccessFormValues>;

// 201 Created
export type EmployeeAccessResponse = { documentNumber: string };

// "Get details" cha response
export type EmployeeAccessDetails = { values?: Partial<EmployeeAccessFormValues> };

export type EmployeeAccessLookups = { locations: SelectLookup; employees: SelectLookup };
