// Uploads details taken from each company's official website (read 2026-11-29)
// into the database that powers the live company pages. Only facts the sites
// state are included; fields a site did not state are left untouched.
// Safe to re-run. Run: npx tsx --env-file=.env.local scripts/import-company-websites.ts
import { PrismaClient, Prisma } from "@prisma/client";

const prisma = new PrismaClient();

type Loc = { name: string; addressLine?: string; municipality?: string; district?: string; phone?: string; email?: string };
type Entry = {
  slug: string;
  data: Prisma.CompanyUpdateInput;
  primary?: Loc;
  branches?: Loc[];
};

const KK = {
  website: "https://www.kkagrogroup.com/",
  phone: "+977-01-5917126",
  email: "info@kkagrogroup.com",
  facebookUrl: "https://www.facebook.com/kkeggsnepal",
  linkedinUrl: "https://www.linkedin.com/company/105075381/",
};
const kkStory =
  "Part of KK Agro Group (Khilung Kalika Agro Group), an agro-based multi-industry business committed to sustainable agriculture and to supporting local farming communities. The group aims for a sustainable balance between environmental protection, social responsibility and profitability.\n\nThe group began in 1993, started KK Eggs in 1996 as one of the biggest egg farms in the country, and today runs five production sites with brands including KK Eggs, KK Chicks, KK Feed, KK Biogas, KK Bakes and Krishak Organic Fertilizer. Head office: 4th Floor, KD Tower, Tripureshwor-11, Kathmandu.";
const kkServices = ["KK Eggs", "KK Chicks", "KK Feed", "KK Biogas", "KK Bakes", "Krishak Organic Fertilizer"];

const entries: Entry[] = [
  {
    slug: "sanjeevani-hospital-pokhara",
    data: {
      website: "https://sanjeevanihospital.com.np",
      shortName: "Sanjeevani Hospital Pokhara",
      description: "Sanjeevani Hospital Pokhara Pvt. Ltd. — Care for All. 17 departments, one hospital.",
      fullDescription: "Sanjeevani Hospital Pokhara Pvt. Ltd. provides care across 17 departments under one roof, guided by the promise \"Care for All\". Patients can browse departments and doctors and book appointments online through the hospital's website.",
      keyFacts: [{ label: "Departments", value: "17" }, { label: "Appointments", value: "Book online" }],
    },
  },
  {
    slug: "gandaki-medical-college",
    data: {
      website: "https://gmc.edu.np/",
      shortName: "GMC",
      description: "Gandaki Medical College Teaching Hospital & Research Centre (P) Ltd.",
    },
  },
  {
    slug: "universal-medical-college",
    data: {
      website: "https://ucms.edu.np/",
      shortName: "UCMS",
      establishedYear: 1998,
      email: "info@ucms.edu.np",
      phone: "+977 71 506138",
      headquarters: "Ranigaon, Bhairahawa, Nepal",
      industry: "Medical education",
      description: "Universal College of Medical Sciences, established in 1998 in Bhairahawa and affiliated with Tribhuvan University, with a 500-bed teaching hospital.",
      fullDescription: "Established in 1998 in Bhairahawa, Universal College of Medical Sciences (UCMS) is affiliated with Tribhuvan University and recognised by the Nepal Medical Council (NMC).\n\nIts 500-bed teaching hospital gives students the opportunity to learn alongside experienced faculty and healthcare professionals from Nepal and abroad. UCMS offers undergraduate, postgraduate and specialist programmes, from MBBS and BDS to MD/MS and DM/MCh.",
      services: ["MBBS", "BDS", "B. Pharmacy", "BNS", "BPH", "BSc Nursing", "BSc MIT", "BSc MLT", "MD/MS", "MDS", "MN", "MPH", "DM/MCh"],
      facebookUrl: "https://www.facebook.com/UniversalCollegeOfMedicalSciencesTeachingHospital/",
      keyFacts: [
        { label: "Established", value: "1998" },
        { label: "Affiliation", value: "Tribhuvan University" },
        { label: "Recognised by", value: "Nepal Medical Council" },
        { label: "Teaching hospital", value: "500 beds" },
        { label: "Principal", value: "Prof. Dr. Laxmi Pathak" },
        { label: "Managing Director", value: "Khuma Parsad Aryal" },
      ],
    },
    primary: { name: "College & Teaching Hospital", addressLine: "Ranigaon", municipality: "Bhairahawa", district: "Rupandehi", phone: "+977 71 506138, 506030, 506092, 506121", email: "info@ucms.edu.np" },
    branches: [
      { name: "Corporate Office", addressLine: "Kamaladi, Ganesh Mandir", municipality: "Kathmandu", district: "Kathmandu", phone: "+977 9851216239" },
    ],
  },
  {
    slug: "nepalgunj-medical-college",
    data: {
      website: "https://www.ngmc.edu.np/",
      shortName: "NGMC",
      establishedYear: 1996,
      phone: "+977 81 540404",
      headquarters: "Das Bigha, Kohalpur-11, Banke, Nepal",
      industry: "Medical education",
      description: "Nepalgunj Medical College, established in 1996, is affiliated with Kathmandu University and teaches across its Chisapani and Kohalpur campuses.",
      fullDescription: "Nepalgunj Medical College (NGMC) was established in 1996 under an agreement with the Government of Nepal, welcoming its first batch in December 1997. Its foundation is rooted in addressing the shortage of skilled healthcare professionals in Nepal and beyond, under the motto \"Excellence in Medical Education\".\n\nNGMC is approved by the Government of Nepal and the Medical Education Commission, affiliated with Kathmandu University and the Nepal Medical Council, and listed in the World Directory of Medical Schools. Basic sciences are taught at the Chisapani Campus and clinical sciences at the Kohalpur Teaching Hospital.",
      services: ["MBBS", "BDS", "MD/MS", "B.Sc. Nursing", "B.Sc. MLT", "B.Sc. MIT"],
      facebookUrl: "https://www.facebook.com/profile.php?id=100064469928732",
      keyFacts: [
        { label: "Established", value: "1996" },
        { label: "Affiliation", value: "Kathmandu University" },
        { label: "Principal", value: "Prof. Dr. Anup Sharma" },
        { label: "Chairman", value: "Khuma Prashad Aryal" },
        { label: "Admitted students", value: "3,142" },
      ],
    },
    primary: { name: "Kohalpur Teaching Hospital (Clinical Science)", addressLine: "Das Bigha", municipality: "Kohalpur-11", district: "Banke", phone: "+977 81 540404 / 540405 / 540406" },
    branches: [
      { name: "Chisapani Campus (Basic Science)", district: "Banke", phone: "+977 81 401002" },
      { name: "Admission Office", district: "Banke", phone: "+977 81 540403" },
    ],
  },
  {
    slug: "mount-everest-school",
    data: {
      website: "https://mounteschool.edu.np/",
      email: "mteverestpreschool@gmail.com",
      phone: "061-565010 / 565012",
      headquarters: "Taal Chowk, Pokhara Metropolitan City-27, Kaski, Nepal",
      industry: "School education",
      description: "Mount Everest Pre School, the first pre-school in Pokhara to follow the International Early Years Curriculum (IEYC).",
      fullDescription: "Mount Everest Pre School is the pre-school wing of Mount Everest Boarding School, established in 2042 BS. It is the first pre-school in Pokhara to follow the International Early Years Curriculum (IEYC) from Fieldwork Education, UK, offering value-based fundamental education for children aged 2.5 to 9 years.\n\nThe school is located at Dandakonaak on the Prithvi Highway, about 300 metres north of Taal Chowk, and is open 9am to 5pm.",
      services: ["Pre Foundation", "Foundation", "Prep I", "Prep II", "Grade I", "Grade II", "Grade III", "Grade IV", "Visual & performing arts", "Martial arts", "Shuttle service"],
      facebookUrl: "https://www.facebook.com/Mount-Everest-Pre-School-102946797900273/",
      youtubeUrl: "https://www.youtube.com/channel/UCvMtrKz3pi2rikm1huCRXKA/",
      keyFacts: [
        { label: "Curriculum", value: "IEYC (Fieldwork Education, UK)" },
        { label: "Ages", value: "2.5 to 9 years" },
        { label: "Opening hours", value: "9am – 5pm" },
      ],
    },
    primary: { name: "Main campus", addressLine: "Taal Chowk", municipality: "Pokhara-27", district: "Kaski", phone: "061-565010 / 565012", email: "mteverestpreschool@gmail.com" },
  },
  {
    slug: "sanjeevani-institute-of-advance-science-and-teaching-hospital",
    data: {
      website: "https://siasth.com.np/",
      shortName: "Sanjeevani Teaching Hospital",
      email: "info@siasth.com.np",
      phone: "+977-82-591101",
      headquarters: "Bhanupur, Bargduwa, Ghorahi-3, Dang, Lumbini, Nepal",
      industry: "Healthcare · Medical education",
      description: "Sanjeevani Institute of Advanced Studies & Teaching Hospital, a 300-bed multispecialty teaching hospital in Ghorahi, Dang.",
      fullDescription: "Sanjeevani Institute of Advanced Studies & Teaching Hospital Pvt. Ltd. is a state-of-the-art healthcare institution established with the vision of transforming healthcare delivery in Western Nepal. Developed with an investment exceeding NPR 4 billion, the 300-bed multispecialty hospital serves Dang, Lumbini Province and the Western and Far-Western regions of Nepal, and is expanding to 500 beds.\n\nIts mission extends beyond healthcare: it is committed to developing a centre of excellence in medical education, clinical research and advanced patient care, with a medical college planned to train future healthcare professionals. Advanced Healthcare. Compassionate Care. Academic Excellence.",
      services: ["Neurology & Neurosurgery", "Cardiology & heart surgery", "Orthopedics & trauma", "General & laparoscopic surgery", "Obstetrics & gynaecology", "Paediatrics", "ENT, head & neck surgery", "Urology", "Dermatology", "Dental", "Radiology & imaging", "Laboratory", "Endoscopy", "ICU, NICU, PICU & HDU", "24/7 emergency & trauma"],
      facebookUrl: "https://www.facebook.com/sanjeevani.dang/",
      keyFacts: [
        { label: "Beds", value: "300 (expanding to 500)" },
        { label: "Investment", value: "Over NPR 4 billion" },
        { label: "Specialist doctors", value: "21" },
        { label: "Emergency", value: "24/7" },
      ],
    },
    primary: { name: "Teaching Hospital", addressLine: "Bhanupur, Bargduwa", municipality: "Ghorahi-3", district: "Dang", phone: "082-591101 to 591105 · Call centre +977-9809065255", email: "info@siasth.com.np" },
  },
  { slug: "khilung-kalika-agro", data: { ...KK, description: "Khilung Kalika Agro Farm Pvt. Ltd., part of KK Agro Group.", fullDescription: kkStory, services: kkServices }, primary: { name: "Farm", addressLine: "Bheerkot-7", district: "Syangja" } },
  { slug: "janakpur-agro", data: { ...KK, description: "Janakpur Agro Farm Limited, part of KK Agro Group.", fullDescription: kkStory, services: kkServices }, primary: { name: "Farm", addressLine: "DhanushaDham-09, Dharapani", district: "Dhanusha" } },
  { slug: "om-agro", data: { ...KK, description: "Om Agro Pvt. Ltd., part of KK Agro Group.", fullDescription: kkStory, services: kkServices }, primary: { name: "Farm", addressLine: "Hetauda-19, Newarpani", district: "Makwanpur" } },
  { slug: "khilung-kalika-marketing", data: { ...KK, description: "Khilung Kalika Marketing Pvt. Ltd., part of KK Agro Group.", fullDescription: kkStory, services: kkServices }, primary: { name: "Office", addressLine: "Suryabinayak-02, Balkot", district: "Bhaktapur" } },
  { slug: "khilung-kalika-foods", data: { ...KK, description: "Khilung Kalika Foods Pvt. Ltd., part of KK Agro Group.", fullDescription: kkStory, services: kkServices }, primary: { name: "Office", addressLine: "Arghau-27", municipality: "Pokhara", district: "Kaski" } },
];

async function upsertLocation(companyId: string, loc: Loc, isPrimary: boolean) {
  const data = { ...loc, country: "Nepal", isPrimary };
  const existing = isPrimary
    ? await prisma.location.findFirst({ where: { companyId, isPrimary: true } })
    : await prisma.location.findFirst({ where: { companyId, name: loc.name } });
  if (existing) await prisma.location.update({ where: { id: existing.id }, data });
  else await prisma.location.create({ data: { ...data, companyId } });
}

async function main() {
  for (const e of entries) {
    const company = await prisma.company.findUnique({ where: { slug: e.slug }, select: { id: true } });
    if (!company) { console.log(`skipped (not in database): ${e.slug}`); continue; }
    await prisma.company.update({ where: { id: company.id }, data: e.data });
    if (e.primary) await upsertLocation(company.id, e.primary, true);
    for (const b of e.branches ?? []) await upsertLocation(company.id, b, false);
    console.log(`updated: ${e.slug}`);
  }
}

main().finally(() => prisma.$disconnect());
