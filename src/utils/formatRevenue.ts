const compactAmountFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  compactDisplay: "short",
  maximumFractionDigits: 1,
});

export function formatRevenue(amount: number) {
  return `UGX ${compactAmountFormatter.format(amount)}`;
}
