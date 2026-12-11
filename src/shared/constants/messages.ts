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

  // Lists, reports, downloads (doc section 15)
  noRecords: "No records found.",
  chooseFilters: "Choose filters and press Show.",
  nothingToExport: "Nothing to export.",
  loadFailed: "The data could not be loaded.",
  savedSuccessfully: "Saved successfully.",

  // Confirmations
  confirmTitle: "Are you sure?",
  discardTitle: "Discard changes?",
  discardMessage: "You have unsaved changes. If you continue, they will be lost.",
  leaveTitle: "Leave this page?",
  leaveMessage: "You have unsaved changes. If you leave, they will be lost.",
  loading: "Loading…",
} as const;
