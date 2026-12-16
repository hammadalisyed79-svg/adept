export const briefOrigins = ["complete-packaging-sets", "perfume-bottles"] as const;
export const briefCategories = {
  sets: "Complete packaging sets",
  bottles: "Perfume bottles",
  pumps: "Pumps",
  caps: "Caps",
  collars: "Collars",
  labels: "Labels",
  cartons: "Folding cartons",
  boxes: "Rigid boxes",
} as const;
export const briefSizes = ["5", "10", "30", "50", "100"] as const;
export type BriefQuery = Record<string, string | string[] | undefined>;
type BriefCategory = (typeof briefCategories)[keyof typeof briefCategories];
export type PackagingBrief = {
  category: BriefCategory;
  quantity: string;
  unit: "pieces" | "sets";
  size: string;
  matching: string;
  sourcePage: string;
};

export function readPackagingBrief(query: BriefQuery): PackagingBrief | undefined {
  if (query.type !== "PACKAGING_COMPONENTS") return;
  const origin = briefOrigins.find((item) => item === query.briefFrom);
  if (!origin) return;
  const key = Object.keys(briefCategories).find((item) => item === query.briefCategory) as keyof typeof briefCategories | undefined;
  if (!key) return;
  const qty = typeof query.briefQuantity === "string" && /^[1-9][0-9]{0,7}$/.test(query.briefQuantity)
    ? query.briefQuantity : "";
  const size = briefSizes.find((item) => item === query.briefSize);
  return {
    category: briefCategories[key],
    quantity: qty,
    unit: key === "sets" ? "sets" : "pieces",
    size: size ? size + " mL" : "",
    matching: query.briefMode === "match"
      ? "Match existing packaging. Bottle neck or component reference is to be confirmed; technical fit must be reviewed."
      : "",
    sourcePage: "/packaging/" + origin,
  };
}
