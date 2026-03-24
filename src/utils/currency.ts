const brlFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatCurrencyFromCents(value: number) {
  return brlFormatter.format((value || 0) / 100);
}

export function parseCurrencyInputToCents(value: string) {
  const digits = value.replace(/\D/g, "");
  return Number(digits || "0");
}

export function formatCurrencyInput(value: string) {
  const cents = parseCurrencyInputToCents(value);
  return brlFormatter.format(cents / 100);
}
