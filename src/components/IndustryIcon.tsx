import type { CategoryKey } from "@/content/site";

const industryIcons: Record<CategoryKey, string> = {
  fragrance: "M11 3h10v5H11z M13 8v4m6-4v4 M9 12h14a3 3 0 0 1 3 3v11a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3Z M12 18h8v5h-8z",
  fashion: "M12.5 8a3.5 3.5 0 1 1 5 3.2C16.5 11.7 16 12.5 16 14v1 M16 15 3.8 23a1.6 1.6 0 0 0 .9 3h22.6a1.6 1.6 0 0 0 .9-3Z",
  food: "M3 24h26M6 27h20M5 21a11 11 0 0 1 22 0H5ZM16 10V6m-2 0h4M10 17a7 7 0 0 1 3-3",
  realestate: "M3 28h26M6 28V9l12-5v24m0-16 8 3v13M10 12h4m-4 5h4m-4 5h4m8-3v1m0 3v1",
  sports: "M9 5h14v7a7 7 0 0 1-14 0ZM9 8H4v2q0 7 7 7M23 8h5v2q0 7-7 7M16 19v6m-5 3h10m-8-3h6",
  fintech: "M3 12 16 4l13 8H3ZM7 16v8m6-8v8m6-8v8m6-8v8M3 28h26",
};

export function IndustryIcon({ category }: { category: CategoryKey }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      <path d={industryIcons[category]} />
    </svg>
  );
}
