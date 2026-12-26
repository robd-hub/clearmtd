/**
 * Each provider's own site icon (favicon), shown beside its name on cards and
 * profiles.
 *
 * The files are `public/provider-icons/<provider id>.webp`, 96 by 96 pixels.
 * `source` is the address the icon was taken from on 22 December 2026. To add
 * or refresh one, replace the file and its `source`. A provider with no entry
 * here shows its initials instead.
 */
export const providerIcons: Record<string, { source: string }> = {
  flonancial: { source: "https://www.flonancial.co.uk/apple-touch-icon.png" },
  "sage-sole-trader": { source: "https://www.sage.com/Areas/SageDotCom/img/favicon/apple-touch-icon.png" },
  "123-sheets": { source: "https://123sheets.com/favicon.ico" },
  vitaltax: { source: "https://vitaltax.uk/icon_180x180.8913ecae4e1d842be20d3cd8211eae00.png" },
  hammock: { source: "https://www.usehammock.com/wp-content/uploads/2023/04/favicon.jpg" },
  xero: { source: "https://www.xero.com/content/dam/xero/pilot-images/admin/icons/favicon/favicon.svg" },
  freeagent: { source: "https://www.freeagent.com/icon.svg" },
  quickbooks: { source: "https://quickbooks.intuit.com/cas/dam/IMAGE/A7mjJ5rpg/apple-touch-icon-196x196.png" },
  coconut: {
    source:
      "https://cdn.prod.website-files.com/6069af2a39978132d0155fd7/694965edc5fef9e634fda00b_!Coconut_2025_logo_RGB_Blue%20Square%20Coconut.png",
  },
  "landlord-vision": { source: "https://www.landlordvision.co.uk/assets/images-new/apple-touch-icon.77d3eca1.png" },
  provestor: { source: "https://www.provestor.co.uk/apple-touch-icon.png" },
  tide: { source: "https://www.tide.co/apple-touch-icon.png" },
  starling: { source: "https://www.starlingbank.com/apple-touch-icon.png" },
  patma: { source: "https://www.patma.co.uk/theme/img/icon/android-chrome-192x192.png" },
  "landlord-studio": {
    source:
      "https://cdn.prod.website-files.com/637ac7502ecc7e4a718a250b/637c4b6525cb8b3115fd5b0f_Favicon%20256.png",
  },
  monzo: {
    source:
      "https://static-assets.monzo.com/monzo-com/a7b2d1ebbe7f2484d90f1045143d2e7cd7099c59/_next/static/media/favicon.4c6ebc6f.svg",
  },
  "lloyds-bank": { source: "https://www.lloydsbank.com/apple-touch-icon.png" },
  anna: { source: "https://anna.money/static/icons/touch-icon-iphone-6-plus.png" },
  pandle: { source: "https://www.pandle.com/wp-content/uploads/2025/02/cropped-favicon-192x192.png" },
  "clear-books": { source: "https://www.clearbooks.co.uk/assets/images/favicons/touch-icon-ipad-retina.png" },
  "zoho-books": { source: "https://www.zoho.com/books/books-app-logo.png" },
  quickfile: { source: "https://www.quickfile.co.uk/apple-touch-icon.png" },
  taxfix: {
    source:
      "https://cdn-assets-dynamic.frontify.com/4001988/eyJhc3NldF9pZCI6OTU5MSwic2NvcGUiOiJhc3NldDp2aWV3In0:taxfix-gmbh:LbFOhx164VTX4AIstnsqHQoNr9kVfz1ZJwxEtN-u7HY?width=192&height=192",
  },
  "iris-kashflow": { source: "https://kashflow.b-cdn.net/wp-content/uploads/2019/11/kashflow-icon-2.png" },
  getground: { source: "https://www.getground.co.uk/apple-touch-icon.png" },
  // Taken on 26 December 2026.
  "my-tax-digital": { source: "https://mytaxdigital.co.uk/favicon-large.png" },
};
