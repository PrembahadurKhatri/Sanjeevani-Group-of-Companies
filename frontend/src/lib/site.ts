// The site's public address, used for canonical links, the sitemap and
// social-share previews. On Vercel it is the project's production domain
// (Vercel switches this to a custom domain automatically once one is added),
// so search engines index the live Vercel site even though SITE_URL there
// points at an older Render copy. Elsewhere SITE_URL is used.
export const siteOrigin = (
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  process.env.SITE_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  "https://sanjeevani.com.np"
).replace(/\/+$/, "");

export const siteName = "Sanjeevani Group of Companies";

export const siteDescription =
  "Sanjeevani Group of Companies is a Nepali business group led by Chairman C.A. Khuma Parsad Aryal, with independent companies in healthcare, medical education, schools, agriculture, construction and hydropower.";

// One line per public page, shown by Google under the page title.
export const sectionDescriptions: Record<string, string> = {
  "our-story": "How Sanjeevani Group grew from one hospital into a family of businesses across Nepal, and the milestones along the way.",
  "about-us": "About Sanjeevani Group of Companies: who we are, what we do and the values that guide our businesses across Nepal.",
  "mission-vision-values": "The mission, vision and values that guide every Sanjeevani Group company.",
  leadership: "Meet the board and leadership team of Sanjeevani Group of Companies.",
  chairman: "C.A. Khuma Parsad Aryal, Chairman of Sanjeevani Group of Companies: his story and vision for Nepal.",
  team: "The people behind Sanjeevani Group of Companies.",
  businesses: "Explore the 18 Sanjeevani Group companies in healthcare, medical colleges, schools, agriculture, construction and hydropower.",
  newsroom: "News, events, press releases and notices from Sanjeevani Group of Companies.",
  reviews: "What patients, students and partners say about Sanjeevani Group companies.",
  gallery: "Photos and videos from Sanjeevani Group hospitals, colleges, schools and projects across Nepal.",
  community: "Sanjeevani Group's community work and foundations, including the Khuma Aryal Foundation.",
  careers: "Jobs at Sanjeevani Group of Companies in Nepal: current vacancies in healthcare, medical education, schools and more. Apply online.",
  contact: "Contact Sanjeevani Group of Companies: offices, phone, email and enquiry form.",
  faq: "Answers to common questions about Sanjeevani Group of Companies.",
  "privacy-policy": "How Sanjeevani Group of Companies collects, uses and protects personal information.",
  "terms-of-use": "Terms of use for the Sanjeevani Group of Companies website.",
  accessibility: "Accessibility statement for the Sanjeevani Group of Companies website.",
  sitemap: "Every page on the Sanjeevani Group of Companies website.",
};
