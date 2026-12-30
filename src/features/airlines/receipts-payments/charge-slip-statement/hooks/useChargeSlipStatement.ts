import { useState } from "react";
import { ENDPOINTS } from "@/shared/api";
import { useEntryForm, useLookup, useSearchLookup } from "@/shared/hooks";
import { cleanParams } from "@/shared/utils";
import { AIRLINES_API_MODULE } from "@/features/airlines/shared";
import { chargeSlipStatementApi } from "../api/chargeSlipStatementApi";
import { prepareChargeSlipStatementPayload, toChargeSlipStatementRequest } from "../api/chargeSlipStatementMappers";
import { defaultValues } from "../constants/chargeSlipStatementConstants";
import type {
  ChargeSlipStatementDetails,
  ChargeSlipStatementFormValues,
  ChargeSlipStatementLine,
  ChargeSlipStatementResponse,
} from "../types/chargeSlipStatement.types";
import { logChargeSlipStatementEvent, logChargeSlipStatementPayload } from "../utils/chargeSlipStatementEvents";

// Page hook: form, lookups, Get details, tagged rows and save in one place.
export function useChargeSlipStatement() {
  const airlines = useLookup("airlines", ENDPOINTS.airlines);
  const accounts = useSearchLookup("accounts", ENDPOINTS.accounts);
  const [rows, setRows] = useState<ChargeSlipStatementLine[]>([]);
  const [selected, setSelected] = useState<ChargeSlipStatementLine[]>([]);
  const selectedIds = selected.map((row) => row.id);

  const entry = useEntryForm<ChargeSlipStatementFormValues, ChargeSlipStatementResponse>({
    module: AIRLINES_API_MODULE,
    defaultValues,
    documentLabel: "Charge slip statement",
    saveRequest: (values) => logChargeSlipStatementEvent("Submit", chargeSlipStatementApi.save(toChargeSlipStatementRequest(values, selectedIds))),
    // Get details: send the filters, the server returns the charge slips
    detailsRequest: (values) =>
      logChargeSlipStatementEvent(
        "Get details",
        chargeSlipStatementApi.details(cleanParams({ batchNumber: values.batchNumber, statementNumber: values.statementNumber, creditCardAccount: values.creditCardAccount, airline: values.airline })),
      ),
    onDetails: (data) => {
      const details = data as ChargeSlipStatementDetails | null;
      setRows(details?.rows ?? []);
      setSelected([]);
    },
    // Runs only after a successful save: log the complete payload, then reset the form and the table
    afterSave: ({ form, response, values }) => {
      logChargeSlipStatementPayload(prepareChargeSlipStatementPayload(values, selectedIds), response);
      form.reset(defaultValues);
      setRows([]);
      setSelected([]);
    },
  });

  const cancel = () => {
    entry.cancel();
    setRows([]);
    setSelected([]);
  };

  return {
    entry,
    cancel,
    lookups: { airlines: { options: airlines.data ?? [], loading: airlines.isLoading }, accounts },
    rows,
    selected,
    setSelected,
  };
}
