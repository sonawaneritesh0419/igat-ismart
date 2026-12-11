// Updations: form aani API che types (doc section 6)

// Form madhe sagla text (rakkam decimal text, date yyyy-MM-dd)
export type UpdationsFormValues = {
  moduleName: string;
  description: string;
  documentType: string;
  documentNumber: string;
};

// Backend la janari body: calculated / generated fields pathvat nahi
export type UpdationsRequest = Partial<UpdationsFormValues>;

// 201 Created
export type UpdationsResponse = { documentNumber: string };
