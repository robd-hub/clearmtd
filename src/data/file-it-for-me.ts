/**
 * Facts and copy for /file-it-for-me. Prices are each firm's own published
 * figures: recheck them on the source page and update `checked` with them.
 */
export const fileItForMePath = "/file-it-for-me";
export const fileItForMeLabel = "Have someone file it for you";

const govUk = {
  agents: "https://www.gov.uk/guidance/choose-agents-for-making-tax-digital-for-income-tax",
  choosing: "https://www.gov.uk/guidance/how-to-choose-a-tax-agent",
  records: "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/create-digital-records",
  signingUp: "https://www.gov.uk/guidance/use-making-tax-digital-for-income-tax/signing-up",
  registration: "https://www.gov.uk/government/news/tax-advisers-check-if-you-need-to-register-under-new-rules",
};

export const filingPrices = [
  {
    service: "Provestor Assisted",
    who: "UK landlords",
    you: "Keep the records",
    they: "Check each update, then prepare and send the tax return",
    price: "£249 a year inc. VAT",
    note: "£199 in the first year",
    checked: "1 January 2027",
    source: "https://www.provestor.co.uk/tour/mtd",
  },
  {
    service: "Taxfix MTD Assistance",
    who: "Sole traders and landlords",
    you: "Keep the records",
    they: "Review every update and the tax return",
    price: "£24.99 a month inc. VAT",
    note: "About £300 a year",
    checked: "31 December 2026",
    source: "https://taxfix.com/en-uk/making-tax-digital/",
  },
  {
    service: "Taxfix MTD Full Support",
    who: "Sole traders and landlords",
    you: "Hand over the bookkeeping",
    they: "Do the books, every update and the tax return",
    price: "£39.99 a month inc. VAT",
    note: "About £480 a year",
    checked: "31 December 2026",
    source: "https://taxfix.com/en-uk/making-tax-digital/",
  },
  {
    service: "Provestor Done For You",
    who: "UK landlords, up to 10 properties",
    you: "Upload statements and receipts",
    they: "Keep the records, send every update and the tax return",
    price: "£499 a year inc. VAT",
    note: "£399 in the first year",
    checked: "1 January 2027",
    source: "https://www.provestor.co.uk/tour/mtd",
  },
  {
    service: "The Accountancy Partnership",
    who: "Sole traders",
    you: "Keep digital records",
    they: "Prepare and send each update, and the tax return",
    price: "From £59.50 + VAT a month",
    note: "£24.50 package plus £35 for the updates. From £714 + VAT a year",
    checked: "31 December 2026",
    source: "https://www.theaccountancy.co.uk/services/mtd-income-tax-quarterly-updates",
  },
];

export const suits = {
  yes: [
    "You already keep a tidy spreadsheet and don’t want to learn an app.",
    "You have a mix of income, such as a trade, rent and a job.",
    "You would pay a few hundred pounds a year to stop thinking about it.",
  ],
  no: [
    "You have one trade or one let and simple costs. [Free software](/free-mtd-software) may be all you need.",
    "You are happy to send the updates yourself and only want help in January. Ask for a price for the tax return alone.",
    "You don’t have to use MTD yet. [Check your start date](/deadline-checker).",
  ],
};

export const handOver = [
  {
    when: "Once, at the start",
    items: [
      "Your permission. The firm sends HMRC’s request, and you approve it by signing in to your own HMRC account.",
      "What you earn from: each trade, UK rent, rent from abroad, and any job, pension, savings or dividends.",
      "Your last tax return, so nothing is missed.",
    ],
  },
  {
    when: "Every three months",
    items: [
      "Your spreadsheet, with a date, an amount and a category on every line.",
      "Anything they ask to see behind it, such as bank statements, invoices or your letting agent’s statements.",
      "Updates are due by 7 August, 7 November, 7 February and 7 May. Ask how early they need your file.",
    ],
  },
  {
    when: "Once a year",
    items: [
      "Your other income for the tax return, such as your P60, savings interest and dividends.",
      "A check and a yes from you before they send it. It is due by 31 January.",
    ],
  },
];

export const stillYours = [
  `The figures. GOV.UK says [you stay responsible for your own tax](${govUk.choosing}), even when an agent sends the return.`,
  `Paying the bill. An agent [cannot set up a Direct Debit for you](${govUk.agents}).`,
  `Your paperwork. Keep your records for [at least 5 years after the 31 January deadline](${govUk.records}).`,
];

export const pickFirm = [
  {
    heading: "Look for a professional body",
    text: `GOV.UK warns that [anyone can call themselves a tax agent](${govUk.choosing}). Members of a professional body have their conduct reviewed, and are more likely to be insured. Search the lists from [AAT](https://www.aat.org.uk/businesses-employers/find-accountant-bookkeeper), [ACCA](https://www.accaglobal.com/uk/en/member/find-an-accountant/directory-of-member.html) or [ICAEW](https://find.icaew.com/).`,
  },
  {
    heading: "Ask if they are registered with HMRC",
    text: `People paid to deal with HMRC for clients [now have to register](${govUk.registration}). Dates are staggered, and the last window closes on 31 March 2027.`,
  },
  {
    heading: "Know which kind of agent you need",
    text: `A main agent can send your tax return. A supporting agent, often a bookkeeper, [can send the quarterly updates but not the return](${govUk.agents}). If one firm is doing everything, it needs to be your main agent.`,
  },
  {
    heading: "Get the price in writing",
    text: "Ask for one yearly price for four updates and the tax return. Talk to two or three firms before you choose.",
  },
];

export const askThem = [
  "Will you take my spreadsheet as it is, or do I have to use your software?",
  "Does the price cover all four updates and the tax return? Is VAT on top?",
  "What costs extra, such as a second trade, more properties or tidying my records?",
  "Will you sign me up for MTD, and by what date?",
  "When do you need my figures each quarter?",
  "Who will I deal with, and how do I reach them?",
  "Which professional body are you with, and are you insured?",
  "If I leave, do I get a copy of my digital records?",
];

export const fileItForMeFaqs = [
  {
    question: "Can I give my accountant a spreadsheet for MTD?",
    answer:
      "Yes. GOV.UK lists emailing a spreadsheet of digital records, so it can be imported into other software, as a valid digital link. Each line needs an amount, a date and a category. Check that the firm can import your layout.",
  },
  {
    question: "Do I still need MTD software if someone files for me?",
    answer:
      "Not always. The firm can keep the records and send everything from its own software. Some firms want you to use theirs, so ask before you agree.",
  },
  {
    question: "Should I give them my HMRC password?",
    answer:
      "No. GOV.UK says never to share your HMRC sign-in details with an agent. They send a request, and you approve it from your own account.",
  },
  {
    question: "When should I have someone in place?",
    answer:
      "If you start MTD in April 2027, you or your agent should sign you up before 6 April 2027. Your first update is then due by 7 August 2027. January is a busy month for accountants, so ask early.",
  },
  {
    question: "Does MTDbadger file for me?",
    answer:
      "No. We explain how it works and how to choose a firm. You deal with the firm directly, and we don’t ask for your details.",
  },
];

export const fileItForMeSources = [
  { label: "GOV.UK: choose agents for MTD for Income Tax", url: govUk.agents },
  { label: "GOV.UK: how to choose a tax agent", url: govUk.choosing },
  { label: "GOV.UK: create digital records", url: govUk.records },
  { label: "GOV.UK: signing up", url: govUk.signingUp },
  { label: "GOV.UK: tax advisers, check if you need to register", url: govUk.registration },
];
/** Oldest date any of the GOV.UK pages above was read. */
export const fileItForMeChecked = "27 December 2026";
