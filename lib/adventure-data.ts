export type AdventurePackage = {
  id: string;
  location: "Pattaya" | "Mount Abu";
  locationId: "pattaya" | "mount-abu";
  country: string;
  name: string;
  shortDescription: string;
  currency: "THB" | "INR";
  price: number;
  displayPrice: string;
  includes: string[];
  image: string;
  imageAlt: string;
  experienceUrl: string;
  badge?: string;
};

const pattayaUrl = "https://greedyadventures.com/destinations/pattaya/sea-view-tandem-skydive-pattaya";
const mountAbuUrl = "https://greedyadventures.com/destinations/mount-abu/mount-abu-tandem-skydiving";
const pattayaImage = "https://v2studio.greedyadventures.com/api/public/media/28e0ebaa-f816-4ee7-90bf-96f3498dd94e";
const mountAbuImage = "https://v2studio.greedyadventures.com/api/public/media/a5a2973f-250e-436b-b902-6210f75ea653";

export const destinations = [
  {
    id: "pattaya",
    name: "Pattaya",
    country: "THAILAND · GULF OF THAILAND",
    altitude: "13,000 ft",
    startingPrice: "฿9,500",
    image: pattayaImage,
    imageAlt: "Tandem skydivers in freefall in Thailand",
    experienceUrl: pattayaUrl
  },
  {
    id: "mount-abu",
    name: "Mount Abu",
    country: "INDIA · RAJASTHAN",
    altitude: "About 10,000 ft",
    startingPrice: "₹35,400",
    image: mountAbuImage,
    imageAlt: "Tandem skydivers above the Mount Abu landscape",
    experienceUrl: mountAbuUrl
  }
] as const;

export const adventurePackages: AdventurePackage[] = [
  {
    id: "pattaya-eco", location: "Pattaya", locationId: "pattaya", country: "Thailand",
    name: "ECO", shortDescription: "The standard tandem jump over the Gulf of Thailand. No video.",
    currency: "THB", price: 9500, displayPrice: "฿9,500",
    includes: ["Tandem jump from 13,000 feet", "Certificate", "Insurance"],
    image: pattayaImage, imageAlt: "Tandem skydivers leaving the aircraft in Pattaya",
    experienceUrl: pattayaUrl, badge: "First jump"
  },
  {
    id: "pattaya-deluxe", location: "Pattaya", locationId: "pattaya", country: "Thailand",
    name: "Deluxe", shortDescription: "The tandem jump with handycam video coverage.",
    currency: "THB", price: 12500, displayPrice: "฿12,500",
    includes: ["Tandem jump from 13,000 feet", "Handycam video", "Certificate", "Insurance"],
    image: pattayaImage, imageAlt: "Tandem skydivers in freefall above the coastline",
    experienceUrl: pattayaUrl, badge: "Video included"
  },
  {
    id: "pattaya-vip", location: "Pattaya", locationId: "pattaya", country: "Thailand",
    name: "VIP", shortDescription: "Handycam plus personal cameraman coverage, photos and an edited video.",
    currency: "THB", price: 14000, displayPrice: "฿14,000",
    includes: ["Tandem jump from 13,000 feet", "Handycam video", "Personal cameraman", "Photos and edited video", "Certificate", "Insurance"],
    image: pattayaImage, imageAlt: "Tandem pair in freefall over Thailand",
    experienceUrl: pattayaUrl, badge: "Most coverage"
  },
  {
    id: "pattaya-double-cameraman", location: "Pattaya", locationId: "pattaya", country: "Thailand",
    name: "Double Cameraman", shortDescription: "Two personal cameramen, handycam footage, photos and an edited video.",
    currency: "THB", price: 20000, displayPrice: "฿20,000",
    includes: ["Tandem jump from 13,000 feet", "Handycam video", "Two personal cameramen", "Photos and edited video", "Certificate", "Insurance"],
    image: pattayaImage, imageAlt: "Tandem skydivers captured in freefall",
    experienceUrl: pattayaUrl
  },
  {
    id: "mount-abu-handycam", location: "Mount Abu", locationId: "mount-abu", country: "India",
    name: "Handycam Video", shortDescription: "Tandem jump with instructor-recorded video.",
    currency: "INR", price: 35400, displayPrice: "₹35,400",
    includes: ["Safety briefing and equipment", "Tandem instructor", "Freefall, parachute descent and landing", "First-jump certificate", "Handcam video recording"],
    image: mountAbuImage, imageAlt: "Tandem skydivers above Mount Abu",
    experienceUrl: mountAbuUrl
  },
  {
    id: "mount-abu-outside-cameraman", location: "Mount Abu", locationId: "mount-abu", country: "India",
    name: "Outside Cameraman", shortDescription: "Tandem jump filmed by a separate outside cameraman.",
    currency: "INR", price: 47200, displayPrice: "₹47,200",
    includes: ["Safety briefing and equipment", "Tandem instructor", "Freefall, parachute descent and landing", "First-jump certificate", "Outside cameraman coverage"],
    image: mountAbuImage, imageAlt: "A tandem skydiving pair above the Aravalli landscape",
    experienceUrl: mountAbuUrl
  }
];

export function findPackage(packageId: string) {
  return adventurePackages.find((item) => item.id === packageId);
}
