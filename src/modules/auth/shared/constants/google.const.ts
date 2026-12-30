import type { Theme } from "../../../../shared/hooks/useTheme";
import type { GoogleButtonConfiguration } from "../models/googleIdentity.model";

// Google's script, which draws the sign-in button
export const googleScriptUrl = "https://accounts.google.com/gsi/client";

// How the button looks, apart from its theme. Google draws it, so only these options are ours to choose.
export const googleButtonLook: Omit<
  GoogleButtonConfiguration,
  "text" | "width" | "theme"
> = {
  type: "standard",
  size: "large",
  shape: "rectangular",
  logo_alignment: "left",
};

// Google's dark button on the dark page, and its standard white outline on the light page
export const googleButtonTheme: Record<Theme, GoogleButtonConfiguration["theme"]> =
  {
    light: "outline",
    dark: "filled_black",
  };

// Google only accepts a button between these widths, in pixels
export const googleButtonMinWidth = 200;
export const googleButtonMaxWidth = 400;

// Messages
export const googleScriptLoadError =
  "Couldn't load Google sign-in. Check your connection and try again.";
export const googleNotSetUpMessage = "Google sign-in isn't set up yet.";
