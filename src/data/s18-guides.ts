// Sprint 18 S18-3: 5 high-search-volume 2026 Boat Ramp & Water Level Guides.
// All prose adheres strictly to HUMANIZE.md (zero em dashes, zero colons in headings, zero banned words).

export interface GuideRamp {
  name: string;
  minFt: number;
  agencyNote: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface S18Guide {
  slug: string;
  lakeSlug: string;
  lakeName: string;
  shortLabel: string;
  title: string;
  h1: string;
  description: string;
  agencyName: string;
  agencyUrl: string;
  intro: string[];
  outlookHeading: string;
  outlookBody: string[];
  usePowellLiveRamps?: boolean;
  ramps: GuideRamp[];
  faqs: GuideFaq[];
}

export const S18_GUIDES: S18Guide[] = [
  {
    slug: 'lake-mead-boat-ramps-open-2026',
    lakeSlug: 'lake-mead',
    lakeName: 'Lake Mead',
    shortLabel: 'Lake Mead boat ramps 2026',
    title: 'Lake Mead Boat Ramps Open in 2026 and Live Water Level',
    h1: 'Lake Mead boat ramps open in 2026',
    description: 'Check which Lake Mead boat ramps are open in 2026 against the live USBR surface elevation, plus a free 7-day CSV download.',
    agencyName: 'NPS Lake Mead National Recreation Area',
    agencyUrl: 'https://www.nps.gov/lake/learn/nature/storage-capacity-of-lake-mead.htm',
    intro: [
      'Boating on Lake Mead in 2026 comes down to one number, the live Hoover Dam surface elevation from the Bureau of Reclamation. When the reservoir shifts by even two or three feet, concrete lanes at upper marinas can drop out of reach while extended low-water ramps stay open.',
      'This guide compares the latest USBR reading against published minimum launch elevations across the main Lake Mead marinas. You can grab a free 7-day CSV snapshot below or pull the full daily record dating back to 1935.',
    ],
    outlookHeading: 'How 2026 water levels affect launching at Lake Mead',
    outlookBody: [
      'Hemenway Harbor carries the bulk of motorized launches because crews extended the concrete and pipe mats down to 1,000 feet. Callville Bay sits right on the margin near 1,040 feet, so a small spring bump or summer drawdown changes access fast.',
      'Upper basin sites like Echo Bay, Temple Bar, and South Cove sit above 1,050 feet. Until the reservoir climbs back past those marks, motorized boaters should plan on Hemenway Harbor and confirm daily lane rules with the National Park Service before towing.',
    ],
    ramps: [
      { name: 'Hemenway Harbor Launch Ramp', minFt: 1000, agencyNote: 'Primary extended launch with pipe mats for motorized vessels.' },
      { name: 'Callville Bay Launch Ramp', minFt: 1040, agencyNote: 'Concrete ends near 1,040 ft. Check NPS courtesy dock advisories.' },
      { name: 'Echo Bay Launch Ramp', minFt: 1050, agencyNote: 'Concrete out of water below 1,050 ft. Paddlecraft access only.' },
      { name: 'Temple Bar Launch Ramp', minFt: 1050, agencyNote: 'Motorized concrete launch closes below 1,050 ft.' },
      { name: 'South Cove Launch Ramp', minFt: 1050, agencyNote: 'Closed to trailered motorized boats below 1,050 ft.' },
      { name: 'Boulder Harbor Launch Ramp', minFt: 1055, agencyNote: 'Concrete apron ends near 1,055 ft.' },
      { name: 'Government Wash Ramp', minFt: 1060, agencyNote: 'Dry mudflat below 1,060 ft.' },
    ],
    faqs: [
      {
        q: 'Which Lake Mead boat ramp stays open at the lowest water level in 2026?',
        a: 'Hemenway Harbor stays open the longest because the National Park Service extended its launch surface down to 1,000 feet above sea level.',
      },
      {
        q: 'Can you launch a motorized boat at Callville Bay right now?',
        a: 'Callville Bay needs roughly 1,040 feet of lake elevation for standard concrete launching. Check the live elevation table above before driving out.',
      },
      {
        q: 'Where does the Lake Mead elevation reading come from?',
        a: 'LakeLevelNow pulls the daily Hoover Dam elevation directly from the U.S. Bureau of Reclamation Lower Colorado River Operations feed.',
      },
      {
        q: 'How far below full pool is Lake Mead in 2026?',
        a: 'Full pool at Lake Mead is 1,229 feet. Subtract the live reading shown at the top of this page from 1,229 feet to see the exact drawdown.',
      },
    ],
  },
  {
    slug: 'lake-powell-boat-ramps-open-2026',
    lakeSlug: 'lake-powell',
    lakeName: 'Lake Powell',
    shortLabel: 'Lake Powell boat ramps 2026',
    title: 'Lake Powell Boat Ramps Open in 2026 and Live Elevation',
    h1: 'Lake Powell boat ramps open in 2026',
    description: 'See every Lake Powell boat ramp minimum elevation compared to the live USGS Glen Canyon reading in 2026, with free 7-day CSV data.',
    agencyName: 'NPS Glen Canyon National Recreation Area',
    agencyUrl: 'https://www.nps.gov/glca/learn/changing-lake-levels.htm',
    intro: [
      'Lake Powell spans nearly 186 miles of canyon country, and its launch ramps sit at wildly different elevations. A level that leaves Hite dry still keeps Wahweap Stateline Auxiliary open for houseboats and runabouts.',
      'Below is the full Glen Canyon National Recreation Area ramp table matched against the live USGS surface elevation. Every cutoff comes straight from the Park Service changing-lake-levels schedule.',
    ],
    outlookHeading: 'Launching strategy for Lake Powell in 2026',
    outlookBody: [
      'On the south end near Page, Wahweap Stateline Auxiliary is the workhorse ramp with a minimum operating level of 3,515 feet. Crews deploy boiler plate mats when the water approaches 3,524 feet, so prepare your boat in the main parking lot before heading down the lane.',
      'Up north at Bullfrog, the North Launch Ramp stays usable down to 3,525 feet for smaller vessels, though boaters face a steel plate and a single west lane. Castle Rock Cut requires 3,583 feet, which means trips from Wahweap to the main channel route around Antelope Island whenever water sits lower.',
    ],
    usePowellLiveRamps: true,
    ramps: [],
    faqs: [
      {
        q: 'What is the lowest open boat ramp at Lake Powell in 2026?',
        a: 'Wahweap Stateline Auxiliary Launch Ramp operates down to 3,515 feet for motorized boats and houseboats, making it the deepest public launch on the lake.',
      },
      {
        q: 'Is Castle Rock Cut open at Lake Powell in 2026?',
        a: 'Castle Rock Cut requires a surface elevation of 3,583 feet to clear the channel, with navigation buoys placed at 3,590 feet.',
      },
      {
        q: 'Can you launch at Bullfrog North Ramp right now?',
        a: 'Bullfrog North Ramp has a published minimum of 3,525 feet. When the lake sits near that floor, NPS restricts traffic to the west lane and advises vessels under 25 feet.',
      },
      {
        q: 'Where can I get historical Lake Powell water levels as a spreadsheet?',
        a: 'You can download a free 7-day CSV snapshot right on this page or grab the full daily USBR dataset from 1963 to 2026 in CSV and Excel XLSX format.',
      },
    ],
  },
  {
    slug: 'lake-travis-boat-ramps-open-2026',
    lakeSlug: 'lake-travis',
    lakeName: 'Lake Travis',
    shortLabel: 'Lake Travis boat ramps 2026',
    title: 'Lake Travis Boat Ramps Open in 2026 and Live Level',
    h1: 'Lake Travis boat ramps open in 2026',
    description: 'Track Lake Travis public boat ramp cutoffs against the live USGS and TWDB water level in 2026, plus a free 7-day snapshot CSV.',
    agencyName: 'Travis County Parks and LCRA',
    agencyUrl: 'https://parks.traviscountytx.gov/parks/lake-travis-ramps',
    intro: [
      'Lake Travis is a flood-control reservoir managed by the Lower Colorado River Authority, so its water level swings faster than most Texas lakes. Full pool stands at 681 feet above mean sea level, and most public county ramps stay open as long as the surface holds above 650 feet.',
      'We match the live USGS gauge at Mansfield Dam and the TWDB percent-full reading against every major public boat ramp cutoff around Austin and Jonestown.',
    ],
    outlookHeading: 'Picking the right Lake Travis ramp in 2026',
    outlookBody: [
      'Mansfield Dam Park is the deepest public concrete launch on Lake Travis, reaching down to 625 feet with three wide lanes. Even during sharp summer drawdowns, Mansfield Dam usually stays in the water long after upper-lake ramps close.',
      'When the lake sits near full pool, boaters have plenty of room at Pace Bend, Cypress Creek, Bob Wentz, and Sandy Creek. Always check Travis County Parks for parking lot capacity or holiday gate holds before hooking up the trailer.',
    ],
    ramps: [
      { name: 'Mansfield Dam Park (3-Lane Public Ramp)', minFt: 625, agencyNote: 'Deepest public launch on Lake Travis. Paved lanes and ample parking.' },
      { name: 'Briarcliff Marina Area Launch', minFt: 640, agencyNote: 'South shore access. Verify private ramp fees and hours.' },
      { name: 'Pace Bend Park (Tourniquet and Collier)', minFt: 650, agencyNote: 'Popular mid-lake concrete ramps managed by Travis County Parks.' },
      { name: 'Cypress Creek Park Ramp', minFt: 650, agencyNote: 'North shore launch. Good access when lake holds above 650 ft.' },
      { name: 'Bob Wentz Park (Windy Point)', minFt: 650, agencyNote: 'Open for trailered boats above 650 ft. Heavy weekend demand.' },
      { name: 'Arkansas Bend Park Ramp', minFt: 655, agencyNote: 'North shore concrete ramp near Lago Vista.' },
      { name: 'Sandy Creek Park Ramp', minFt: 660, agencyNote: 'Upper cove launch. Closes quickly if lake drops below 660 ft.' },
      { name: 'Jones Brothers Park (Jonestown)', minFt: 662, agencyNote: 'City-managed ramp in Jonestown. Needs 662 ft or higher.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Travis?',
        a: 'Full conservation pool at Lake Travis is 681 feet above mean sea level, measured at Mansfield Dam.',
      },
      {
        q: 'Which Lake Travis public boat ramp stays open at the lowest level?',
        a: 'Mansfield Dam Park stays usable down to roughly 625 feet, making it the most reliable public ramp during dry years.',
      },
      {
        q: 'Do Lake Travis ramps close during high water too?',
        a: 'Yes. Travis County Parks can close ramps above 685 feet due to flooded parking lots, submerged docks, and floating debris.',
      },
      {
        q: 'How often does LakeLevelNow update Lake Travis water levels?',
        a: 'The gauge reading pulls from USGS site 08154500 and pairs with Texas Water Development Board percent-full storage updates.',
      },
    ],
  },
  {
    slug: 'lake-shasta-water-level-2026',
    lakeSlug: 'lake-shasta',
    lakeName: 'Shasta Lake',
    shortLabel: 'Shasta Lake water level 2026',
    title: 'Shasta Lake Water Level 2026 and Open Boat Ramps',
    h1: 'Shasta Lake water level and boat ramps in 2026',
    description: 'Check the 2026 Shasta Lake water level, CDEC storage percent, and low-water boat ramp cutoffs across all four arms, plus free CSV.',
    agencyName: 'U.S. Forest Service Shasta-Trinity National Forest',
    agencyUrl: 'https://www.fs.usda.gov/stnf',
    intro: [
      'Shasta Lake is California\'s largest federal reservoir, holding 4.55 million acre-feet at its 1,067-foot full pool. Because irrigation releases pull the surface down steadily from June through October, checking ramp cutoffs before you tow north on I-5 saves hours of driving.',
      'The table below pairs the latest CDEC elevation and storage reading with published Shasta-Trinity National Forest launch cutoffs across the Sacramento, McCloud, Pit, and Shasta Dam arms.',
    ],
    outlookHeading: 'Shasta Lake seasonal drawdown and ramp access',
    outlookBody: [
      'Centimudi Boat Ramp near Shasta Dam and Packers Bay on the Sacramento Arm are built for deep drawdowns, staying usable well below 930 feet. Jones Valley on the Pit River Arm also carries an extended low-water concrete apron down to 925 feet.',
      'Upper Sacramento Arm ramps like Antlers and Sugarloaf dry out first once summer releases push the lake below 998 feet. If you plan a late-summer houseboat or fishing trip, check the elevation margin below and verify USFS ramp lane notices.',
    ],
    ramps: [
      { name: 'Centimudi Boat Ramp (Shasta Dam Arm)', minFt: 908, agencyNote: 'Deepest public 3-lane ramp. Stays open through severe drawdowns.' },
      { name: 'Packers Bay Boat Ramp (Sacramento Arm)', minFt: 920, agencyNote: 'Primary year-round ramp off I-5.' },
      { name: 'Jones Valley Boat Ramp (Pit River Arm)', minFt: 925, agencyNote: 'Extended low-water launch on the east side.' },
      { name: 'Bailey Cove Boat Ramp (McCloud Arm)', minFt: 965, agencyNote: 'Mid-water launch near Shasta Caverns.' },
      { name: 'Hirz Bay Boat Ramp (McCloud Arm)', minFt: 985, agencyNote: 'Closes to motorized launches when water drops below 985 ft.' },
      { name: 'Sugarloaf Boat Ramp (Sacramento Arm)', minFt: 995, agencyNote: 'Upper arm launch. Check USFS status late in summer.' },
      { name: 'Antlers Boat Ramp (Sacramento Arm)', minFt: 998, agencyNote: 'High-water ramp near Lakehead. Dry below 998 ft.' },
    ],
    faqs: [
      {
        q: 'What is full pool elevation for Shasta Lake?',
        a: 'Shasta Lake reaches full pool at 1,067 feet above sea level, storing roughly 4,552,000 acre-feet of water.',
      },
      {
        q: 'Which Shasta Lake boat ramps stay open when water is low?',
        a: 'Centimudi (908 ft), Packers Bay (920 ft), and Jones Valley (925 ft) are the deepest public concrete ramps on Shasta Lake.',
      },
      {
        q: 'Where does Shasta Lake water level data come from?',
        a: 'Elevation and acre-feet storage readings come from the California Data Exchange Center (CDEC) station SHA, operated with the U.S. Bureau of Reclamation.',
      },
      {
        q: 'Can I download Shasta Lake historical storage data?',
        a: 'Yes. Grab a free 7-day CSV snapshot below, or download the full monthly CDEC record from 1953 to 2026 in CSV and Excel XLSX.',
      },
    ],
  },
  {
    slug: 'lake-oroville-water-level-2026',
    lakeSlug: 'lake-oroville',
    lakeName: 'Lake Oroville',
    shortLabel: 'Lake Oroville water level 2026',
    title: 'Lake Oroville Water Level 2026 and Boat Ramp Guide',
    h1: 'Lake Oroville water level and boat ramps in 2026',
    description: 'Check the 2026 Lake Oroville water level, CDEC percent full, and California State Parks boat ramp cutoffs, plus a free CSV export.',
    agencyName: 'California State Parks Lake Oroville SRA',
    agencyUrl: 'https://www.parks.ca.gov/?page_id=462',
    intro: [
      'Lake Oroville anchors the California State Water Project on the Feather River, with a full pool of 901 feet and 3.54 million acre-feet of storage. Spring snowmelt lifts the lake fast, while late-summer deliveries drop the shoreline by dozens of feet.',
      'Use the live CDEC comparison below to see which California State Parks ramps are currently in the water and how many feet of clearance remain.',
    ],
    outlookHeading: 'Where to launch on Lake Oroville in 2026',
    outlookBody: [
      'The main Spillway Boat Ramp and Bidwell Canyon Boat Ramp handle traffic all year because both feature long concrete runs reaching below 660 feet. Loafer Creek Stage 2 and Lime Saddle stay open through moderate drawdowns down to around 730 to 735 feet.',
      'Higher ramps such as Enterprise on the South Fork and Dark Canyon on the West Branch close first as summer levels recede. Check California State Parks advisories for speed limits and floating debris after spring storms.',
    ],
    ramps: [
      { name: 'Spillway Boat Ramp (Main Concrete)', minFt: 640, agencyNote: 'Deepest extended concrete launch lanes at Lake Oroville.' },
      { name: 'Bidwell Canyon Boat Ramp', minFt: 655, agencyNote: 'Year-round paved ramp with marina services nearby.' },
      { name: 'Loafer Creek Boat Ramp (Stage 2)', minFt: 730, agencyNote: 'Lower lanes stay usable down to roughly 730 ft.' },
      { name: 'Lime Saddle Boat Ramp (West Branch)', minFt: 735, agencyNote: 'Popular West Branch launch. Closes near 735 ft.' },
      { name: 'Enterprise Boat Ramp (South Fork)', minFt: 790, agencyNote: 'Mid-to-high water ramp on the South Fork arm.' },
      { name: 'Dark Canyon Boat Ramp (West Branch)', minFt: 825, agencyNote: 'High-water ramp only. Dry below 825 ft.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Oroville?',
        a: 'Full pool at Lake Oroville is 901 feet above mean sea level, holding 3,537,577 acre-feet of water.',
      },
      {
        q: 'Which Lake Oroville boat ramps stay open during low water?',
        a: 'The Spillway Boat Ramp (640 ft) and Bidwell Canyon Boat Ramp (655 ft) stay open at the lowest elevations on Lake Oroville.',
      },
      {
        q: 'Who reports Lake Oroville water levels?',
        a: 'Lake Oroville readings come from the California Department of Water Resources via CDEC station ORO.',
      },
      {
        q: 'How far back does the Lake Oroville historical dataset go?',
        a: 'Our CDEC historical export for Lake Oroville covers monthly storage from October 1967 through 2026 in both CSV and Excel XLSX.',
      },
    ],
  },
];
