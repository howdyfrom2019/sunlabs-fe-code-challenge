import { Items } from "~/pages/api/getItems";

export function createDropdownOptions(items: Items) {
  return Object.values(items).map((item) => ({
    label: item.name,
    value: item.ticker,
    data: item,
  }));
}

export function sortDropdownOptions(
  options: ReturnType<typeof createDropdownOptions>
) {
  return options.sort((a, b) => {
    const aHasLast = "last" in a.data && a.data.last === true;
    const bHasLast = "last" in b.data && b.data.last === true;

    if (aHasLast && !bHasLast) return 1;
    if (!aHasLast && bHasLast) return -1;
    return 0;
  });
}
