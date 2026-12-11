import { useEffect } from "react";
import { useBlocker } from "react-router";
import { MESSAGES } from "@/shared/constants";
import { ConfirmDialog } from "./ConfirmDialog";

// Asks for confirmation if the user tries to leave the page without saving changes.
// In the screen: <UnsavedChangesGuard when={form.formState.isDirty && !saving} />
export function UnsavedChangesGuard({ when }: { when: boolean }) {
  const blocker = useBlocker(
    ({ currentLocation, nextLocation }) => when && currentLocation.pathname !== nextLocation.pathname,
  );

  // Closing the browser tab / Reloading the page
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
