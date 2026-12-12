/** "+256785609370" -> "0785 609 370" (how Ugandan numbers are read locally). */
export function formatPhone(e164: string): string {
  const local = e164.replace(/^\+256/, "0");
  return local.replace(/^(\d{4})(\d{3})(\d{3})$/, "$1 $2 $3");
}

/** "+256785609370" -> "+256 785 609 370" */
export function formatPhoneIntl(e164: string): string {
  return e164.replace(/^\+256(\d{3})(\d{3})(\d{3})$/, "+256 $1 $2 $3");
}
