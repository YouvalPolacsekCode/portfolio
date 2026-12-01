/**
 * The reference designs, tyre shop first. All are fictional businesses with placeholder
 * numbers; the caption below travels with every one of them.
 */
export const CAPTION = "Sample design generated with SiteSmith. Fictional business.";

export type Design = {
  slug: string;
  he: string;
  name: string;
  trade: string;
  town: string;
  idea: string;
  loop?: boolean;
  /** False when the full-page capture is weaker than the fold (pinned sections). */
  fullDesktop?: boolean;
};

export const DESIGNS: Design[] = [
  {
    slug: "sign-tyres",
    he: "פנצ׳ריית עזרא",
    name: "Ezra Tyres",
    trade: "Tyre shop",
    town: "Holon",
    idea: "An enamel street sign, a street that turns to night, and a neon sign switched by the opening hours.",
    loop: true,
  },
  {
    slug: "building-salon",
    he: "מספרת נוי",
    name: "Noy Salon",
    trade: "Hair salon",
    town: "Kfar Saba",
    idea: "An illustrated apartment block: every floor is a section, the lift is the menu, the salon opens onto the street.",
    loop: true,
  },
  {
    slug: "spec-auto-electric",
    he: "וולט חשמל רכב",
    name: "Volt Auto Electric",
    trade: "Car electrician",
    town: "Petah Tikva",
    idea: "An engineering drawing: callouts on a macro photo, services as a parts list, a work order stamped done.",
  },
  {
    slug: "tiles-bakery",
    he: "מאפיית זהבה",
    name: "Zehava Bakery",
    trade: "Bakery",
    town: "Hadar, Haifa",
    idea: "Painted Israeli cement tiles: the services are picture tiles, the hours sit on plain ones.",
  },
  {
    slug: "washing-machine-dial",
    he: "שלומי דהן",
    name: "Shlomi Dahan",
    trade: "Appliance technician",
    town: "Haifa",
    idea: "The page is the machine: turn the symptom dial and the amber display changes the diagnosis.",
    loop: true,
  },
  {
    slug: "widgets-pilates",
    he: "סטודיו שקד",
    name: "Studio Shaked",
    trade: "Pilates studio",
    town: "Ramat Gan",
    idea: "A phone home screen of frosted widgets: an open-now timeline, the rating, a call tile, reviews as notifications.",
    loop: true,
  },
  {
    slug: "movers-sentence",
    he: "דרור הובלות",
    name: "Dror Movers",
    trade: "Movers",
    town: "Holon",
    idea: "One handwritten sentence on cardboard, where each phrase is a box you open for proof.",
  },
  {
    slug: "craft-plumber",
    he: "יוסי מזרחי",
    name: "Yossi Mizrahi",
    trade: "Plumber",
    town: "Ramat Gan",
    idea: "A film-still hero of a brass tap and an editorial serif: calm, slow and premium.",
    fullDesktop: false,
  },
  {
    slug: "piano-score",
    he: "תמר אלון",
    name: "Tamar Alon",
    trade: "Piano teacher",
    town: "Givatayim",
    idea: "The site is a sheet of music: the facts are lyrics under real notation, and Play performs each piece.",
    loop: true,
  },
];
