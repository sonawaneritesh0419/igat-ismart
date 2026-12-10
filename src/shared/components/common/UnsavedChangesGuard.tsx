import { useEffect } from "react";
import { useBlocker } from "react-router";
import { MESSAGES } from "@/shared/constants";
import { ConfirmDialog } from "./ConfirmDialog";

// Badal save na karta page sodla tar vicharto (doc section 10, Forms).
// Screen madhe: <UnsavedChangesGuard when={form.formState.isDirty && !saving} />
export function UnsavedChangesGuard({ when }: { when: boolean }) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => when && currentLocation.pathname !== nextLocation.pathname,
  );

  // Browser tab band karne / reload
  useEffect(() => {
    if (!when) return;
    const onBeforeUnload = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [when]);

  return (
    <ConfirmDialog
      open={blocker.state === "blocked"}
      title={MESSAGES.leaveTitle}
      message={MESSAGES.leaveMessage}
      confirmLabel="Leave"
      cancelLabel="Stay"
      onConfirm={() => blocker.proceed?.()}
      onCancel={() => blocker.reset?.()}
    />
  );
}
