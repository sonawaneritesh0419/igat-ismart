import { useCallback, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { ENDPOINTS, toApiError } from "@/shared/api";
import { useLookup } from "@/shared/hooks";
import type { UserProfile } from "@/shared/types";
import { applyFieldErrors } from "@/shared/utils";
import { authApi } from "../api/authApi";
import { displayNameChanged } from "../store/authSlice";
import type { ProfileFormValues } from "../types";
import { useAuthAction } from "./useAuthAction";
import { useAuthDispatch } from "./useAuth";

const emptyValues: ProfileFormValues = {
  fullName: "",
  gender: "",
  dateOfBirth: "",
  email: "",
  mobile: "",
  department: "",
  designation: "",
};

function toValues(profile: UserProfile): ProfileFormValues {
  const { employeeId: _employeeId, ...values } = profile;
  return { ...emptyValues, ...values };
}

const PROFILE_KEY = ["auth", "profile"] as const;

// My Profile: Load details, Save, and Cancel (restore the last saved details).
// Employee ID is read-only (managed by the backend). VALIDATION: Handled by the server (rules).
// No cache: Load fresh details whenever the page opens (gcTime 0); clear all cache on logout.
export function useProfile() {
  const dispatch = useAuthDispatch();
  const queryClient = useQueryClient();
  const form = useForm<ProfileFormValues>({ defaultValues: emptyValues });
  const query = useQuery({ queryKey: PROFILE_KEY, queryFn: () => authApi.profile(), gcTime: 0, retry: false });
  const profile = query.data ?? null;
  const saveAction = useAuthAction();
  const departments = useLookup("departments", ENDPOINTS.departments);

  // When server data is loaded (or updated after Save), update the form with the latest values.
  useEffect(() => {
    if (profile) form.reset(toValues(profile));
  }, [profile, form]);

  const save = form.handleSubmit(async (values) => {
    const result = await saveAction.run(() => authApi.updateProfile({ ...values, gender: values.gender as UserProfile["gender"] }));
    if (!result.ok) {
      applyFieldErrors(form.setError, result.error.fieldErrors);
      return;
    }
    queryClient.setQueryData(PROFILE_KEY, result.data);
    dispatch(displayNameChanged(result.data.fullName));
    toast.success("Profile saved.");
  });

  const cancel = useCallback(() => {
    form.reset(profile ? toValues(profile) : emptyValues);
  }, [form, profile]);

  return {
    form,
    profile,
    loading: query.isLoading,
    loadError: query.error ? toApiError(query.error) : null,
    reload: () => void query.refetch(),
    save,
    saving: saveAction.loading,
    saveError: saveAction.error,
    cancel,
    departments: departments.data ?? [],
    departmentsLoading: departments.isLoading,
  };
}
