// Updations: form and API types (fields follow the old system screen)

// Form values: the module, then the description (what to update) from its list
export type UpdationsFormValues = {
  moduleName: string;
  description: string;
};

// Body for the backend
export type UpdationsRequest = Partial<UpdationsFormValues>;

// 201 Created
export type UpdationsResponse = { documentNumber: string };

// Complete payload printed after a successful save (ready for the future API)
export type UpdationsPayload = { operation: "CREATE"; data: UpdationsRequest };
