// Imports real notices copied from each company's own website (checked 2026-11-29).
// Safe to re-run: a notice with the same title is updated, not duplicated.
// Run: npx tsx scripts/import-real-notices.ts
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
const U = "https://ucms.edu.np/about/notices/";

const notices = [
  { company: "Nepalgunj Medical College", date: "2026-11-19", title: "Admission open for MECEE-qualified students: MBBS, BDS, B.Sc. Nursing, B.Sc. MLT & B.Sc. MIT", url: "https://www.ngmc.edu.np/news-and-events/notice/admission-open-mecee-qualified-students-mbbs-bds-b-sc-nursing-b-sc-mlt-b-sc-mit-for-admission-inquiries-contact-977-81-540403-977-9848030421", note: "For admission inquiries contact +977 81 540403 or WhatsApp +977 9848030421." },
  { company: "Nepalgunj Medical College", date: "2026-11-18", title: "Kartik 2083 dialysis patient details", url: "https://www.ngmc.edu.np/news-and-events/notice" },
  { company: "Universal Medical College", date: "2026-10-08", title: "Notice about MBBS 45th internship rotation", url: `${U}notice-about-mbbs-45th-internship-rotation/` },
  { company: "Universal Medical College", date: "2026-09-08", title: "Free dialysis patient treatment", url: `${U}free-dialysis-patient-treatment/` },
  { company: "Universal Medical College", date: "2026-09-02", title: "Vacancy announcement for Staff Nurses", url: `${U}vacancy-announcement-for-staff-nurses/` },
  { company: "Universal Medical College", date: "2026-08-07", title: "Admission open 2026", url: `${U}notice-about-admission-open-2026/` },
  { company: "Universal Medical College", date: "2026-05-25", title: "Vacancy announcement for different positions", url: `${U}vacancy-announcement-for-different-positions/` },
  { company: "Universal Medical College", date: "2026-04-15", title: "PG (MD/MS/MDS/MN/MPH) counselling and orientation", url: `${U}notice-on-pg-counseling/` },
  { company: "Universal Medical College", date: "2026-03-12", title: "Notice for vacancy announcement", url: `${U}notice-for-vacancy-announcement/` },
  { company: "Universal Medical College", date: "2026-03-10", title: "Notice on vacancy announcement", url: `${U}notice-on-vacancy-announcement/` },
];

async function main() {
  for (const n of notices) {
    const company = await prisma.company.findFirst({ where: { name: { equals: n.company, mode: "insensitive" } }, select: { id: true } });
    const body = `${n.note ? `${n.note}\n\n` : ""}Read the full notice on the official website: ${n.url}`;
    const data = { title: n.title, body, noticeDate: new Date(n.date), companyId: company?.id ?? null, status: "PUBLISHED" as const, publishedAt: new Date() };
    const existing = await prisma.notice.findFirst({ where: { title: n.title }, select: { id: true } });
    if (existing) await prisma.notice.update({ where: { id: existing.id }, data });
    else await prisma.notice.create({ data });
    console.log(`${existing ? "updated" : "created"}: ${n.title}${company ? "" : "  (company not found, saved under Sanjeevani Group)"}`);
  }
}

main().finally(() => prisma.$disconnect());
