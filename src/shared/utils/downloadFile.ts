// Server kadun aaleli file (Print, PDF, Excel) user chya computer var save karto (doc section 9).

// Content-Disposition header madhun file che nav: attachment; filename="report.pdf"
export function fileNameFromDisposition(header: string | null | undefined, fallback: string): string {
  if (!header) return fallback;
  const utf8 = /filename\*=UTF-8''([^;]+)/i.exec(header);
  if (utf8) {
    try {
      return decodeURIComponent(utf8[1].trim().replace(/"/g, ""));
    } catch {
      // chukicha encoding: khali sadha nav bagha
    }
  }
  const plain = /filename="?([^";]+)"?/i.exec(header);
  return plain ? plain[1].trim() : fallback;
}

export function downloadFile(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.style.display = "none";
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Browser la download suru karayla vel dya, mag memory mokli kara
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
