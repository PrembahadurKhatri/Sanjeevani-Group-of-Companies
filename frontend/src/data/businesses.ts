export type BusinessCategory =
  | "healthcare"
  | "education"
  | "agriculture"
  | "other";

export type BusinessGroup =
  | "healthcare"
  | "medical-colleges"
  | "education"
  | "agriculture"
  | "infrastructure"
  | "business-services";

export const businessGroups: {
  label: string;
  value: BusinessGroup;
  detail: string;
  matches: (business: Business) => boolean;
}[] = [
  {
    label: "Healthcare",
    value: "healthcare",
    detail: "Hospitals and clinical care",
    matches: (business) => business.category === "healthcare",
  },
  {
    label: "Medical colleges",
    value: "medical-colleges",
    detail: "Higher medical education",
    matches: (business) => business.name.toLowerCase().includes("medical college"),
  },
  {
    label: "Education",
    value: "education",
    detail: "Schools and learning",
    matches: (business) => business.category === "education" && !business.name.toLowerCase().includes("medical college"),
  },
  {
    label: "Agriculture & food",
    value: "agriculture",
    detail: "Agriculture, feed and food",
    matches: (business) => business.category === "agriculture",
  },
  {
    label: "Infrastructure",
    value: "infrastructure",
    detail: "Construction and hydropower",
    matches: (business) => ["construction", "hydropower"].includes(business.sector.toLowerCase()),
  },
  {
    label: "Business services",
    value: "business-services",
    detail: "Suppliers, development and marketing",
    matches: (business) => ["suppliers", "development", "marketing"].includes(business.sector.toLowerCase()),
  },
];

export type Business = {
  _id: string;
  name: string;
  category: BusinessCategory;
  sector: string;
  description: string;
  website: string;
  location: string;
  published: boolean;
  order: number;
};

const directory: {
  name: string;
  category: BusinessCategory;
  sector: string;
  location: string;
  website?: string;
  description?: string;
}[] = [
  { name: "Sanjeevani Hospital, Pokhara", category: "healthcare", sector: "Healthcare", location: "Pokhara, Nepal", website: "https://sanjeevanihospital.com.np", description: "Sanjeevani Hospital Pokhara Pvt. Ltd. — Care for All. 17 departments, one hospital, with online appointment booking." },
  { name: "Sanjeevani Hospital, Nepalgunj", category: "healthcare", sector: "Healthcare", location: "Nepalgunj, Nepal" },
  { name: "Nepalgunj Medical College", category: "education", sector: "Healthcare · Education", location: "Kohalpur, Banke, Nepal", website: "https://www.ngmc.edu.np/", description: "Established in 1996 and affiliated with Kathmandu University, Nepalgunj Medical College offers MBBS, BDS, MD/MS, nursing and allied health programmes across its Chisapani (basic science) and Kohalpur Teaching Hospital (clinical science) campuses." },
  { name: "Universal Medical College", category: "education", sector: "Healthcare · Education", location: "Bhairahawa, Rupandehi, Nepal", website: "https://ucms.edu.np/", description: "Universal College of Medical Sciences (UCMS), established in 1998 in Bhairahawa, is affiliated with Tribhuvan University and recognised by the Nepal Medical Council, with a 500-bed teaching hospital and programmes from MBBS and BDS to MD/MS and DM/MCh." },
  { name: "Gandaki Medical College", category: "education", sector: "Healthcare · Education", location: "", website: "https://gmc.edu.np/", description: "Gandaki Medical College Teaching Hospital & Research Centre (P) Ltd." },
  { name: "Sanjeevani Institute of Advance Science and Teaching Hospital", category: "healthcare", sector: "Healthcare · Education", location: "Ghorahi-3, Dang, Nepal", website: "https://siasth.com.np/", description: "A 300-bed multispecialty teaching hospital in Ghorahi, Dang, serving Lumbini Province and Western Nepal, expanding to 500 beds." },
  { name: "Khilung Kalika Suppliers", category: "other", sector: "Suppliers", location: "" },
  { name: "Khilung Kalika Construction", category: "other", sector: "Construction", location: "" },
  { name: "Sanjeevani Developers", category: "other", sector: "Development", location: "" },
  { name: "Everest Education Foundation", category: "education", sector: "Education", location: "" },
  { name: "Laughing Budha Hydro Power", category: "other", sector: "Hydropower", location: "" },
  { name: "Om Agro", category: "agriculture", sector: "Agriculture", location: "Hetauda-19, Newarpani, Makwanpur", website: "https://www.kkagrogroup.com/" },
  { name: "Janakpur Agro", category: "agriculture", sector: "Agriculture", location: "DhanushaDham-09, Dharapani", website: "https://www.kkagrogroup.com/" },
  { name: "Khilung Kalika Agro", category: "agriculture", sector: "Agriculture", location: "Bheerkot-7, Syangja", website: "https://www.kkagrogroup.com/", description: "Part of KK Agro Group, an agro-based multi-industry business committed to sustainable agriculture and supporting local farming communities. Brands include KK Eggs, KK Chicks, KK Feed, KK Biogas, KK Bakes and Krishak Organic Fertilizer." },
  { name: "Khilung Kalika Feeders", category: "agriculture", sector: "Agriculture", location: "" },
  { name: "Khilung Kalika Foods", category: "agriculture", sector: "Food", location: "Arghau-27, Pokhara, Kaski", website: "https://www.kkagrogroup.com/" },
  { name: "Khilung Kalika Marketing", category: "other", sector: "Marketing", location: "Suryabinayak-02, Balkot, Bhaktapur", website: "https://www.kkagrogroup.com/" },
  { name: "Mount Everest School", category: "education", sector: "Education", location: "Taal Chowk, Pokhara-27, Kaski, Nepal", website: "https://mounteschool.edu.np/", description: "Mount Everest Pre School, the pre-school wing of Mount Everest Boarding School (established 2042 BS), is the first pre-school in Pokhara to follow the International Early Years Curriculum (IEYC) from Fieldwork Education, UK, for children aged 2.5 to 9 years (Pre Foundation to Grade IV)." },
];

export const businesses: Business[] = directory.map((business, order) => ({
  ...business,
  _id: String(order + 1),
  description: business.description ?? "Part of the Sanjeevani Group family of businesses.",
  website: business.website ?? "",
  published: true,
  order,
}));
