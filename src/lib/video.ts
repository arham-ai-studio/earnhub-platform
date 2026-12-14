export const USER_SHARE_PERCENT = 50;
export const USD_PKR_ESTIMATE = 280; // estimate only, for display

export interface VideoTask {
  slug: string;
  title: string;
  description: string;
  requirements: string;
  buyerRateUsdPerHour: number; // example buyer rate, not a guarantee
}

export const videoTasks: VideoTask[] = [
  {
    slug: 'first-person-household',
    title: 'First-Person Household Chores',
    description: 'Cooking, cleaning, laundry, washing dishes and other everyday home tasks filmed from your point of view, hands visible.',
    requirements: '1080p+, steady phone (head/chest mount preferred), both hands visible, real activity, no acting, no other people without their consent.',
    buyerRateUsdPerHour: 4,
  },
  {
    slug: 'cooking-kitchen',
    title: 'Cooking & Kitchen Work',
    description: 'Real cooking from start to finish: preparing ingredients, using utensils and appliances, serving.',
    requirements: '1080p+, clear view of hands and workspace, natural light where possible, original footage only.',
    buyerRateUsdPerHour: 4,
  },
  {
    slug: 'trade-workplace',
    title: 'Trade & Workplace Tasks',
    description: 'Real work at a shop, workshop, farm or job site: repairs, tools in use, packing, stocking, cleaning.',
    requirements: '1080p+, workplace permission, no customer faces/plates/documents, no unsafe acts for the camera.',
    buyerRateUsdPerHour: 6,
  },
  {
    slug: 'everyday-activities',
    title: 'Everyday Activities Archive',
    description: 'Your own raw, unedited everyday footage archive: home, street, market, travel, nature, events you filmed yourself.',
    requirements: '1080p+, raw unedited files preferred, 5+ hours total archive is stronger for buyers, you must own the rights.',
    buyerRateUsdPerHour: 10,
  },
  {
    slug: 'driving-dashcam',
    title: 'Driving / Dashcam Footage',
    description: 'Your own driving footage: city, highway, village roads, day and night, different weather.',
    requirements: '1080p+, fixed camera, never film while holding a phone while driving, no staged dangerous driving.',
    buyerRateUsdPerHour: 4,
  },
];

export function userRateUsdPerHour(buyerRateUsdPerHour: number) {
  return Math.round(buyerRateUsdPerHour * (USER_SHARE_PERCENT / 100) * 100) / 100;
}
export function estimateRs(usd: number) {
  return Math.round(usd * USD_PKR_ESTIMATE);
}
export const buyerRateRsPerHour=(t:VideoTask)=>estimateRs(t.buyerRateUsdPerHour);
export const userRateRsPerHour=(t:VideoTask)=>estimateRs(userRateUsdPerHour(t.buyerRateUsdPerHour));
export const fmtRs=(n:number)=>'Rs. '+Math.round(n).toLocaleString('en-PK');
