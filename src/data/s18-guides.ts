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
  fallbackElevFt?: number;
  fallbackFullPoolFt?: number;
  fallbackAsOf?: string;
  fallbackSource?: string;
  refPrefix?: string;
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
  {
    slug: 'lake-lanier-boat-ramps-open-2026',
    lakeSlug: 'lake-lanier',
    lakeName: 'Lake Lanier',
    shortLabel: 'Lake Lanier boat ramps 2026',
    title: 'Lake Lanier Boat Ramps Open in 2026 and Live Water Level',
    h1: 'Lake Lanier boat ramps open in 2026',
    description: 'Compare live Lake Lanier water levels at Buford Dam against 2026 USACE boat ramp cutoff elevations, plus a free 7-day CSV.',
    agencyName: 'USACE Mobile District Lake Sidney Lanier',
    agencyUrl: 'https://www.sam.usace.army.mil/Missions/Civil-Works/Recreation/Lake-Sidney-Lanier/',
    intro: [
      'Full winter and summer pool at Lake Lanier sits at 1,071 feet above mean sea level at Buford Dam. Even a six-foot autumn drawdown changes which Corps of Engineers ramps keep enough concrete under your trailer axle.',
      'This 2026 ramp guide compares the live USGS gauge against published launch cutoffs around Forsyth, Hall, and Gwinnett counties. You can grab a free 7-day CSV snapshot below or pull the 5-year workbook for seasonal trip planning.',
    ],
    outlookHeading: 'Where to launch on Lake Lanier in 2026',
    outlookBody: [
      'Tidwell Park, Little Hall, and Van Pugh North carry the deepest concrete aprons on Lake Lanier, staying usable down to 1,050 to 1,052 feet. Those ramps handle heavy bass boat and wakeboat traffic even during dry Georgia summers.',
      'Upper creek ramps like Nix Bridge and East Bank lose water faster once the pool dips toward 1,060 feet. Always watch for submerged timber near creek channels and check USACE park gate hours before towing.',
    ],
    ramps: [
      { name: 'Tidwell Park Boat Ramp', minFt: 1050, agencyNote: 'Deepest main-lake concrete ramp on the west side.' },
      { name: 'Little Hall Park Boat Ramp', minFt: 1051, agencyNote: 'Multi-lane paved launch near Gainesville.' },
      { name: 'Van Pugh North Park Ramp', minFt: 1052, agencyNote: 'Reliable south-end launch with wide turnarounds.' },
      { name: 'Charleston Park Boat Ramp', minFt: 1053, agencyNote: 'Forsyth County ramp with deep main-channel access.' },
      { name: 'Balus Creek Boat Ramp', minFt: 1055, agencyNote: 'Popular mid-lake ramp. Watch dock depth below 1,058 ft.' },
      { name: 'Keith Bridge Park Ramp', minFt: 1057, agencyNote: 'North-end concrete lanes off Highway 306.' },
      { name: 'Nix Bridge Park Ramp', minFt: 1060, agencyNote: 'Chestatee arm ramp. Closes quickly during low water.' },
      { name: 'East Bank Park Ramp', minFt: 1061, agencyNote: 'Close to Buford Dam. High-water concrete apron.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Lanier?',
        a: 'Full conservation pool at Lake Lanier is 1,071 feet above mean sea level, measured at Buford Dam.',
      },
      {
        q: 'Which Lake Lanier boat ramps stay open in low water?',
        a: 'Tidwell Park (1,050 ft), Little Hall (1,051 ft), and Van Pugh North (1,052 ft) stay open the longest when the reservoir drops.',
      },
      {
        q: 'Where does Lake Lanier live water level data come from?',
        a: 'LakeLevelNow reads the live Buford Dam gauge reported by the U.S. Geological Survey and the USACE Mobile District.',
      },
      {
        q: 'Can I download Lake Lanier water levels for Excel?',
        a: 'Yes. Grab the free 7-day CSV snapshot on this page or download the 3-tab 5-year CSV and Excel workbook below.',
      },
    ],
  },
  {
    slug: 'lake-texoma-boat-ramps-open-2026',
    lakeSlug: 'lake-texoma',
    lakeName: 'Lake Texoma',
    shortLabel: 'Lake Texoma boat ramps 2026',
    title: 'Lake Texoma Boat Ramps Open in 2026 and Live Elevation',
    h1: 'Lake Texoma boat ramps open in 2026',
    description: 'Check live Lake Texoma surface elevation at Denison Dam against 2026 public boat ramp cutoffs in Texas and Oklahoma, with free CSV.',
    agencyName: 'USACE Tulsa District Lake Texoma',
    agencyUrl: 'https://www.swt.usace.army.mil/Locations/Tulsa-District-Lakes/Oklahoma/Lake-Texoma/',
    intro: [
      'Lake Texoma sits on the Red River border between Oklahoma and Texas with a normal conservation pool of 617 feet. Spring storms can push the lake into flood storage above 622 feet, while dry spells pull upper flats down fast.',
      'Below is the live USACE Denison Dam reading matched against major public and marina ramp floors on both shores. Check the clearance column before backing down a steep ramp.',
    ],
    outlookHeading: 'How water swings affect Lake Texoma launches in 2026',
    outlookBody: [
      'Eisenhower State Park on the Texas side and Highport Marina stay usable down to 602 to 604 feet, giving striper guides reliable deep-water access. Buncombe Creek and Burns Run West cover the Oklahoma shore down to 606 and 607 feet.',
      'High water is just as real a hazard at Texoma as low water. When flood releases push the gauge past 624 feet, parking lots at Platter Flats and Catfish Bay can flood even though the ramp concrete is underwater.',
    ],
    ramps: [
      { name: 'Eisenhower State Park Elm Point Ramp', minFt: 602, agencyNote: 'Deep Texas-side public ramp near Denison Dam.' },
      { name: 'Highport Marina Public Area Ramp', minFt: 604, agencyNote: 'Main-basin launch with sheltered harbor.' },
      { name: 'Cedar Mills Marina Ramp', minFt: 605, agencyNote: 'Big Mineral arm access. Confirm day-use fees.' },
      { name: 'Buncombe Creek Public Ramp', minFt: 606, agencyNote: 'Popular Oklahoma-side striper launch.' },
      { name: 'Burns Run West USACE Ramp', minFt: 607, agencyNote: 'Paved Corps ramp near the dam on the Oklahoma shore.' },
      { name: 'Catfish Bay Marina Ramp', minFt: 608, agencyNote: 'Washita arm launch. Watch for high-water lot closures.' },
      { name: 'Platter Flats USACE Ramp', minFt: 610, agencyNote: 'Upper cove ramp. Shallow approaches below 612 ft.' },
    ],
    faqs: [
      {
        q: 'What is normal pool at Lake Texoma?',
        a: 'Normal conservation pool at Lake Texoma is 617 feet above sea level at Denison Dam.',
      },
      {
        q: 'Which Lake Texoma ramps stay open during low water?',
        a: 'Eisenhower State Park Elm Point (602 ft), Highport (604 ft), and Cedar Mills (605 ft) offer the deepest launch floors.',
      },
      {
        q: 'Do Lake Texoma ramps close when water is high?',
        a: 'Yes. USACE Tulsa District closes low-lying ramps and parking lots once flood storage climbs above 624 to 626 feet.',
      },
      {
        q: 'Can I export Lake Texoma elevation history as a spreadsheet?',
        a: 'You can click once for a free 7-day snapshot CSV or download the 5-year 3-tab Excel and CSV workbook below.',
      },
    ],
  },
  {
    slug: 'table-rock-lake-water-level-2026',
    lakeSlug: 'table-rock-lake',
    lakeName: 'Table Rock Lake',
    shortLabel: 'Table Rock Lake water level 2026',
    title: 'Table Rock Lake Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Table Rock Lake water level and boat ramps in 2026',
    description: 'Track the 2026 Table Rock Lake water level against the 915-foot power pool and USACE Little Rock boat ramp cutoffs, plus free CSV.',
    agencyName: 'USACE Little Rock District Table Rock Lake',
    agencyUrl: 'https://www.swl.usace.army.mil/Missions/Recreation/Lakes/Table-Rock-Lake/',
    fallbackElevFt: 914.2,
    fallbackFullPoolFt: 915,
    fallbackAsOf: '2026-11-30',
    fallbackSource: 'USACE SWL',
    intro: [
      'Table Rock Lake holds 915 feet at its normal power pool above Branson and Kimberling City. Because the White River basin drains fast after Ozark spring rain, Table Rock can climb ten feet in a week and then drop steadily through summer generation.',
      'This guide lines up current power-pool elevation against the main USACE and Missouri State Parks boat ramps. Use the clearance numbers below to pick a ramp that stays clear of both low concrete drop-offs and flooded courtesy docks.',
    ],
    outlookHeading: 'Launching on Table Rock Lake in 2026',
    outlookBody: [
      'Table Rock State Park and Moonshine Beach near the dam stay open down to 894 and 896 feet, so low water rarely shuts down the lower lake. Kimberling City and Indian Point also carry deep concrete runs down to 898 and 900 feet.',
      'Upper James River and Kings River ramps like Cape Fair and Shell Knob feel seasonal swings sooner. If spring rains push the reservoir past 924 feet, check USACE Little Rock notices for flooded parking aprons before hauling a larger cruiser.',
    ],
    ramps: [
      { name: 'Table Rock State Park Public Ramp', minFt: 894, agencyNote: 'Deep 4-lane state park launch near Table Rock Dam.' },
      { name: 'Moonshine Beach Public Ramp', minFt: 896, agencyNote: 'USACE paved ramp with wide turnaround.' },
      { name: 'Kimberling City Bridge Access', minFt: 898, agencyNote: 'Central-lake ramp with quick main-channel access.' },
      { name: 'Indian Point Public Use Area Ramp', minFt: 900, agencyNote: 'Popular Branson-area USACE launch.' },
      { name: 'Mill Creek USACE Ramp', minFt: 902, agencyNote: 'South-shore ramp near Lampe.' },
      { name: 'Cape Fair USACE Ramp', minFt: 904, agencyNote: 'James River arm launch. Watch driftwood after heavy rain.' },
      { name: 'Shell Knob Bridge Ramp', minFt: 906, agencyNote: 'Upper White River access. Shallow cove below 908 ft.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Table Rock Lake?',
        a: 'Normal power pool at Table Rock Lake is 915 feet above sea level, with flood pool reaching up to 931 feet.',
      },
      {
        q: 'Which Table Rock Lake ramp is best during low water?',
        a: 'Table Rock State Park (894 ft) and Moonshine Beach (896 ft) sit closest to the dam and hold the deepest concrete lanes.',
      },
      {
        q: 'Who controls the water level at Table Rock Lake?',
        a: 'The U.S. Army Corps of Engineers Little Rock District manages releases through Table Rock Dam for flood control and hydropower.',
      },
      {
        q: 'Can I get Table Rock Lake water levels in CSV and Excel format?',
        a: 'Yes. Use the free 7-day CSV button below or download the 5-year CSV and Excel workbook with ramp threshold dates.',
      },
    ],
  },
  {
    slug: 'lake-of-the-ozarks-water-level-2026',
    lakeSlug: 'lake-of-the-ozarks',
    lakeName: 'Lake of the Ozarks',
    shortLabel: 'Lake of the Ozarks water level 2026',
    title: 'Lake of the Ozarks Water Level 2026 and Boat Ramp Guide',
    h1: 'Lake of the Ozarks water level and boat ramps in 2026',
    description: 'Check the 2026 Lake of the Ozarks water level at Bagnell Dam against the 660-foot full pool and Missouri public boat ramp cutoffs.',
    agencyName: 'Ameren Missouri and Missouri State Parks',
    agencyUrl: 'https://www.ameren.com/missouri/company/environment-and-sustainability/hydro-operations/lake-levels',
    fallbackElevFt: 658.4,
    fallbackFullPoolFt: 660,
    fallbackAsOf: '2026-11-30',
    fallbackSource: 'Ameren / USGS',
    intro: [
      'Ameren Missouri manages Lake of the Ozarks on a tight seasonal curve between 660 feet in summer and roughly 654 feet during the winter drawdown. That six-foot swing is enough to expose shallow prop hazards and shorten concrete ramps in upper coves.',
      'This 2026 guide compares current Bagnell Dam elevation against the main Missouri State Parks and Missouri Department of Conservation public ramps from Grand Glaize to Gravois Mills.',
    ],
    outlookHeading: 'Seasonal drawdown and ramp access at Lake of the Ozarks',
    outlookBody: [
      'Public Beach No. 2 and Grand Glaize Public Beach No. 1 inside Lake of the Ozarks State Park are built for year-round launching, reaching down to 650 and 651 feet. Even at peak winter drawdown in February, both ramps keep plenty of water over the apron.',
      'Smaller conservation accesses like Larry Gale and Brown Bend get tight below 655 feet, especially for tandem-axle trailers. Check Ameren\'s daily Bagnell Dam release forecast if you plan to run the Osage main channel after heavy spring storms.',
    ],
    ramps: [
      { name: 'Public Beach No. 2 State Park Ramp', minFt: 650, agencyNote: 'Deep multi-lane ramp near Osage Beach.' },
      { name: 'Grand Glaize Public Beach No. 1 Ramp', minFt: 651, agencyNote: 'Paved state park launch with courtesy docks.' },
      { name: 'Shawnee Bend MDC Access', minFt: 652, agencyNote: 'West-side ramp near Sunrise Beach.' },
      { name: 'Gravois Mills MDC Access', minFt: 653, agencyNote: 'Gravois arm concrete ramp with paved parking.' },
      { name: 'Coffman Beach MDC Access', minFt: 653, agencyNote: 'Mid-lake conservation launch off Highway Y.' },
      { name: 'Larry Gale MDC Access', minFt: 654, agencyNote: 'Camdenton area ramp. Tight for large boats in winter.' },
      { name: 'Brown Bend MDC Access', minFt: 655, agencyNote: 'Upper Osage arm ramp. Best above 656 ft.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake of the Ozarks?',
        a: 'Full summer pool at Lake of the Ozarks is 660 feet above sea level at Bagnell Dam.',
      },
      {
        q: 'How low does Lake of the Ozarks drop in winter?',
        a: 'Ameren Missouri typically draws the reservoir down toward 654 to 655 feet between January and March to leave room for spring runoff.',
      },
      {
        q: 'Which public boat ramps stay open all winter at Lake of the Ozarks?',
        a: 'Public Beach No. 2 (650 ft) and Grand Glaize Public Beach No. 1 (651 ft) remain usable through normal winter drawdowns.',
      },
      {
        q: 'Where can I download Lake of the Ozarks elevation data?',
        a: 'Click the free 7-day CSV snapshot button below or grab the 5-year CSV and Excel workbook with seasonal comparisons.',
      },
    ],
  },
  {
    slug: 'lake-tahoe-boat-ramps-open-2026',
    lakeSlug: 'lake-tahoe',
    lakeName: 'Lake Tahoe',
    shortLabel: 'Lake Tahoe boat ramps 2026',
    title: 'Lake Tahoe Boat Ramps Open in 2026 and Live Water Level',
    h1: 'Lake Tahoe boat ramps open in 2026',
    description: 'Compare the 2026 Lake Tahoe surface elevation against its 6,223-foot natural rim and public boat launch cutoffs in California and Nevada.',
    agencyName: 'Tahoe Regional Planning Agency and USGS',
    agencyUrl: 'https://tahoeboatinspections.com/',
    fallbackElevFt: 6226.8,
    fallbackFullPoolFt: 6229.1,
    fallbackAsOf: '2026-11-30',
    fallbackSource: 'USGS Tahoe City',
    intro: [
      'Lake Tahoe operates inside a narrow 6.1-foot storage band between its 6,223.0-foot natural rim and the 6,229.1-foot legal maximum limit. When snowpack runs light and the lake settles near 6,224 feet, shallow north-shore ramps lose their launch depth fast.',
      'This 2026 ramp guide pairs the Tahoe City gauge elevation with published public ramp cutoffs on both the Nevada and California shores. Remember that every motorized vessel still needs a TRPA aquatic invasive species inspection seal before launching.',
    ],
    outlookHeading: 'Picking an open Lake Tahoe launch ramp in 2026',
    outlookBody: [
      'Cave Rock on the Nevada east shore is the deepest public ramp on Lake Tahoe, staying usable down to 6,222 feet even when the lake drops below the natural rim. Sand Harbor and Lake Forest in Tahoe City hold down to roughly 6,223 feet.',
      'Shallower ramps like Tahoe Vista and Ski Run need at least 6,225 feet for standard ski boats and wakeboats. Parking lots at Sand Harbor and Cave Rock fill by early morning in summer, so verify Nevada State Parks day-use reservations ahead of time.',
    ],
    ramps: [
      { name: 'Cave Rock Boat Launch (Nevada)', minFt: 6222, agencyNote: 'Deepest public ramp on Lake Tahoe. Open year-round.' },
      { name: 'Sand Harbor Boat Launch (Nevada)', minFt: 6223, agencyNote: 'East-shore ramp. Reservations required in peak season.' },
      { name: 'Lake Forest Boat Ramp (Tahoe City)', minFt: 6223, agencyNote: 'North-shore TCPUD launch with inspection station.' },
      { name: 'El Dorado Beach Boat Ramp (South Shore)', minFt: 6224, agencyNote: 'City-operated concrete lanes in South Lake Tahoe.' },
      { name: 'Homewood / West Shore Launch', minFt: 6224, agencyNote: 'West-shore access. Check seasonal marina dredging.' },
      { name: 'Tahoe Vista Recreation Area Ramp', minFt: 6225, agencyNote: 'North-shore launch. Shallow gravel bar below 6,225 ft.' },
      { name: 'Ski Run Marina Public Ramp', minFt: 6225, agencyNote: 'South-shore launch. Verify draft for deep-V hulls.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Tahoe?',
        a: 'Lake Tahoe reaches its legal maximum elevation at 6,229.1 feet above sea level, 6.1 feet above its 6,223.0-foot natural rim.',
      },
      {
        q: 'Which Lake Tahoe boat ramp stays open at the lowest water level?',
        a: 'Cave Rock Boat Launch on the Nevada east shore stays usable down to 6,222 feet, making it the most reliable low-water ramp.',
      },
      {
        q: 'Do I need a boat inspection to launch at Lake Tahoe in 2026?',
        a: 'Yes. Every motorized boat must pass a Tahoe Regional Planning Agency (TRPA) aquatic invasive species inspection before entering the water.',
      },
      {
        q: 'Can I download Lake Tahoe elevation history as a CSV or Excel file?',
        a: 'Yes. Download a free 7-day CSV snapshot below or grab the 5-year 3-tab Excel and CSV workbook.',
      },
    ],
  },
  {
    slug: 'folsom-lake-boat-ramps-open-2026',
    lakeSlug: 'folsom-lake',
    lakeName: 'Folsom Lake',
    shortLabel: 'Folsom Lake boat ramps 2026',
    title: 'Folsom Lake Boat Ramps Open in 2026 and Live Water Level',
    h1: 'Folsom Lake boat ramps open in 2026',
    description: 'Compare the live 2026 Folsom Lake CDEC water level against California State Parks boat ramp cutoffs, plus a free 7-day CSV.',
    agencyName: 'California State Parks Folsom Lake SRA',
    agencyUrl: 'https://www.parks.ca.gov/?page_id=500',
    intro: [
      'Folsom Lake sits just east of Sacramento with a 466-foot full pool and one of the sharpest seasonal drop-offs in Northern California. Flood-control releases in winter and irrigation deliveries in late summer can swing the surface by more than 60 feet in a single year.',
      'This guide compares the live CDEC station FOL reading against every major Folsom Lake State Recreation Area launch ramp cutoff so you know which concrete lanes are actually wet.',
    ],
    outlookHeading: 'Folsom Lake ramp cutoffs and 2026 low-water rules',
    outlookBody: [
      'When Folsom Lake drops below 425 feet, Rattlesnake Bar and upper Granite Bay lanes dry out first. Granite Bay Main holds down to 395 feet, while Browns Ravine stays open down to 380 feet and Hobie Cove carries low-water launches all the way to 360 feet.',
      'Keep in mind that California State Parks enforces a 5 mph lake-wide speed limit whenever Folsom Lake drops below 400 feet. Check the live elevation box above before towing a ski boat or wakeboard boat.',
    ],
    ramps: [
      { name: 'Hobie Cove Low-Water Ramp', minFt: 360, agencyNote: 'Deepest emergency low-water launch near Browns Ravine.' },
      { name: 'Browns Ravine Marina Ramp', minFt: 380, agencyNote: 'El Dorado County side. Deep paved lanes.' },
      { name: 'Granite Bay Main Concrete Ramp', minFt: 395, agencyNote: 'Primary west-shore launch with multi-lane concrete.' },
      { name: 'Beal\'s Point Boat Ramp', minFt: 410, agencyNote: 'Popular south-west ramp. Closes near 410 ft.' },
      { name: 'Folsom Point Boat Ramp', minFt: 418, agencyNote: 'Close to Folsom Dam. Dry below 418 ft.' },
      { name: 'Rattlesnake Bar Boat Ramp', minFt: 425, agencyNote: 'North Fork arm ramp. Mid-to-high water only.' },
      { name: 'Granite Bay Stage 3 Upper Ramp', minFt: 435, agencyNote: 'Spring high-water lanes only.' },
    ],
    faqs: [
      {
        q: 'At what elevation does Folsom Lake enforce the 5 mph speed limit?',
        a: 'California State Parks enforces a 5 mph lake-wide speed limit on Folsom Lake when surface elevation falls below 400 feet.',
      },
      {
        q: 'Which Folsom Lake boat ramp stays open at the lowest level?',
        a: 'Hobie Cove (360 ft) and Browns Ravine (380 ft) remain usable at the lowest reservoir elevations.',
      },
      {
        q: 'What is full pool at Folsom Lake?',
        a: 'Full pool at Folsom Lake is 466 feet above sea level, storing roughly 977,000 acre-feet of water.',
      },
      {
        q: 'How far back does the Folsom Lake historical export go?',
        a: 'Our CDEC dataset for Folsom Lake covers monthly storage from October 1955 through 2026 in CSV and Excel XLSX.',
      },
    ],
  },
  {
    slug: 'lake-berryessa-water-level-2026',
    lakeSlug: 'lake-berryessa',
    lakeName: 'Lake Berryessa',
    shortLabel: 'Lake Berryessa water level 2026',
    title: 'Lake Berryessa Water Level 2026 and Glory Hole Spillway Guide',
    h1: 'Lake Berryessa water level and boat ramps in 2026',
    description: 'Track the live 2026 Lake Berryessa elevation, distance from the 440-foot Glory Hole spillway, and open Napa County boat ramps.',
    agencyName: 'U.S. Bureau of Reclamation Lake Berryessa',
    agencyUrl: 'https://www.usbr.gov/mp/ccao/berryessa/',
    intro: [
      'Lake Berryessa fills Napa County\'s Monticello Dam reservoir up to 440 feet, the exact rim of the famous Morning Glory Spillway. Because the lake holds 1.6 million acre-feet across deep foothill canyons, most main-basin boat ramps stay open even during moderate dry spells.',
      'Below is the live CDEC elevation and percent-full reading compared against the six primary public and concession launch ramps around the shoreline.',
    ],
    outlookHeading: 'Glory Hole spillway status and 2026 boat launches',
    outlookBody: [
      'Water begins spilling into the Glory Hole whenever Lake Berryessa crosses 440.0 feet. Even when the surface sits ten to twenty feet below the spillway rim, Capell Cove, Markley Cove, and Pleasure Cove keep deep concrete lanes well underwater.',
      'Capell Cove is the main free public launch on the west side off Highway 128, reaching down to 365 feet. Weekend parking fills early in spring and summer, so arrive before 8 a.m. or check day-use ramp availability at Markley Cove and Steele Canyon.',
    ],
    ramps: [
      { name: 'Capell Cove Public Launch Ramp', minFt: 365, agencyNote: 'Free public USBR ramp off Highway 128. Deep paved lanes.' },
      { name: 'Markley Cove Resort Ramp', minFt: 370, agencyNote: 'South-end launch closest to Monticello Dam.' },
      { name: 'Pleasure Cove Marina Ramp', minFt: 375, agencyNote: 'Full-service marina ramp on the southwest shore.' },
      { name: 'Steele Canyon Recreation Area Ramp', minFt: 380, agencyNote: 'Mid-lake concrete lanes with wide turnaround.' },
      { name: 'Spanish Flat Recreation Area Ramp', minFt: 390, agencyNote: 'Central west-shore launch. Check day-use fees.' },
      { name: 'Putah Canyon Recreation Area Ramp', minFt: 400, agencyNote: 'North-end launch near Pope Creek.' },
    ],
    faqs: [
      {
        q: 'At what water level does the Lake Berryessa Glory Hole spill?',
        a: 'Lake Berryessa starts spilling into the Morning Glory Spillway when the surface elevation rises above 440.0 feet.',
      },
      {
        q: 'Is there a free public boat ramp at Lake Berryessa?',
        a: 'Yes. Capell Cove on Highway 128 is a free public USBR launch ramp that stays usable down to roughly 365 feet.',
      },
      {
        q: 'Where does Lake Berryessa live elevation data come from?',
        a: 'Readings pull from California Data Exchange Center (CDEC) station BER, maintained for the Solano Project.',
      },
      {
        q: 'Can I download Lake Berryessa historical water levels?',
        a: 'Yes. Use the free 7-day CSV button below or download the full CDEC historical workbook from 1957 to 2026.',
      },
    ],
  },
  {
    slug: 'don-pedro-lake-boat-ramps-open-2026',
    lakeSlug: 'don-pedro-lake',
    lakeName: 'Don Pedro Reservoir',
    shortLabel: 'Don Pedro boat ramps 2026',
    title: 'Don Pedro Lake Boat Ramps Open in 2026 and Live Water Level',
    h1: 'Don Pedro Lake boat ramps open in 2026',
    description: 'Check the live 2026 Don Pedro Reservoir CDEC water level, percent full, and open launch ramps at Fleming Meadows and Moccasin Point.',
    agencyName: 'Don Pedro Recreation Agency',
    agencyUrl: 'https://www.donpedrolake.com/',
    intro: [
      'Don Pedro Reservoir is one of the Sierra foothills\' largest boating lakes, holding over 2 million acre-feet at its 830-foot full pool. Operated by the Turlock and Modesto Irrigation Districts, the lake rises with Tuolumne River snowmelt and draws down through late summer.',
      'This 2026 guide compares the live CDEC station DNP reading against launch ramp cutoffs at Fleming Meadows, Moccasin Point, and Blue Oaks.',
    ],
    outlookHeading: 'Where to launch at Don Pedro Reservoir in 2026',
    outlookBody: [
      'Fleming Meadows Main Ramp is the workhorse launch on Don Pedro, with long concrete lanes extending down to 690 feet. Moccasin Point on the eastern arm stays open down to 715 feet, giving houseboaters and anglers easy access off Highway 49.',
      'Blue Oaks Campground Ramp sits higher at 745 feet, while the upper Fleming Meadows lanes work best above 775 feet. Always check Don Pedro Recreation Agency for seasonal quagga and golden mussel screening rules before towing.',
    ],
    ramps: [
      { name: 'Fleming Meadows Main Launch Ramp', minFt: 690, agencyNote: 'Deepest concrete ramp on Don Pedro. Open year-round.' },
      { name: 'Moccasin Point Marina Launch Ramp', minFt: 715, agencyNote: 'East-shore ramp off Highway 49 with marina services.' },
      { name: 'Blue Oaks Campground Launch Ramp', minFt: 745, agencyNote: 'Popular mid-water launch near the main campground.' },
      { name: 'Fleming Meadows Upper Lanes', minFt: 775, agencyNote: 'Shorter walk from upper parking when lake is high.' },
      { name: 'Jenkins Hill Courtesy Launch Area', minFt: 805, agencyNote: 'High-water shoreline access only.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Don Pedro Reservoir?',
        a: 'Full pool at Don Pedro Reservoir is 830 feet above mean sea level, holding 2,030,000 acre-feet of storage.',
      },
      {
        q: 'Which Don Pedro boat ramps stay open when water drops?',
        a: 'Fleming Meadows Main Ramp (690 ft) and Moccasin Point Marina Ramp (715 ft) stay open through deep summer drawdowns.',
      },
      {
        q: 'Who reports Don Pedro Lake water levels?',
        a: 'Don Pedro readings come from the California Data Exchange Center (CDEC) station DNP, operated with Turlock and Modesto Irrigation Districts.',
      },
      {
        q: 'How far back does the Don Pedro historical spreadsheet go?',
        a: 'Our CDEC dataset for Don Pedro Reservoir runs from October 1970 through 2026 in both CSV and Excel XLSX.',
      },
    ],
  },
  {
    slug: 'kentucky-lake-boat-ramps-open-2026',
    lakeSlug: 'kentucky-lake',
    lakeName: 'Kentucky Lake',
    shortLabel: 'Kentucky Lake boat ramps 2026',
    title: 'Kentucky Lake Boat Ramps Open in 2026 and Live TVA Level',
    h1: 'Kentucky Lake boat ramps open in 2026',
    description: 'Check live 2026 Kentucky Lake elevation at Kentucky Dam against TVA summer and winter pool targets and public boat ramp cutoffs.',
    agencyName: 'Tennessee Valley Authority and Land Between the Lakes',
    agencyUrl: 'https://www.tva.com/environment/lake-levels/kentucky',
    intro: [
      'The Tennessee Valley Authority manages Kentucky Lake on a predictable five-foot seasonal cycle, targeting 359 feet for summer recreation and 354 feet for winter flood storage. That five-foot shift changes shallow bay clearances across 160,000 surface acres.',
      'This 2026 guide compares the live TVA Kentucky Dam gauge against major public boat ramps in Kentucky and Tennessee, including Land Between the Lakes.',
    ],
    outlookHeading: 'Summer pool vs winter pool launching on Kentucky Lake',
    outlookBody: [
      'Kentucky Dam Village, Kenlake State Resort Park, and Paris Landing stay usable down to 350 and 351 feet, giving tournament bass anglers year-round concrete lanes. Moors Resort and Jonathan Creek also hold comfortably through the 354-foot winter pool.',
      'Back-bay Land Between the Lakes ramps like Sugar Bay sit right on the 354-foot line, so winter launching requires watching your trim and sticking to marked channels. After heavy Ohio Valley rain, TVA flood storage can push the lake above 362 feet and submerge low parking areas.',
    ],
    ramps: [
      { name: 'Kentucky Dam Village State Resort Park Ramp', minFt: 350, agencyNote: 'Deepest north-end tournament ramp near the dam.' },
      { name: 'Kenlake State Resort Park Ramp', minFt: 351, agencyNote: 'Wide paved lanes near Aurora.' },
      { name: 'Paris Landing State Park Ramp', minFt: 351, agencyNote: 'Primary Tennessee-side concrete launch.' },
      { name: 'Moors Resort and Marina Public Ramp', minFt: 352, agencyNote: 'Big Bear Creek access on the west shore.' },
      { name: 'Jonathan Creek Boat Ramp', minFt: 352, agencyNote: 'Popular fishing launch off Highway 68.' },
      { name: 'Fenton Public Boat Ramp (LBL)', minFt: 353, agencyNote: 'East-shore Land Between the Lakes launch.' },
      { name: 'Sugar Bay Boat Ramp (LBL)', minFt: 354, agencyNote: 'Shallow winter approach below 354.5 ft.' },
    ],
    faqs: [
      {
        q: 'What are summer pool and winter pool at Kentucky Lake?',
        a: 'TVA targets 359 feet for summer pool starting in May and draws Kentucky Lake down to 354 feet for winter flood storage by December.',
      },
      {
        q: 'Which Kentucky Lake boat ramps are best during winter pool?',
        a: 'Kentucky Dam Village (350 ft), Kenlake (351 ft), and Paris Landing (351 ft) stay well underwater throughout winter pool.',
      },
      {
        q: 'Where does LakeLevelNow get Kentucky Lake elevation readings?',
        a: 'Live elevations come from the USACE and TVA Kentucky Dam gauge feed.',
      },
      {
        q: 'Can I download Kentucky Lake water levels as a CSV or Excel workbook?',
        a: 'Yes. Grab the free 7-day CSV snapshot below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'lake-havasu-water-level-2026',
    lakeSlug: 'lake-havasu',
    lakeName: 'Lake Havasu',
    shortLabel: 'Lake Havasu water level 2026',
    title: 'Lake Havasu Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Lake Havasu water level and boat ramps in 2026',
    description: 'Track the live 2026 Lake Havasu USBR elevation at Parker Dam against Arizona and California public boat ramp cutoffs, with free CSV.',
    agencyName: 'U.S. Bureau of Reclamation and Arizona State Parks',
    agencyUrl: 'https://azstateparks.com/lake-havasu',
    intro: [
      'Unlike Lake Mead and Lake Powell upstream, Lake Havasu stays remarkably steady because Parker Dam holds the reservoir inside a tight four-foot operating band between 445.5 and 449.5 feet. Full pool sits at 450 feet.',
      'Even a two-foot seasonal shift still matters in the shallow north sandbars near the Colorado River delta and along the Site Six launching lanes. Below is the live USBR reading matched against Lake Havasu\'s main public ramps.',
    ],
    outlookHeading: 'Launching on Lake Havasu in 2026',
    outlookBody: [
      'Windsor Beach inside Lake Havasu State Park is the widest public launch on the lake, staying clear down to 443 feet. Lake Havasu Marina and Site Six on the island also keep deep concrete lanes down to 444 feet.',
      'Southern launches near Parker Dam such as Cattail Cove and Take Off Point sit between 445 and 446 feet. During winter maintenance drawdowns near 446 feet, watch prop clearance entering the Bridgewater Channel and around the north-end sandbars.',
    ],
    ramps: [
      { name: 'Windsor Beach (Lake Havasu State Park)', minFt: 443, agencyNote: 'Four-lane concrete ramp with large trailer parking.' },
      { name: 'Lake Havasu Marina Launch Ramp', minFt: 444, agencyNote: 'Protected basin launch on the island.' },
      { name: 'Site Six Public Launch Ramp', minFt: 444, agencyNote: 'Free public ramp on the west side of the island.' },
      { name: 'Cattail Cove State Park Ramp', minFt: 445, agencyNote: 'South-basin paved ramp 15 miles south of town.' },
      { name: 'Havasu Springs Resort Ramp', minFt: 445, agencyNote: 'Close to Parker Dam on the Arizona side.' },
      { name: 'Mesquite Bay and Contact Point Ramp', minFt: 446, agencyNote: 'Check local clearance during winter drawdowns.' },
      { name: 'Take Off Point Ramp (Parker Dam)', minFt: 446, agencyNote: 'Southernmost public launch near the dam.' },
    ],
    faqs: [
      {
        q: 'Why does Lake Havasu stay so full compared to Lake Mead?',
        a: 'Parker Dam regulates Lake Havasu as a diversion pool for Arizona and Southern California aqueducts, keeping the surface between 445.5 and 449.5 feet most of the year.',
      },
      {
        q: 'What is full pool at Lake Havasu?',
        a: 'Full pool at Lake Havasu is 450 feet above sea level at Parker Dam.',
      },
      {
        q: 'Which Lake Havasu boat ramp is free to use?',
        a: 'Site Six on the island is a free public launch ramp, while Windsor Beach and Cattail Cove charge standard Arizona State Parks day-use fees.',
      },
      {
        q: 'Can I download Lake Havasu elevation history in Excel or CSV?',
        a: 'Yes. Grab the free 7-day CSV snapshot below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'lake-conroe-water-level-2026',
    lakeSlug: 'lake-conroe',
    lakeName: 'Lake Conroe',
    shortLabel: 'Lake Conroe water level 2026',
    title: 'Lake Conroe Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Lake Conroe water level and boat ramps in 2026',
    description: 'Check the 2026 Lake Conroe elevation against the 201-foot full pool and Montgomery County public boat ramp cutoffs, plus a free 7-day CSV.',
    agencyName: 'San Jacinto River Authority and TPWD',
    agencyUrl: 'https://www.sjra.net/lakeconroe/',
    fallbackElevFt: 200.1,
    fallbackFullPoolFt: 201,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'SJRA / TWDB',
    refPrefix: 's21',
    intro: [
      'Full conservation pool at Lake Conroe sits at 201 feet above mean sea level, holding roughly 416,000 acre-feet just north of Houston. Because the lake serves as a drinking-water supply for the region, hot Texas summers can pull the surface down two to four feet in a hurry.',
      'Shallow north-end flats inside Sam Houston National Forest feel that drop first. We matched the latest SJRA and TWDB elevation against seven main public and marina ramps so you know where your trailer axle stays dry.',
    ],
    outlookHeading: 'Where to launch on Lake Conroe in 2026',
    outlookBody: [
      'Lake Conroe Park on Highway 105 and Stow-A-Way Marina stay usable down to 195 feet, giving bass boats and pontoons deep concrete lanes near the main basin. Cagle Recreation Area and Scott\'s Ridge cover the national forest shoreline down to 196 feet.',
      'North-end launches near FM 1097 get shallow once the gauge dips below 198 feet. Watch for submerged timber above the 1097 bridge, and check San Jacinto River Authority gate release alerts after Gulf Coast rain.',
    ],
    ramps: [
      { name: 'Lake Conroe Park Public Ramp (Hwy 105)', minFt: 195, agencyNote: 'Montgomery County park ramp with wide concrete lanes.' },
      { name: 'Stow-A-Way Marina Launch Ramp', minFt: 195, agencyNote: 'Deep north-central launch. Day-use launch fee applies.' },
      { name: 'Cagle Recreation Area Ramp (USFS)', minFt: 196, agencyNote: 'Sam Houston National Forest paved ramp off FM 1375.' },
      { name: 'Scott\'s Ridge Boat Launch (USFS)', minFt: 196, agencyNote: 'Protected cove launch with concrete lanes and parking.' },
      { name: 'April Plaza Marina Ramp', minFt: 196, agencyNote: 'South-shore marina launch near Highway 105.' },
      { name: 'FM 1097 Public Boat Launch', minFt: 197, agencyNote: 'Mid-lake bridge access. Heavy weekend bass traffic.' },
      { name: 'Seven Coves Marina Area Ramp', minFt: 198, agencyNote: 'Upper cove concrete apron. Watch depth below 199 ft.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Conroe?',
        a: 'Full conservation pool at Lake Conroe is 201 feet above mean sea level, managed by the San Jacinto River Authority.',
      },
      {
        q: 'Which Lake Conroe boat ramps stay open when the lake drops?',
        a: 'Lake Conroe Park (195 ft) and Stow-A-Way Marina (195 ft) have the deepest launch floors, followed closely by Cagle Recreation Area at 196 feet.',
      },
      {
        q: 'Does Lake Conroe close ramps after heavy rain?',
        a: 'Yes. SJRA can issue temporary no-wake or ramp advisories when flood releases push the lake above 202 feet and wash floating timber into the main basin.',
      },
      {
        q: 'Can I download Lake Conroe water levels in CSV or Excel?',
        a: 'You can grab a free 7-day CSV snapshot on this page or download the 5-year 3-tab CSV and Excel workbook below.',
      },
    ],
  },
  {
    slug: 'lake-ray-hubbard-water-level-2026',
    lakeSlug: 'lake-ray-hubbard',
    lakeName: 'Lake Ray Hubbard',
    shortLabel: 'Lake Ray Hubbard water level 2026',
    title: 'Lake Ray Hubbard Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Lake Ray Hubbard water level and boat ramps in 2026',
    description: 'Track the 2026 Lake Ray Hubbard elevation against its 435.5-foot full pool and Dallas-area public boat ramp cutoffs, with free CSV.',
    agencyName: 'City of Dallas Water Utilities and TPWD',
    agencyUrl: 'https://tpwd.texas.gov/fishboat/fish/recreational/lakes/ray_hubbard/',
    fallbackElevFt: 433.4,
    fallbackFullPoolFt: 435.5,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'USGS / TWDB',
    refPrefix: 's21',
    intro: [
      'Lake Ray Hubbard sits right on the eastern edge of Dallas with a full conservation pool of 435.5 feet. Municipal water demand and hot North Texas summers regularly drop the surface two to five feet between July and October.',
      'That drop doesn\'t shut down the main basin, but it exposes old roadbeds and leaves shallow ramps tight for tandem trailers. Below is the current elevation lined up against seven public and marina launches around Garland, Rowlett, and Rockwall.',
    ],
    outlookHeading: 'Picking a Lake Ray Hubbard boat ramp in 2026',
    outlookBody: [
      'Elgin B. Robertson Park near I-30 and Harbor Bay Marina carry the deepest concrete aprons, staying clear down to 428 feet. John Paul Jones Park in Garland and Terry Park in Heath also hold solid launch depth down to 429 feet.',
      'Upper-cove spots like Windsurf Bay and Miller Road lose depth quicker once the lake dips under 432 feet. Always keep an eye on strong south winds crossing the open main basin before backing down an exposed ramp.',
    ],
    ramps: [
      { name: 'Elgin B. Robertson Park Ramp', minFt: 428, agencyNote: 'Wide multi-lane concrete launch near I-30.' },
      { name: 'Harbor Bay Marina Public Ramp', minFt: 428, agencyNote: 'Protected south-basin launch. Confirm launch fees.' },
      { name: 'John Paul Jones Park Ramp (Garland)', minFt: 429, agencyNote: 'Popular free public ramp on the west shore.' },
      { name: 'Terry Park Boat Ramp (Heath)', minFt: 429, agencyNote: 'East-shore concrete ramp near Rockwall.' },
      { name: 'Bayview Park Public Ramp', minFt: 430, agencyNote: 'Rowlett-side ramp with main-lake access.' },
      { name: 'Windsurf Bay Park Launch', minFt: 431, agencyNote: 'Shallow north-west cove. Watch trailer drop-off below 432 ft.' },
      { name: 'Paddle Point and Miller Road Ramp', minFt: 431, agencyNote: 'Best for smaller fishing boats and kayaks during low pool.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Ray Hubbard?',
        a: 'Normal conservation pool at Lake Ray Hubbard is 435.5 feet above mean sea level.',
      },
      {
        q: 'Which Lake Ray Hubbard ramps work best in low water?',
        a: 'Elgin B. Robertson Park (428 ft), John Paul Jones Park (429 ft), and Terry Park (429 ft) keep the deepest water over the concrete apron.',
      },
      {
        q: 'Who manages water levels at Lake Ray Hubbard?',
        a: 'The City of Dallas Water Utilities owns and operates Lake Ray Hubbard Dam, with daily readings published through USGS and TWDB.',
      },
      {
        q: 'Can I export Lake Ray Hubbard levels to Excel?',
        a: 'Yes. Click the free 7-day CSV button below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'sam-rayburn-reservoir-level-2026',
    lakeSlug: 'sam-rayburn-reservoir',
    lakeName: 'Sam Rayburn Reservoir',
    shortLabel: 'Sam Rayburn water level 2026',
    title: 'Sam Rayburn Reservoir Water Level 2026 and Boat Ramps',
    h1: 'Sam Rayburn Reservoir water level and boat ramps in 2026',
    description: 'Compare the 2026 Sam Rayburn Reservoir elevation against its 164.4-foot full pool and USACE Fort Worth boat ramp cutoffs, plus free CSV.',
    agencyName: 'USACE Fort Worth District Sam Rayburn',
    agencyUrl: 'https://www.swf-wc.usace.army.mil/samray/',
    fallbackElevFt: 158.9,
    fallbackFullPoolFt: 164.4,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'USACE SWF / TWDB',
    refPrefix: 's21',
    intro: [
      'Sam Rayburn Reservoir is the largest lake entirely inside Texas, spanning 114,500 surface acres at its 164.4-foot conservation pool. Flood-control storage runs all the way up to 173 feet, while dry East Texas summers can pull the gauge below 158 feet.',
      'Standing timber sits just below the surface across much of the upper Angelina River arm, so a five-foot drop changes safe boat lanes fast. This guide compares current elevation against eight major USACE and county boat ramps.',
    ],
    outlookHeading: 'Launching on Sam Rayburn in 2026',
    outlookBody: [
      'Umphrey Family Pavilion is the tournament hub on Sam Rayburn, holding deep concrete lanes down to 152 feet with huge trailer lots. Mill Creek Park and Twin Dikes near the dam also stay open down to 153 feet.',
      'Upper-lake launches like Hanks Creek and Shirley Creek lose water first once the pool slips under 157 feet. Stay strictly inside marked boat lanes when the lake sits more than four feet below full pool, because stumps appear with zero warning.',
    ],
    ramps: [
      { name: 'Umphrey Family Pavilion Boat Ramp', minFt: 152, agencyNote: 'Deepest tournament-grade launch near Jasper.' },
      { name: 'Mill Creek Park USACE Ramp', minFt: 153, agencyNote: 'Protected south-end Corps launch near the dam.' },
      { name: 'Twin Dikes Park USACE Ramp', minFt: 153, agencyNote: 'Multi-lane concrete ramp close to Sam Rayburn Dam.' },
      { name: 'Cassels-Boykin Park Ramp', minFt: 154, agencyNote: 'Popular mid-lake Angelina County launch.' },
      { name: 'Powell Park Marina Ramp', minFt: 154, agencyNote: 'East-side resort ramp with main-basin access.' },
      { name: 'San Augustine Park USACE Ramp', minFt: 155, agencyNote: 'Mid-lake east shore launch off Highway 147.' },
      { name: 'Hanks Creek Park USACE Ramp', minFt: 156, agencyNote: 'Upper west-shore ramp. Watch timber below 158 ft.' },
      { name: 'Shirley Creek Park Ramp', minFt: 157, agencyNote: 'Northern arm launch. Tight clearance during dry summers.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Sam Rayburn Reservoir?',
        a: 'Normal conservation pool at Sam Rayburn Reservoir is 164.4 feet above sea level, with flood pool topping out at 173 feet.',
      },
      {
        q: 'Which Sam Rayburn boat ramps stay open in low water?',
        a: 'Umphrey Family Pavilion (152 ft), Mill Creek Park (153 ft), and Twin Dikes Park (153 ft) stay open at the lowest elevations.',
      },
      {
        q: 'Who controls releases at Sam Rayburn Dam?',
        a: 'The U.S. Army Corps of Engineers Fort Worth District manages Sam Rayburn Dam for flood control, hydropower, and water supply.',
      },
      {
        q: 'Where can I get Sam Rayburn elevation history as a spreadsheet?',
        a: 'Grab the free 7-day CSV snapshot below or download the 5-year 3-tab CSV and Excel workbook with ramp threshold dates.',
      },
    ],
  },
  {
    slug: 'toledo-bend-water-level-2026',
    lakeSlug: 'toledo-bend',
    lakeName: 'Toledo Bend Reservoir',
    shortLabel: 'Toledo Bend water level 2026',
    title: 'Toledo Bend Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Toledo Bend water level and boat ramps in 2026',
    description: 'Check the live 2026 Toledo Bend Reservoir elevation against its 172-foot full pool and Texas and Louisiana boat ramp cutoffs, plus free CSV.',
    agencyName: 'Sabine River Authority of Texas and Louisiana',
    agencyUrl: 'https://www.sratx.org/reservoir/toledo-bend/',
    refPrefix: 's21',
    intro: [
      'Toledo Bend stretches 65 miles along the Texas and Louisiana border, holding 185,000 surface acres at its 172-foot full pool. Hydropower generation and summer evaporation regularly pull the reservoir down to 167 or 168 feet by autumn.',
      'Even at four feet below full pool, submerged Sabine River timber makes running outside the buoyed boat lanes risky. Below is our live TWDB reading matched against seven major ramps on both the Louisiana and Texas shores.',
    ],
    outlookHeading: 'Boat ramp access on Toledo Bend in 2026',
    outlookBody: [
      'Cypress Bend Park on the Louisiana side and Fin and Feather near the dam reach down to 160 feet, so they stay open through almost any drawdown. Pendleton Bridge on the Texas side holds clean concrete down to 161 feet.',
      'Mid-lake and north-end ramps like Huxley Bay, North Toledo Bend State Park, and San Miguel sit between 163 and 164 feet. Check Sabine River Authority generator schedules if you plan to fish near the dam or run shallow creeks.',
    ],
    ramps: [
      { name: 'Cypress Bend Park Ramp (LA)', minFt: 160, agencyNote: 'Deep tournament-grade Louisiana launch near Many.' },
      { name: 'Fin and Feather Dam Area Ramp (TX)', minFt: 160, agencyNote: 'South-end concrete ramp close to Toledo Bend Dam.' },
      { name: 'Pendleton Bridge Public Launch (TX)', minFt: 161, agencyNote: 'Mid-lake Highway 21 ramp with wide parking.' },
      { name: 'Six Mile Public Boat Ramp (TX)', minFt: 162, agencyNote: 'Protected south-west creek launch off FM 3127.' },
      { name: 'Huxley Bay Marina Ramp (TX)', minFt: 163, agencyNote: 'Upper-mid Texas shore access near Shelbyville.' },
      { name: 'North Toledo Bend State Park Ramp (LA)', minFt: 163, agencyNote: 'Paved state park ramp near Zwolle.' },
      { name: 'San Miguel Park Ramp (LA)', minFt: 164, agencyNote: 'Popular creek-arm launch. Watch stumps below 166 ft.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Toledo Bend Reservoir?',
        a: 'Full pool at Toledo Bend Reservoir is 172 feet above mean sea level at Toledo Bend Dam.',
      },
      {
        q: 'Which Toledo Bend boat ramps are deepest during low water?',
        a: 'Cypress Bend Park (160 ft), Fin and Feather (160 ft), and Pendleton Bridge (161 ft) stay usable at the lowest pool levels.',
      },
      {
        q: 'Where does LakeLevelNow get Toledo Bend water level data?',
        a: 'Live Toledo Bend readings pull from the Texas Water Development Board and Sabine River Authority gauge feed.',
      },
      {
        q: 'Can I download Toledo Bend water level history in CSV or Excel?',
        a: 'Yes. Use the free 7-day CSV button below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'lake-hartwell-water-level-2026',
    lakeSlug: 'lake-hartwell',
    lakeName: 'Lake Hartwell',
    shortLabel: 'Lake Hartwell water level 2026',
    title: 'Lake Hartwell Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Lake Hartwell water level and boat ramps in 2026',
    description: 'Track the 2026 Lake Hartwell elevation at Hartwell Dam against its 660-foot full pool and Georgia and South Carolina USACE boat ramps.',
    agencyName: 'USACE Savannah District Hartwell Dam and Lake',
    agencyUrl: 'https://www.sas.usace.army.mil/About/Divisions-and-Offices/Operations-Division/Hartwell-Dam-and-Lake/',
    fallbackElevFt: 657.6,
    fallbackFullPoolFt: 660,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'USACE SAS / USGS',
    refPrefix: 's21',
    intro: [
      'Lake Hartwell covers 56,000 acres along the Georgia and South Carolina border with a full summer pool of 660 feet. The Savannah District Corps of Engineers normally lowers the lake two to four feet in winter for flood storage, and drought years can push it ten feet lower.',
      'Not every Corps ramp reaches the same depth. We lined up the current Hartwell Dam elevation against eight major Georgia and South Carolina ramps so you don\'t haul a bass boat to a closed lane.',
    ],
    outlookHeading: 'Launching on Lake Hartwell in 2026',
    outlookBody: [
      'Green Pond Landing in Anderson County is the deepest modern launch on Hartwell, with concrete extending down to 642 feet and room for major bass tournaments. Singing Pines and Broyles Recreation Area stay open down to 646 feet.',
      'Upper-river launches like Tugaloo State Park and Twelve Mile sit near 650 feet. They work fine through normal winter drawdowns, though drought years below 652 feet push most traffic back toward Green Pond and Paynes Creek.',
    ],
    ramps: [
      { name: 'Green Pond Landing and Event Center (SC)', minFt: 642, agencyNote: 'Deepest multi-lane tournament ramp on Lake Hartwell.' },
      { name: 'Singing Pines Recreation Area (SC)', minFt: 646, agencyNote: 'USACE paved ramp near Clemson and Seneca River.' },
      { name: 'Broyles Recreation Area (SC)', minFt: 646, agencyNote: 'Mid-lake Corps ramp near Portman Marina.' },
      { name: 'Paynes Creek Recreation Area (GA)', minFt: 647, agencyNote: 'Reliable Georgia-side USACE concrete launch.' },
      { name: 'Big Oaks Recreation Area (GA)', minFt: 648, agencyNote: 'Close to Hartwell Dam off Highway 29.' },
      { name: 'Sadlers Creek State Park Ramp (SC)', minFt: 649, agencyNote: 'Peninsula state park launch with two ramps.' },
      { name: 'Tugaloo State Park Ramp (GA)', minFt: 650, agencyNote: 'Upper Tugaloo arm launch. Watch winter drought levels.' },
      { name: 'Twelve Mile Recreation Area (SC)', minFt: 650, agencyNote: 'Popular Clemson-area ramp off Highway 133.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Hartwell?',
        a: 'Full summer pool at Lake Hartwell is 660 feet above sea level at Hartwell Dam.',
      },
      {
        q: 'Which Lake Hartwell boat ramp stays open at the lowest level?',
        a: 'Green Pond Landing in South Carolina reaches down to 642 feet, making it the deepest public concrete launch on the lake.',
      },
      {
        q: 'Who operates Hartwell Dam and sets the water level?',
        a: 'The U.S. Army Corps of Engineers Savannah District manages Hartwell Dam under the Savannah River Basin drought and flood manual.',
      },
      {
        q: 'Can I get Lake Hartwell water levels in CSV and Excel format?',
        a: 'Yes. Download the free 7-day CSV snapshot below or grab the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'lake-murray-water-level-2026',
    lakeSlug: 'lake-murray',
    lakeName: 'Lake Murray',
    shortLabel: 'Lake Murray water level 2026',
    title: 'Lake Murray Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Lake Murray water level and boat ramps in 2026',
    description: 'Check the 2026 Lake Murray elevation against its 360-foot full pool, Dominion Energy winter drawdowns, and South Carolina public boat ramps.',
    agencyName: 'Dominion Energy and South Carolina DNR',
    agencyUrl: 'https://www.dominionenergy.com/lakes-and-recreation/lake-murray-sc',
    fallbackElevFt: 356.2,
    fallbackFullPoolFt: 360,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'Dominion / USGS',
    refPrefix: 's21',
    intro: [
      'Lake Murray holds 50,000 surface acres west of Columbia, South Carolina, with a 360-foot full pool at Saluda Dam. Dominion Energy usually keeps summer water near 358 feet and steps the lake down to 354 or 355 feet each winter.',
      'Periodic deeper drawdowns for shoreline maintenance can drop the pool toward 350 feet, which puts upper-lake ramps on the edge. Below is the current elevation matched against seven public South Carolina boat ramps.',
    ],
    outlookHeading: 'Seasonal ramp access on Lake Murray in 2026',
    outlookBody: [
      'Dreher Island State Park is the deepest public launch on Lake Murray, staying open down to 346 feet across multiple paved lanes. The Lake Murray Public Park ramp on the north side of the dam holds concrete down to 348 feet.',
      'Upper-river landings like Kempson Bridge and Buffalo Creek sit between 351 and 352 feet. They handle normal winter pool cleanly, though heavy drawdown winters require shifting launch plans down toward Dreher Island or Larry Koon Landing.',
    ],
    ramps: [
      { name: 'Dreher Island State Park Ramp', minFt: 346, agencyNote: 'Deepest public tournament launch on Lake Murray.' },
      { name: 'Lake Murray Public Park (North Shore Dam)', minFt: 348, agencyNote: 'Dominion Energy ramp near Irmo with large parking lot.' },
      { name: 'Larry Koon Landing (SC DNR)', minFt: 349, agencyNote: 'Free public ramp on the south-west shore.' },
      { name: 'Hilton Recreation Area Ramp', minFt: 350, agencyNote: 'North-shore concrete ramp near Chapin.' },
      { name: 'Putman\'s Landing (SC DNR)', minFt: 350, agencyNote: 'Mid-lake south shore access off Highway 378.' },
      { name: 'Buffalo Creek Landing', minFt: 351, agencyNote: 'Upper-lake ramp near Prosperity.' },
      { name: 'Kempson Bridge Landing (SC DNR)', minFt: 352, agencyNote: 'Saluda River arm launch. Watch depth during deep drawdowns.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Murray?',
        a: 'Full pool at Lake Murray is 360 feet above sea level, though Dominion Energy typically holds summer water around 358 feet.',
      },
      {
        q: 'How low does Lake Murray drop in winter?',
        a: 'Standard winter target pool sits around 354 to 355 feet, with occasional deeper maintenance drawdowns announced in advance by Dominion Energy.',
      },
      {
        q: 'Which Lake Murray boat ramps stay open during deep drawdowns?',
        a: 'Dreher Island State Park (346 ft) and Lake Murray Public Park at the dam (348 ft) stay open at the lowest elevations.',
      },
      {
        q: 'Can I download Lake Murray water level data as CSV or Excel?',
        a: 'Yes. Grab the free 7-day CSV snapshot below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'lake-norman-water-level-2026',
    lakeSlug: 'lake-norman',
    lakeName: 'Lake Norman',
    shortLabel: 'Lake Norman water level 2026',
    title: 'Lake Norman Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Lake Norman water level and boat ramps in 2026',
    description: 'Check the 2026 Lake Norman water level in both 760-foot MSL and Duke Energy 100-foot pond scale against North Carolina public boat ramps.',
    agencyName: 'Duke Energy Lake Services and NCWRC',
    agencyUrl: 'https://lakes.duke-energy.com/',
    fallbackElevFt: 757.4,
    fallbackFullPoolFt: 760,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'Duke Energy / USGS',
    refPrefix: 's21',
    intro: [
      'Lake Norman is North Carolina\'s largest man-made lake, sitting at 760 feet above mean sea level at Cowans Ford Dam. Duke Energy also reports that same full-pool mark as 100.0 feet on its local pond-level scale, so 757.4 feet MSL equals 97.4 on the Duke app.',
      'Most summers stay between 757 and 759 feet, while winter targets dip closer to 756 feet. Below is the current elevation compared against eight public county and NC Wildlife Resources Commission ramps.',
    ],
    outlookHeading: 'Where to launch on Lake Norman in 2026',
    outlookBody: [
      'Blythe Landing in Huntersville is the deepest public ramp on the south end, running concrete lanes down to 751 feet. Ramsey Creek Park, Pinnacle Access, and McCrary Creek all hold usable depth down to 752 feet.',
      'Northern Catawba River ramps like Long Island and Stumpy Creek sit near 754 feet. They stay wide open in normal years, though drought drawdowns below 755 feet make backing larger wakeboats tricky on those shallower aprons.',
    ],
    ramps: [
      { name: 'Blythe Landing Park Ramp (Mecklenburg)', minFt: 751, agencyNote: 'Six-lane south-end launch near Huntersville.' },
      { name: 'Ramsey Creek Park Ramp', minFt: 752, agencyNote: 'Popular Cornelius launch with paved trailer lots.' },
      { name: 'Pinnacle Access Area (NCWRC)', minFt: 752, agencyNote: 'Free state ramp off Highway 150 near Mooresville.' },
      { name: 'McCrary Creek Access Area (NCWRC)', minFt: 752, agencyNote: 'Mid-lake free launch on the east side.' },
      { name: 'Beatty\'s Ford Park Ramp (Lincoln)', minFt: 753, agencyNote: 'West-shore launch near Denver with courtesy docks.' },
      { name: 'Hager Creek Access Area (NCWRC)', minFt: 753, agencyNote: 'Mid-lake west shore state access.' },
      { name: 'Stumpy Creek Park Ramp (Iredell)', minFt: 754, agencyNote: 'North-east shore launch near Mooresville.' },
      { name: 'Long Island Access Area (NCWRC)', minFt: 754, agencyNote: 'Upper Catawba arm ramp. Shallow below 755 ft.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Lake Norman in feet and on the Duke Energy scale?',
        a: 'Full pool at Lake Norman is 760 feet above mean sea level, which equals 100.0 feet on Duke Energy\'s local pond-level scale.',
      },
      {
        q: 'Which Lake Norman public boat ramps stay open in low water?',
        a: 'Blythe Landing (751 ft), Ramsey Creek (752 ft), and Pinnacle Access Area (752 ft) carry the deepest public launch lanes.',
      },
      {
        q: 'Does Lake Norman have a big winter drawdown?',
        a: 'No. Duke Energy usually keeps Lake Norman within two to four feet of full pool year-round, targeting roughly 756 to 757 feet in winter.',
      },
      {
        q: 'Can I download Lake Norman water levels as a CSV or Excel workbook?',
        a: 'Yes. Grab the free 7-day CSV snapshot below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'smith-mountain-lake-level-2026',
    lakeSlug: 'smith-mountain-lake',
    lakeName: 'Smith Mountain Lake',
    shortLabel: 'Smith Mountain Lake level 2026',
    title: 'Smith Mountain Lake Water Level 2026 and Boat Ramps',
    h1: 'Smith Mountain Lake water level and boat ramps in 2026',
    description: 'Track the 2026 Smith Mountain Lake elevation against its 795-foot full pool and Virginia DWR public boat ramp cutoffs, plus free CSV.',
    agencyName: 'Appalachian Power and Virginia DWR',
    agencyUrl: 'https://www.smithmountainproject.com/',
    fallbackElevFt: 793.8,
    fallbackFullPoolFt: 795,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'Appalachian Power / USGS',
    refPrefix: 's21',
    intro: [
      'Smith Mountain Lake sits in Virginia\'s Blue Ridge foothills with a normal full pool of 795 feet above sea level. Because Appalachian Power runs a pumped-storage hydro project with Leesville Lake below it, the water stays inside a tight band between 793 and 795 feet most of the year.',
      'Even a two-foot dip matters at narrow creek ramps and private docks along the Roanoke and Blackwater arms. This guide compares current elevation against seven public Virginia boat ramps.',
    ],
    outlookHeading: 'Boat ramp access on Smith Mountain Lake in 2026',
    outlookBody: [
      'Smith Mountain Lake State Park on the north shore is the deepest public ramp, staying clear down to 787 feet with wide turnaround space. Penhook and Anthony Ford cover the southern Blackwater and Roanoke basins down to 788 feet.',
      'Upper-river launches like Oak Grove and Hardy Ford sit between 789 and 790 feet. They rarely close in normal weather, though spring runoff can push debris into the upper Roanoke arm and temporarily hold water above 796 feet.',
    ],
    ramps: [
      { name: 'Smith Mountain Lake State Park Ramp', minFt: 787, agencyNote: 'Deepest public launch with large trailer lot near Huddleston.' },
      { name: 'Penhook Boat Ramp (VDWR)', minFt: 788, agencyNote: 'Free state launch on the south-east shore.' },
      { name: 'Anthony Ford Boat Ramp (VDWR)', minFt: 788, agencyNote: 'Roanoke arm ramp near Moneta.' },
      { name: 'Hales Ford Parkway Marina Area', minFt: 788, agencyNote: 'Central-lake launch near Route 122 bridge. Fee applies.' },
      { name: 'Hardy Ford Boat Ramp (VDWR)', minFt: 789, agencyNote: 'Upper Roanoke arm public ramp.' },
      { name: 'Scruggs Boat Ramp (VDWR)', minFt: 789, agencyNote: 'Blackwater arm concrete ramp near Westlake.' },
      { name: 'Oak Grove Boat Ramp (VDWR)', minFt: 790, agencyNote: 'Upper Blackwater launch. Shallow cove below 791 ft.' },
    ],
    faqs: [
      {
        q: 'What is full pool at Smith Mountain Lake?',
        a: 'Full pond at Smith Mountain Lake is 795 feet above mean sea level at Smith Mountain Dam.',
      },
      {
        q: 'Why does Smith Mountain Lake stay so close to full pool?',
        a: 'Appalachian Power pumps water back up from Leesville Lake during off-peak hours, keeping Smith Mountain Lake within roughly two feet of 795 feet.',
      },
      {
        q: 'Which public ramp on Smith Mountain Lake has the deepest launch?',
        a: 'Smith Mountain Lake State Park (787 ft) and Penhook Boat Ramp (788 ft) offer the deepest public concrete lanes.',
      },
      {
        q: 'Can I export Smith Mountain Lake elevation history in CSV or Excel?',
        a: 'Yes. Use the free 7-day CSV button below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'lake-cumberland-water-level-2026',
    lakeSlug: 'lake-cumberland',
    lakeName: 'Lake Cumberland',
    shortLabel: 'Lake Cumberland water level 2026',
    title: 'Lake Cumberland Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Lake Cumberland water level and boat ramps in 2026',
    description: 'Check the 2026 Lake Cumberland elevation at Wolf Creek Dam against its 723-foot summer pool, winter drawdown, and Kentucky public ramps.',
    agencyName: 'USACE Nashville District Lake Cumberland',
    agencyUrl: 'https://www.lrn.usace.army.mil/Locations/Lakes/Lake-Cumberland/',
    fallbackElevFt: 708.5,
    fallbackFullPoolFt: 723,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'USACE LRN / USGS',
    refPrefix: 's21',
    intro: [
      'Lake Cumberland moves more vertically than almost any reservoir in the eastern United States. Summer power pool reaches 723 feet at Wolf Creek Dam, winter flood-storage drawdown targets roughly 705 to 710 feet, and big spring storms can push water past 740 feet.',
      'Those 15-to-30-foot seasonal swings dictate which ramps sit dry and which parking lots flood. Below is the current elevation compared against seven major public and resort ramps from Jamestown to Somerset.',
    ],
    outlookHeading: 'Handling seasonal swings on Lake Cumberland in 2026',
    outlookBody: [
      'Lake Cumberland State Resort Park near Jamestown carries concrete all the way down to 675 feet, built to handle deep winter drawdowns with ease. Conley Bottom and Grider Hill hold solid lanes down to 680 feet.',
      'Upper-end ramps near Somerset like Waitsboro and Fishing Creek sit between 685 and 688 feet. They stay open through normal winter pool, though heavy spring rain above 730 feet can submerge lower parking aprons and courtesy docks.',
    ],
    ramps: [
      { name: 'Lake Cumberland State Resort Park Ramp', minFt: 675, agencyNote: 'Deepest west-end ramp near Jamestown and Wolf Creek Dam.' },
      { name: 'Conley Bottom Resort Public Ramp', minFt: 680, agencyNote: 'Mid-lake south shore ramp near Monticello.' },
      { name: 'Grider Hill Dock Public Ramp', minFt: 680, agencyNote: 'Deep south-west creek launch with paved lanes.' },
      { name: 'General Burnside Island State Park Ramp', minFt: 682, agencyNote: 'East-end concrete ramp near Burnside.' },
      { name: 'Lee\'s Ford Marina Public Ramp', minFt: 682, agencyNote: 'Popular Somerset-area launch with courtesy docks.' },
      { name: 'Waitsboro Recreation Area (USACE)', minFt: 685, agencyNote: 'Corps ramp near Somerset. Watch high-water lots above 730 ft.' },
      { name: 'Fishing Creek Recreation Area (USACE)', minFt: 688, agencyNote: 'Upper-lake launch. Shallow approach during deep drawdowns.' },
    ],
    faqs: [
      {
        q: 'What is summer pool at Lake Cumberland?',
        a: 'Normal summer power pool at Lake Cumberland is 723 feet above sea level at Wolf Creek Dam.',
      },
      {
        q: 'How low does Lake Cumberland go in winter?',
        a: 'USACE Nashville District draws Lake Cumberland down toward 705 to 710 feet between November and March to hold spring flood runoff.',
      },
      {
        q: 'Which Lake Cumberland boat ramps stay open year-round?',
        a: 'Lake Cumberland State Resort Park (675 ft), Conley Bottom (680 ft), and General Burnside Island (682 ft) stay well underwater all year.',
      },
      {
        q: 'Can I download Lake Cumberland water levels in Excel or CSV?',
        a: 'Yes. Grab the free 7-day CSV snapshot below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
  {
    slug: 'bull-shoals-lake-water-level-2026',
    lakeSlug: 'bull-shoals-lake',
    lakeName: 'Bull Shoals Lake',
    shortLabel: 'Bull Shoals water level 2026',
    title: 'Bull Shoals Lake Water Level 2026 and Boat Ramp Cutoffs',
    h1: 'Bull Shoals Lake water level and boat ramps in 2026',
    description: 'Track the 2026 Bull Shoals Lake elevation against its 659-foot power pool and Arkansas and Missouri USACE boat ramp cutoffs, plus free CSV.',
    agencyName: 'USACE Little Rock District Bull Shoals Lake',
    agencyUrl: 'https://www.swl.usace.army.mil/Missions/Recreation/Lakes/Bull-Shoals-Lake/',
    fallbackElevFt: 657.4,
    fallbackFullPoolFt: 659,
    fallbackAsOf: '2026-12-01',
    fallbackSource: 'USACE SWL / USGS',
    refPrefix: 's21',
    intro: [
      'Bull Shoals Lake straddles the Arkansas and Missouri Ozarks with a normal power pool of 659 feet above sea level. Flood storage reaches all the way to 695 feet, so wet Ozark springs routinely lift the surface 15 to 25 feet above normal.',
      'High water closes more ramps on Bull Shoals than low water does, because flooded roads cut off upper parking lots. Below is the current elevation matched against seven major USACE and state park ramps on both sides of the border.',
    ],
    outlookHeading: 'Launching on Bull Shoals Lake in 2026',
    outlookBody: [
      'Dam Site Park near Bull Shoals Dam and Lakeview Park carry deep concrete aprons down to 635 and 638 feet, staying clear through dry Ozark autumns. Lead Hill and Buck Creek cover the central lake down to 640 and 642 feet.',
      'On the Missouri side, Pontiac Cove and Theodosia sit between 644 and 645 feet. Whenever spring storms push Bull Shoals past 675 feet, check USACE Little Rock flood notices before towing, because many courtesy docks float off their anchor cables.',
    ],
    ramps: [
      { name: 'Dam Site Park USACE Ramp (AR)', minFt: 635, agencyNote: 'Deepest lower-lake concrete launch next to Bull Shoals Dam.' },
      { name: 'Lakeview Park USACE Ramp (AR)', minFt: 638, agencyNote: 'Wide multi-lane Corps ramp near Mountain Home.' },
      { name: 'Lead Hill Park USACE Ramp (AR)', minFt: 640, agencyNote: 'Central-lake ramp with large campground and parking.' },
      { name: 'Buck Creek Park USACE Ramp (AR)', minFt: 642, agencyNote: 'Mid-lake concrete launch near Protem.' },
      { name: 'Highway 125 Marina Area Ramp (MO)', minFt: 642, agencyNote: 'Peel Ferry area launch with main-channel access.' },
      { name: 'Pontiac Cove Park Ramp (MO)', minFt: 644, agencyNote: 'Popular Missouri bass ramp. Watch high-water parking.' },
      { name: 'Theodosia Marina and Spring Creek Ramp (MO)', minFt: 645, agencyNote: 'Upper-lake Missouri launch off Highway 160.' },
    ],
    faqs: [
      {
        q: 'What is normal power pool at Bull Shoals Lake?',
        a: 'Normal power pool at Bull Shoals Lake is 659 feet above sea level, with flood pool extending up to 695 feet.',
      },
      {
        q: 'Which Bull Shoals boat ramps stay open during low water?',
        a: 'Dam Site Park (635 ft), Lakeview Park (638 ft), and Lead Hill Park (640 ft) have the deepest concrete lanes on the lake.',
      },
      {
        q: 'Do Bull Shoals boat ramps close during high water?',
        a: 'Yes. USACE Little Rock District closes low-lying courtesy docks and parking lots when spring flood storage climbs above 675 to 680 feet.',
      },
      {
        q: 'Can I download Bull Shoals Lake water levels as CSV or Excel?',
        a: 'Yes. Click the free 7-day CSV snapshot button below or download the 5-year 3-tab CSV and Excel workbook.',
      },
    ],
  },
];
