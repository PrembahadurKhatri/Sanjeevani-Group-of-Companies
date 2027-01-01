// Banner photos for the inner pages, shared by the pages themselves and by
// HeroWarmup, which downloads them ahead of time so switching pages is instant.

// Phone banners (pages without one use the desktop photo on phones too).
export const mobilePageHeroImages: Record<string, string> = {
  "about-us": "/mobilehero/aboutus.webp",
  "our-story": "/mobilehero/aboutus.webp",
  businesses: "/herosection/bus.webp",
  community: "/mobilehero/community.webp",
  "mission-vision-values": "/mobilehero/missionhero.webp",
  newsroom: "/mobilehero/newss.webp",
  gallery: "/news/gallerymobile.webp",
};

export const desktopPageHeroImages: Record<string, string> = {
  "about-us": "/hero/page-about.webp",
  "our-story": "/hero/page-story.webp",
  "mission-vision-values": "/hero/page-story.webp",
  leadership: "/hero/page-team.webp",
  chairman: "/hero/page-leadership.webp",
  businesses: "/hero/page-businesses.webp",
  community: "/hero/page-community.webp",
  newsroom: "/hero/page-newsroom.webp",
  gallery: "/hero/page-gallery.webp",
  careers: "/hero/page-careers.webp",
};
