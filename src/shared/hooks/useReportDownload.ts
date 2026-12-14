import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { apiClient, toApiError } from "@/shared/api";
import { MESSAGES } from "@/shared/constants";
import type { ApiModule, QueryParams } from "@/shared/types";
import { cleanParams, downloadFile, fileNameFromDisposition } from "@/shared/utils";

export type DownloadKind = "print" | "pdf" | "excel";

type DownloadRequest = {
  url: string;
  // Tableche filters aani sort (page nahi: file madhe sampurna result)
  params?: QueryParams;
  // Server ne file nav dile nahi tar
  fallbackName: string;
};

// Error aala tar Blob madhla text vachun normal message dakhavto (doc section 9)
async function messageFromBlobError(error: unknown): Promise<string> {
  const apiError = toApiError(error);
  const data = (error as { response?: { data?: unknown } })?.response?.data;
  if (data instanceof Blob) {
    try {
      const parsed = JSON.parse(await data.text()) as { message?: string; title?: string };
      if (parsed.message || parsed.title) return (parsed.message ?? parsed.title) as string;
    } catch {
      // JSON nahi: khalcha sadha message
    }
  }
  const suffix = apiError.requestId ? ` (${MESSAGES.requestIdLabel}: ${apiError.requestId})` : "";
  return apiError.message + suffix;
}

// Print, PDF, Excel downloads (doc section 9): pratyek button chi vegli loading state,
// tyach button cha dusra click ignore, file server kadun.
// Phase 14: module dila tar file tya module chya server kadun yete.
export function useReportDownload(module?: ApiModule) {
  const [running, setRunning] = useState<Record<DownloadKind, boolean>>({
    print: false,
    pdf: false,
    excel: false,
  });
  const runningRef = useRef(new Set<DownloadKind>());
  const controllers = useRef(new Map<DownloadKind, AbortController>());

  useEffect(() => {
    const active = controllers.current;
    return () => active.forEach((controller) => controller.abort());
  }, []);

  const download = useCallback(async (kind: DownloadKind, request: DownloadRequest) => {
    if (runningRef.current.has(kind)) return; // dusra click
    runningRef.current.add(kind);
    setRunning((current) => ({ ...current, [kind]: true }));
    const controller = new AbortController();
    controllers.current.set(kind, controller);

    try {
      const response = await apiClient.get<Blob | null>(request.url, {
        params: cleanParams(request.params),
        responseType: "blob",
        silent: true,
        signal: controller.signal,
        module,
      });
      const blob = response.data;
      if (response.status === 204 || !blob || blob.size === 0) {
        toast.info(MESSAGES.nothingToExport);
        return;
      }
      const header = response.headers["content-disposition"] as string | undefined;
      downloadFile(blob, fileNameFromDisposition(header, request.fallbackName));
    } catch (error) {
      if (!toApiError(error).cancelled) toast.error(await messageFromBlobError(error));
    } finally {
      runningRef.current.delete(kind);
      controllers.current.delete(kind);
      setRunning((current) => ({ ...current, [kind]: false }));
    }
  }, [module]);

  return { download, running };
}
