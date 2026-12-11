import { useEffect } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ENDPOINTS } from "@/shared/api";
import { FormField, FormSection } from "@/shared/components/common";
import { useLookup } from "@/shared/hooks";
import { useFinancialYears } from "../hooks/useFinancialYears";
import { useAuth, useAuthDispatch } from "../hooks/useAuth";
import { setFinancialYear, setLocation } from "../store/authSlice";

type WorkspaceValues = { financialYear: string; location: string };

// Home: Financial year and Location (wireframe "Home / module selection").
// When changed, the header and Home figures immediately update to the selected financial year / location.
export function WorkspaceSwitcher() {
  const { financialYear, location } = useAuth();
  const dispatch = useAuthDispatch();
  const years = useFinancialYears();
  const locations = useLookup("locations", ENDPOINTS.locations);
  const form = useForm<WorkspaceValues>({
    defaultValues: { financialYear: financialYear ?? "", location: location ?? "" },
  });
  const chosenYear = useWatch({ control: form.control, name: "financialYear" });
  const chosenLocation = useWatch({ control: form.control, name: "location" });

  useEffect(() => {
    if (chosenYear && chosenYear !== financialYear) dispatch(setFinancialYear(chosenYear));
  }, [chosenYear, financialYear, dispatch]);
  useEffect(() => {
    if (chosenLocation && chosenLocation !== location) dispatch(setLocation(chosenLocation));
  }, [chosenLocation, location, dispatch]);

  return (
    <FormSection title="Workspace">
      <FormField
        control={form.control}
        name="financialYear"
        label="Financial year"
        type="select"
        options={(years.data ?? []).map((year) => ({ value: year.code, label: year.label }))}
        loading={years.isLoading}
      />
      <FormField
        control={form.control}
        name="location"
        label="Location"
        type="select"
        // The location state stores the name (displayed in the header), so value = name.
        options={(locations.data ?? []).map((item) => ({ value: item.name, label: item.name }))}
        loading={locations.isLoading}
      />
    </FormSection>
  );
}
