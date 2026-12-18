// Web fallback: native reminders are not supported in web environments.
import type { Profile } from "./types";
export const supportsNativeReminders = false;
export async function applyReminders(
  _profile: Profile,
  _prompt = false,
): Promise<void> {
  return;
}
export async function cancelReminders(): Promise<void> {
  return;
}
export async function sendTest(_profile: Profile): Promise<void> {
  throw new Error("nativeOnly");
}
