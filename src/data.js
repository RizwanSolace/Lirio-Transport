export const SERVICES = [
  {
    code: 'LTL',
    name: 'Less-than-Truckload',
    short: 'Ship palletized freight without booking an entire trailer.',
    long: 'Palletized and crated freight moved across the United States. Dock-to-dock or to the door, with delivery appointments when your receiver needs one.',
    points: ['Pallets and crates', 'Dock or door delivery', 'Delivery appointments'],
  },
  {
    code: 'RFR',
    name: 'Reefer Loads',
    short: 'Temperature-controlled transportation for refrigerated freight.',
    long: 'Protect temperature-sensitive freight with refrigerated trailer service. Share your commodity and required temperature range so dispatch can coordinate the right equipment and delivery plan.',
    points: ['Temperature-controlled freight', 'Refrigerated trailer service', 'Planned pickup and delivery'],
  },
  {
    code: 'FTL',
    name: 'Full Truckload',
    short: 'Dedicated truck capacity for larger shipments.',
    long: 'Book a full trailer for freight that needs dedicated capacity and a direct route. Dispatch can help coordinate equipment, pickup timing and delivery requirements.',
    points: ['Dedicated trailer capacity', 'Direct pickup to delivery', 'Flexible equipment planning'],
  },
  {
    code: 'APP',
    name: 'Appliance Delivery and Installation',
    short: 'Convenient delivery, placement and installation for your customers.',
    long: 'Washers, ranges, refrigerators and more. We deliver, set the appliance in place and install it, including stairs and tight access.',
    points: ['Placement and hookup', 'Stairs and tight access', 'Packaging removed'],
  },
  {
    code: 'NDS',
    name: 'National Distribution',
    short: 'Coordinated multi-stop and long-haul service for growing businesses.',
    long: 'Planned routes and recurring schedules for businesses that ship every week. One carrier from the first pickup to the last drop.',
    points: ['Multi-stop routes', 'Long-haul lanes', 'Recurring schedules'],
  },
  {
    code: 'ODD',
    name: 'On Demand Delivery',
    short: 'Responsive courier service for time-sensitive shipments.',
    long: 'Residential and commercial courier for the shipment that cannot wait. Direct delivery with no transfers.',
    points: ['Same-day pickup', 'Direct, no transfers', 'Residential and business'],
  },
  {
    code: 'FAS',
    name: 'Furniture Assembly',
    short: 'Furniture delivered, assembled and placed where it belongs.',
    long: 'We deliver, unbox and assemble furniture for homes and offices, then take the packaging with us.',
    points: ['In-room assembly', 'Home and office', 'Debris taken away'],
  },
]

export const VALUES = [
  { title: 'Responsive service', text: 'We make it simple to request a delivery and stay in touch throughout the shipment.' },
  { title: 'Five years of experience', text: 'Our team brings five years of experience serving businesses and households.' },
  { title: 'Clear communication', text: 'We keep you informed and are ready to answer questions along the way.' },
  { title: 'Careful handling', text: 'We treat every shipment with care and work to meet the agreed delivery window.' },
]

export const STEPS = [
  { title: 'Request a rate', text: 'Send pickup and delivery ZIPs, weight and the service you need. It takes about a minute.' },
  { title: 'We dispatch', text: 'A dispatcher confirms the rate and a pickup window, then assigns the right truck and crew.' },
  { title: 'Delivered on time', text: 'Your freight is picked up, moved and delivered, with a signed proof of delivery.' },
]
