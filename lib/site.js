const env = (key, fallback = "") => process.env[key]?.trim() || fallback;

export const site = {
  name: env("BUSINESS_NAME", "Iron Arena"),
  url: env("SITE_URL", "http://localhost:3000").replace(/\/$/, ""),
  city: env("BUSINESS_CITY", "Hyderabad"),
  region: env("BUSINESS_REGION", "Telangana"),
  address: env("BUSINESS_ADDRESS"),
  phone: env("BUSINESS_PHONE"),
  email: env("BUSINESS_EMAIL"),
  whatsapp: env("WHATSAPP_NUMBER").replace(/\D/g, ""),
  mapsEmbed: env("MAPS_EMBED_URL"),
  socials: [
    ["Instagram", env("INSTAGRAM_URL", "https://www.instagram.com/")],
    ["Facebook", env("FACEBOOK_URL", "https://www.facebook.com/")],
    ["YouTube", env("YOUTUBE_URL", "https://www.youtube.com/")],
  ],
  hours: [
    ["Monday – Friday", "5:00 AM – 10:30 PM", "05:00", "22:30", ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]],
    ["Saturday", "6:00 AM – 9:00 PM", "06:00", "21:00", ["Saturday"]],
    ["Sunday", "7:00 AM – 1:00 PM", "07:00", "13:00", ["Sunday"]],
  ],
};

export function whatsappLink(message = `Hi ${site.name}, I would like to know more.`) {
  // With no number configured, send visitors to the enquiry form instead of a dead link.
  if (!site.whatsapp) return "/contact#enquiry";
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
