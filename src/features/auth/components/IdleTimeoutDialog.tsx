import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Button } from "@/shared/components/ui/button";
import { env } from "@/shared/config";
import { useAuth } from "../hooks/useAuth";
import { useIdleTimeout } from "../hooks/useIdleTimeout";

// Shows an idle timeout warning only when the user is logged in.
export function IdleTimeoutDialog() {
  const { isAuthenticated, signOut } = useAuth();
  const { warningOpen, secondsLeft, staySignedIn } = useIdleTimeout({
    enabled: isAuthenticated,
    idleMinutes: env.sessionIdleTimeoutMin,
    onTimeout: () => signOut("idle"),
  });

  return (
    <AlertDialog open={warningOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you still there?</AlertDialogTitle>
          <AlertDialogDescription>
            For your security you will be signed out in {secondsLeft} seconds.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <Button variant="outline" onClick={() => signOut("manual")}>
            Sign out now
          </Button>
          <Button onClick={staySignedIn}>Stay signed in</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
