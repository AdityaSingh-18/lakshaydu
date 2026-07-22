export function normalizeMobile(value: unknown): string {
  let mobile = String(value ?? "").replace(/\D/g, "");

  if (mobile.startsWith("91") && mobile.length === 12) {
    mobile = mobile.slice(2);
  }

  return mobile;
}

export function isValidIndianMobile(mobile: string): boolean {
  return /^[6-9]\d{9}$/.test(mobile);
}