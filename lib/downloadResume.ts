import { RESUME_URL } from "./site";

export function downloadResume() {
  const link = document.createElement("a");
  link.href = RESUME_URL;
  link.download = RESUME_URL.slice(1);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
