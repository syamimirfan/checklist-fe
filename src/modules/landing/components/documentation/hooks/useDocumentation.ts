import { useEffect, useState } from "react";
import { useApiErrorHandler } from "../../../../../app/hooks";
import { documentationLoadError } from "../constants/documentation.const";
import type { DocumentationState } from "../models/documentation.model";
import { fetchDocumentation } from "../services/documentation.service";

export function useDocumentation(): DocumentationState {
  const [state, setState] = useState<DocumentationState>({ status: "loading" });
  const handleApiError = useApiErrorHandler();

  useEffect(() => {
    // In dev, StrictMode runs this effect, cleans it up, and runs it again. `fetchDocumentation`
    // hands both runs the same single request; `ignore` makes the discarded first run drop its result.
    let ignore = false;
    fetchDocumentation()
      .then((sections) => {
        if (!ignore) setState({ status: "success", sections });
      })
      .catch((error) => {
        if (ignore) return;
        handleApiError(error);
        setState({
          status: "error",
          message: error instanceof Error ? error.message : documentationLoadError,
        });
      });
    return () => {
      ignore = true;
    };
  }, [handleApiError]);

  return state;
}
