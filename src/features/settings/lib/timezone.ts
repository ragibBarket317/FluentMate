export function isValidTimeZone(timeZone: string): boolean {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone });
    return true;
  } catch {
    return false;
  }
}

export function getTimeZoneList(): string[] {
  return Intl.supportedValuesOf("timeZone");
}
