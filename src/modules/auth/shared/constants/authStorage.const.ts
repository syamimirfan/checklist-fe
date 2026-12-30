/* The key the session is saved under, in `localStorage` or `sessionStorage` */
export const storedSessionKey = "checklist-auth-session";

// Written to the console when the browser's storage can't be used. The app carries on without it.
export const readSessionWarning =
  "Couldn't read the saved session, so you're treated as signed out.";
export const saveSessionWarning =
  "Couldn't save the session, so it won't survive a page refresh.";
export const clearSessionWarning =
  "Couldn't clear the saved session from the browser's storage.";
