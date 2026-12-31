-- Optional phone cover image for each company page.
ALTER TABLE "Company" ADD COLUMN "bannerMobileId" UUID;

ALTER TABLE "Company" ADD CONSTRAINT "Company_bannerMobileId_fkey" FOREIGN KEY ("bannerMobileId") REFERENCES "MediaAsset"("id") ON DELETE SET NULL ON UPDATE CASCADE;
