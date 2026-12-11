import { pageMetaFromRoute } from "@/shared/components/common";
import { ALL_PERMISSIONS } from "@/shared/constants";
import type { EmployeeAccessFormValues } from "../types/employeeAccess.types";

export const ROUTE_ID = "masters.employee-access";

export const pageMeta = pageMetaFromRoute(ROUTE_ID, "Maintain the employee access master data.");

export const FORM_ID = "employee-access-form";

export const PERMISSION_OPTIONS = ALL_PERMISSIONS.map((permission) => ({ value: permission, label: permission }));

export const defaultValues: EmployeeAccessFormValues = {
  employeeCode: "",
  employeeName: "",
  designation: "",
  location: "",
  reportingTo: "",
  email: "",
  backLogDays: "",
  airlinesAccess: false,
  cargoAccess: false,
  featurePermissions: [],
};
