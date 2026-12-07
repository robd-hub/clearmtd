/**
 * Short MTDbadger videos shown on the site. Files live in `public/videos/`
 * (H.264 MP4 at 720p, with a JPEG poster of the same name).
 *
 * Every video's spoken and on-screen facts must match the data files. If a
 * price, score or date in a video goes out of date, take it off the page
 * until it is re-rendered.
 */
export type SiteVideo = {
  id: string;
  /** The page the video sits on. */
  path: string;
  title: string;
  /** One sentence for search engines and the caption under the video. */
  description: string;
  width: number;
  height: number;
  /** Length in whole seconds. */
  seconds: number;
  /** ISO date the video was first published on the site. */
  uploadDate: string;
};

export const siteVideos: SiteVideo[] = [
  {
    id: "mtdbadger-explainer",
    path: "/",
    title: "Making Tax Digital in about a minute",
    description:
      "Who Making Tax Digital for Income Tax applies to, when you start, and how MTDbadger helps you choose software.",
    width: 1280,
    height: 720,
    seconds: 64,
    uploadDate: "2026-12-07",
  },
  {
    id: "when-do-i-start-mtd",
    path: "/deadline-checker",
    title: "When do I start Making Tax Digital?",
    description:
      "The three income thresholds and start dates for Making Tax Digital for Income Tax, in 30 seconds.",
    width: 720,
    height: 1280,
    seconds: 31,
    uploadDate: "2026-12-07",
  },
  {
    id: "landlord-edition",
    path: "/best-mtd-software-for-small-landlords",
    title: "Making Tax Digital for landlords with 1 to 3 properties",
    description:
      "How HMRC tests rental income, a worked example with three lets, and what small landlords actually need.",
    width: 1280,
    height: 720,
    seconds: 67,
    uploadDate: "2026-12-07",
  },
  {
    id: "can-i-keep-my-spreadsheet",
    path: "/mtd-bridging-software-for-spreadsheets",
    title: "Can I keep my spreadsheet for Making Tax Digital?",
    description:
      "How bridging software sends your quarterly updates to HMRC from the spreadsheet you already keep.",
    width: 720,
    height: 1280,
    seconds: 36,
    uploadDate: "2026-12-07",
  },
  {
    id: "free-via-your-bank",
    path: "/free-mtd-software-via-uk-banks",
    title: "Free MTD software through your business bank",
    description:
      "Which UK business bank accounts include Making Tax Digital software, and the two things to check first.",
    width: 720,
    height: 1280,
    seconds: 36,
    uploadDate: "2026-12-07",
  },
  {
    id: "for-accountants",
    path: "/embed",
    title: "A free MTD start-date checker for your website",
    description:
      "How accountants, bookkeepers and letting agents can add MTDbadger’s free start-date checker to their own site.",
    width: 720,
    height: 720,
    seconds: 21,
    uploadDate: "2026-12-07",
  },
  {
    id: "tide-vs-starling",
    path: "/compare/tide-vs-starling",
    title: "Tide or Starling for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for Tide and Starling’s free MTD tools, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 41,
    uploadDate: "2026-12-07",
  },
  {
    id: "how-the-badger-score-works",
    path: "/badger-score",
    title: "How the Badger Score works",
    description:
      "The seven things the Badger Score marks, how many points each is worth, and where the marks come from.",
    width: 1280,
    height: 720,
    seconds: 52,
    uploadDate: "2026-12-07",
  },
  {
    id: "hammock-vs-landlord-studio",
    path: "/compare/hammock-vs-landlord-studio",
    title: "Hammock or Landlord Studio for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for Hammock and Landlord Studio, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 52,
    uploadDate: "2026-12-07",
  },
  {
    id: "hammock-vs-patma",
    path: "/compare/hammock-vs-patma",
    title: "Hammock or PaTMa for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for Hammock and PaTMa, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 47,
    uploadDate: "2026-12-07",
  },
  {
    id: "freeagent-vs-coconut",
    path: "/compare/freeagent-vs-coconut",
    title: "FreeAgent or Coconut for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for FreeAgent and Coconut, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 61,
    uploadDate: "2026-12-07",
  },
  {
    id: "xero-vs-quickbooks-mtd",
    path: "/compare/xero-vs-quickbooks-mtd",
    title: "Xero or QuickBooks for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for Xero and QuickBooks, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 52,
    uploadDate: "2026-12-07",
  },
  {
    id: "landlord-vision-vs-landlord-studio",
    path: "/compare/landlord-vision-vs-landlord-studio",
    title: "Landlord Vision or Landlord Studio for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for Landlord Vision and Landlord Studio, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 54,
    uploadDate: "2026-12-07",
  },
  {
    id: "freeagent-vs-xero",
    path: "/compare/freeagent-vs-xero",
    title: "FreeAgent or Xero for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for FreeAgent and Xero, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 55,
    uploadDate: "2026-12-07",
  },
  {
    id: "patma-vs-landlord-studio",
    path: "/compare/patma-vs-landlord-studio",
    title: "PaTMa or Landlord Studio for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for PaTMa and Landlord Studio, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 52,
    uploadDate: "2026-12-07",
  },
  {
    id: "quickbooks-vs-freeagent",
    path: "/compare/quickbooks-vs-freeagent",
    title: "QuickBooks or FreeAgent for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for QuickBooks and FreeAgent, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 57,
    uploadDate: "2026-12-07",
  },
  {
    id: "hammock-vs-landlord-vision",
    path: "/compare/hammock-vs-landlord-vision",
    title: "Hammock or Landlord Vision for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for Hammock and Landlord Vision, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 48,
    uploadDate: "2026-12-07",
  },
  {
    id: "pandle-vs-quickfile",
    path: "/compare/pandle-vs-quickfile",
    title: "Pandle or QuickFile for Making Tax Digital?",
    description:
      "Price, HMRC listing and Badger Score for Pandle and QuickFile, and who each one suits.",
    width: 720,
    height: 1280,
    seconds: 53,
    uploadDate: "2026-12-07",
  },
];

export function videoForPath(path: string) {
  return siteVideos.find((video) => video.path === path);
}
