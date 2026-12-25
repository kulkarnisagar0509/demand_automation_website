// Photo registry. Files are generated into /public/images by `npm run images`.
// `stock: true` marks a temporary licensed stock photo (Pexels licence) that does NOT show
// Demand Automation's own work. Such photos carry a "Representative photo" label on the page.
// Replace each with a real project photo, then set `stock: false` and update the alt text.

const WIDTHS = [480, 800, 1200, 1600];

function photo(name, { alt, width, height, stock = true, source }) {
  return {
    src: `/images/${name}-800.webp`,
    srcSet: WIDTHS.map((w) => `/images/${name}-${w}.webp ${w}w`).join(', '),
    alt,
    width,
    height,
    stock,
    source,
  };
}

export const images = {
  hero: photo('hero-operator-hmi', {
    alt: 'Operator in blue safety workwear and hard hat standing at a machine control panel with HMI screens on a factory floor',
    width: 2400, height: 1597,
    source: 'https://www.pexels.com/photo/32845696/',
  }),
  engineerPanel: photo('hero-engineer-panel', {
    alt: 'Engineer in a blue hard hat checking wiring inside an open industrial control panel',
    width: 2400, height: 3188,
    source: 'https://www.pexels.com/photo/electrician-working-with-cables-21812143/',
  }),
  panelInterior: photo('panel-interior', {
    alt: 'Inside an electrical control panel with terminal blocks, breakers and colour-coded wiring',
    width: 2400, height: 1732,
    source: 'https://www.pexels.com/photo/detailed-interior-of-an-electrical-control-panel-28942196/',
  }),
  relayRow: photo('relay-row', {
    alt: 'Row of labelled relays mounted on DIN rail inside a control panel',
    width: 2400, height: 1597,
    source: 'https://www.pexels.com/photo/close-up-of-boxes-with-wires-19841115/',
  }),
  hmiEstop: photo('hmi-estop', {
    alt: 'Machine control cabinet with an HMI touch screen and an emergency stop button',
    width: 2400, height: 1600,
    source: 'https://www.pexels.com/photo/industrial-control-panel-with-safety-features-34194580/',
  }),
  mccLineup: photo('mcc-lineup', {
    alt: 'Line-up of blue motor control and drive panels in an electrical room',
    width: 2400, height: 3200,
    source: 'https://www.pexels.com/photo/industrial-electrical-control-panel-room-39639325/',
  }),
  conveyorLine: photo('conveyor-line', {
    alt: 'Long powered roller conveyor running through a factory floor',
    width: 2400, height: 1600,
    source: 'https://www.pexels.com/search/conveyor%20belt%20factory/ (photo 13974251)',
  }),
  pickPlace: photo('pick-place-station', {
    alt: 'Pneumatic pick-and-place station with linear slides above a conveyor',
    width: 2400, height: 1800,
    source: 'https://www.pexels.com/search/automated%20assembly%20line/ (photo 16647824)',
  }),
  rotaryAssembly: photo('rotary-assembly', {
    alt: 'Rotary indexing table with clamping fixtures on an assembly station',
    width: 2400, height: 1594,
    source: 'https://www.pexels.com/search/automated%20assembly%20line/ (photo 17937669)',
  }),
  multimeter: photo('multimeter-troubleshooting', {
    alt: 'Technician in insulated gloves testing a control panel circuit with a multimeter',
    width: 2400, height: 1266,
    source: 'https://www.pexels.com/search/electrical%20control%20panel/ (photo 14319099)',
  }),
};
