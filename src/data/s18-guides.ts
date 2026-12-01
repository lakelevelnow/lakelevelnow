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
];
