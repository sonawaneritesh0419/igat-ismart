
// Notifies other tabs in the same browser when the user logs out.

const CHANNEL_NAME = "ismart-auth";

// Stores a unique ID for each browser tab to identify where the logout message came from.


const TAB_ID =
  typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random()}`;

type AuthMessage = { type: "logout"; tabId: string };

function openChannel(): BroadcastChannel | null {
  return typeof BroadcastChannel === "undefined" ? null : new BroadcastChannel(CHANNEL_NAME);
}

export function broadcastLogout() {
  const channel = openChannel();
  channel?.postMessage({ type: "logout", tabId: TAB_ID } satisfies AuthMessage);
  channel?.close();
}

// Calls onLogout when another tab logs out and removes the listener when finished.

export function listenForLogout(onLogout: () => void): () => void {
  const channel = openChannel();
  if (!channel) return () => {};
  channel.onmessage = (event: MessageEvent<AuthMessage>) => {
    if (event.data?.type === "logout" && event.data.tabId !== TAB_ID) onLogout();
  };
  return () => channel.close();
}
