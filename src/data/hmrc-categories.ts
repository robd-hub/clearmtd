/**
 * HMRC's quarterly update categories for Making Tax Digital for Income Tax,
 * copied word for word from HMRC's quarterly update direction.
 *
 * The data lives in `hmrc-categories.json` so the spreadsheet builder
 * (`scripts/build-quarterly-template.py`) reads exactly the same lists.
 * After changing it, re-run that script and update `checked`.
 */
import data from "./hmrc-categories.json";

export type CategoryGroup = { income: string[]; expenses: string[] };

export const hmrcCategories: {
  checked: string;
  sources: { label: string; url: string }[];
  selfEmployment: CategoryGroup;
  ukProperty: CategoryGroup;
} = data;

/** Where the free spreadsheet is served from. */
export const quarterlyTemplateFile = "/downloads/mtdbadger-quarterly-totals.xlsx";
