// All user-facing messages are stored in one place.
// To change the language later, update only this file.

export const MESSAGES = {
  forbidden: "You do not have access to this action.",
  notFound: "Record not found.",
  validation: "Please correct the highlighted fields.",
  serverError: "Something went wrong on the server. Please try again.",
  networkError: "Cannot reach the server. Check your connection and try again.",
  timeout: "The server took too long to respond. Please try again.",
  sessionExpired: "Your session has expired. Please sign in again.",
  unknownError: "Something went wrong. Please try again.",
  requestIdLabel: "Request ID",

  // Displays the reason for logout on the Login page.
  signedOutManual: "You have signed out.",
  signedOutIdle: "You were signed out after a period of inactivity.",
  signedOutPasswordChanged: "Your password was changed. Please sign in again.",
  signedOutOtherTab: "You were signed out in another tab.",

  screenFailed: "This screen failed to load.",
  loading: "Loading…",
} as const;
