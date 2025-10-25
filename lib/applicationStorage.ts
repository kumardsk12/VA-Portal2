const STORAGE_KEY = "va-job-application";

export type StoredApplication = {
  jobId: string;
  name: string;
  email: string;
  experience: number;
  upworkProfile?: string;
  freelanceProfile?: string;
};

export function saveApplicationDraft(payload: StoredApplication) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
}

export function readApplicationDraft(): StoredApplication | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredApplication) : null;
  } catch (error) {
    console.warn("Unable to read application draft", error);
    return null;
  }
}

export function clearApplicationDraft() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(STORAGE_KEY);
}
