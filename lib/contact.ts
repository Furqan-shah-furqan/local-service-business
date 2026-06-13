export function digitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

export function phoneHref(phone: string): string {
  const normalized = phone.trim().replace(/[^\d+]/g, "");
  return `tel:${normalized}`;
}

export function whatsappHref(number: string, message?: string): string {
  const normalized = digitsOnly(number);
  const query = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${normalized}${query}`;
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}
