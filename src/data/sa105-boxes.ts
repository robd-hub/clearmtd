/**
 * The SA105 UK property box for each of HMRC's UK property quarterly update
 * categories, for the free landlord spreadsheet.
 *
 * The data lives in `sa105-boxes.json` so the spreadsheet builder
 * (`scripts/build-landlord-spreadsheet.py`) reads exactly the same mapping.
 * After changing it, re-run that script and update `checked`.
 */
import data from "./sa105-boxes.json";

export type Sa105Box = { box: string; label: string; categories: string[]; note?: string };

export const sa105: {
  checked: string;
  formYear: string;
  sources: { label: string; url: string }[];
  boxes: Sa105Box[];
} = data;

/** Where the free landlord spreadsheet is served from. */
export const landlordSpreadsheetFile = "/downloads/mtdbadger-landlord-income-expenses.xlsx";
export const landlordSpreadsheetPath = "/mtd-landlord-spreadsheet";
