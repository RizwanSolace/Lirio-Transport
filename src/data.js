export const SERVICES = [
  {
    code: 'LTL',
    name: 'Less-than-Truckload',
    short: 'Share a trailer and pay only for the space you use.',
    long: 'Palletized and crated freight moved on scheduled lanes out of Milwaukee. Dock-to-dock or to the door, with delivery appointments when your receiver needs one.',
    points: ['Pallets and crates', 'Dock or door delivery', 'Delivery appointments'],
  },
  {
    code: 'APP',
    name: 'Appliance Delivery and Installation',
    short: 'Delivered, placed and installed by a trained crew.',
    long: 'Washers, ranges, refrigerators and more. We deliver, set the appliance in place and install it, including stairs and tight access.',
    points: ['Placement and hookup', 'Stairs and tight access', 'Packaging removed'],
  },
  {
    code: 'NDS',
    name: 'National Distribution',
    short: 'Multi-stop and long-haul distribution for retailers and manufacturers.',
    long: 'Planned routes and recurring schedules for businesses that ship every week. One carrier from the first pickup to the last drop.',
    points: ['Multi-stop routes', 'Long-haul lanes', 'Recurring schedules'],
  },
  {
    code: 'ODD',
    name: 'On Demand Delivery',
    short: 'A driver when you need one. Same-day courier available.',
    long: 'Residential and commercial courier for the shipment that cannot wait. Direct delivery with no transfers.',
    points: ['Same-day pickup', 'Direct, no transfers', 'Residential and business'],
  },
  {
    code: 'FAS',
    name: 'Furniture Assembly',
    short: 'Unboxed and built in the room you want it.',
    long: 'We deliver, unbox and assemble furniture for homes and offices, then take the packaging with us.',
    points: ['In-room assembly', 'Home and office', 'Debris taken away'],
  },
]

export const VALUES = [
  { title: 'Fast turnaround', text: 'Our process is fast, easy and effortless, from the first call to the signed delivery.' },
  { title: '5 years of experience', text: 'Five years developing and refining an excellent delivery service for all of our customers.' },
  { title: 'Excellent customer service', text: 'We guide you through the whole delivery process and gladly answer any question you may have.' },
  { title: 'Punctuality and responsibility', text: 'We make sure your cargo and deliveries arrive on time, no matter where they need to go.' },
]

export const LANES = [
  ['Milwaukee', 'origin'],
  ['Madison', '~80 mi'],
  ['Chicago', '~92 mi'],
  ['Green Bay', '~118 mi'],
  ['Indianapolis', '~290 mi'],
  ['Minneapolis', '~340 mi'],
]

export const STEPS = [
  { title: 'Request a rate', text: 'Send pickup and delivery ZIPs, weight and the service you need. It takes about a minute.' },
  { title: 'We dispatch', text: 'A dispatcher confirms the rate and a pickup window, then assigns the right truck and crew.' },
  { title: 'Delivered on time', text: 'Your freight is picked up, moved and delivered, with a signed proof of delivery.' },
]
