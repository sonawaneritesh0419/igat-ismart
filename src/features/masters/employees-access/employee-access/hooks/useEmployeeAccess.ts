import { ENDPOINTS } from "@/shared/api";
import { fillFormValues, useEntryForm, useLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { MASTERS_API_MODULE } from "@/features/masters/shared";
import { employeeAccessApi } from "../api/employeeAccessApi";
import { toEmployeeAccessRequest } from "../api/employeeAccessMappers";
import { defaultValues } from "../constants/employeeAccessConstants";
import type { EmployeeAccessDetails, EmployeeAccessFormValues, EmployeeAccessResponse } from "../types/employeeAccess.types";

// Page hook (doc section 9): form, lookups aani save ekatra. Screen madhe Axios / URL nahi.
export function useEmployeeAccess() {
  const locations = useLookup("locations", ENDPOINTS.locations);
  const employees = useLookup("employees", ENDPOINTS.employees);
  const entry = useEntryForm<EmployeeAccessFormValues, EmployeeAccessResponse>({
    module: MASTERS_API_MODULE,
    defaultValues,
    documentLabel: "Employee access",
    saveRequest: (values) => employeeAccessApi.save(toEmployeeAccessRequest(values)),
    // Get details: employeeCode pathvun baki mahiti server kadun
    detailsRequest: (values) => employeeAccessApi.details(cleanParams({ employeeCode: values.employeeCode })),
    onDetails: (data, form) => {
      const details = data as EmployeeAccessDetails | null;
      fillFormValues(form, details?.values);
    },
  });
  return { entry, lookups: { locations: { options: locations.data ?? [], loading: locations.isLoading }, employees: { options: employees.data ?? [], loading: employees.isLoading } } };
}
