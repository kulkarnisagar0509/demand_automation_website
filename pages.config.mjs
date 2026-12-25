// Internal pages built from the content document (Part 6) with their SEO metadata (Part 7.1).
// `npm run pages` writes one static HTML file per entry (`<path>index.html`) so every page ships its
// own title, description and canonical URL; vite.config.js builds each file as a separate entry.
// `page` is passed to the entry script (data-page on #root) to pick the content to render.

export const SITE_PAGES = [
  {
    page: 'about',
    path: 'about-us/',
    entry: 'about',
    title: 'About Demand Automation | Automation & Control Panel Firm, Sinnar',
    description:
      'Demand Automation is a Sinnar, Nashik firm that builds control panels and automated machines, and supplies and services automation equipment.',
  },
  {
    page: 'solutions',
    path: 'solutions/',
    entry: 'solutions',
    title: 'Industrial Automation Solutions in Nashik | Demand Automation',
    description:
      'Control panels, HMI/SCADA, conveyors, special purpose machines, assembly lines, automation services and component supply from one Sinnar-based team.',
  },
  {
    page: 'service-plc',
    path: 'solutions/plc-control-panels/',
    entry: 'service',
    title: 'PLC Control Panel Manufacturer & PLC Programming in Nashik',
    description:
      'PLC control panels designed, wired and programmed in Sinnar, Nashik, with HMI screens, commissioning and support included.',
  },
  {
    page: 'service-vfd',
    path: 'solutions/vfd-control-panels/',
    entry: 'service',
    title: 'VFD Control Panel Manufacturer in Nashik | Demand Automation',
    description:
      'VFD and AC drive panels for pumps, fans, conveyors, compressors and actuators, built, wired and set up in Sinnar, Nashik.',
  },
  {
    page: 'service-electrical',
    path: 'solutions/electrical-control-panels/',
    entry: 'service',
    title: 'Electrical Control & Distribution Panels in Nashik | Demand Automation',
    description:
      'Power distribution, motor starter, pump, fan, tank-level and monitoring panels built in Sinnar, Nashik to suit your load, site and application.',
  },
  {
    page: 'service-hmi',
    path: 'solutions/hmi-scada-remote-monitoring/',
    entry: 'service',
    title: 'HMI Programming, SCADA & Remote Monitoring in Nashik',
    description:
      'HMI screens, SCADA for pumps and plants, and remote monitoring for machines and panels, from an automation team in Sinnar, Nashik.',
  },
  {
    page: 'service-conveyors',
    path: 'solutions/conveyor-systems/',
    entry: 'service',
    title: 'Conveyor System Manufacturer in Nashik | Demand Automation',
    description:
      'Belt, roller, chain and other conveyors with PLC/VFD control, designed and built in Sinnar, Nashik for manufacturing, assembly and packaging lines.',
  },
  {
    page: 'service-spm',
    path: 'solutions/special-purpose-machines/',
    entry: 'service',
    title: 'Special Purpose Machine (SPM) Manufacturer in Nashik',
    description:
      'Custom special purpose machines designed and built in Sinnar, Nashik to automate specific operations, reduce rejection and raise output per operator.',
  },
  {
    page: 'service-assembly',
    path: 'solutions/assembly-lines/',
    entry: 'service',
    title: 'Assembly Line Automation, Poka-Yoke & Testing | Nashik',
    description:
      'Semi-automatic and fully automatic assembly stations and lines with poka-yoke error-proofing and test stations, built in Sinnar, Nashik.',
  },
  {
    page: 'service-support',
    path: 'solutions/automation-services/',
    entry: 'service',
    title: 'Automation Commissioning, Troubleshooting & AMC in Nashik',
    description:
      'Installation, commissioning, troubleshooting, upgrades and annual maintenance contracts for control panels, PLCs, drives and machines.',
  },
  {
    page: 'service-supply',
    path: 'solutions/automation-products-supply/',
    entry: 'service',
    title: 'PLC, VFD & HMI Supplier in Nashik | Automation Parts Supply',
    description:
      'Supply of PLCs, VFDs, HMIs, cables and panel hardware, with part selection and compatibility checks from engineers in Sinnar, Nashik.',
  },
  {
    page: 'industries',
    path: 'industries/',
    entry: 'industries',
    title: 'Industries We Serve | Automation for Manufacturing & Utilities',
    description:
      'Automation, control panels and machines for manufacturing, water treatment, process heating and building utilities in the Nashik region.',
  },
  {
    page: 'faqs',
    path: 'faqs/',
    entry: 'faqs',
    title: 'FAQs | Control Panels, PLC Programming & Automation | Demand Automation',
    description:
      'Answers on control panels, PLC and VFD work, machines, quotes, payment and service from Demand Automation, Malegaon MIDC, Sinnar.',
  },
  {
    page: 'contact',
    path: 'contact/',
    entry: 'contact',
    title: 'Contact Demand Automation | Malegaon MIDC, Sinnar, Nashik',
    description:
      'Call or send your requirement to Demand Automation, Plot B-6, Malegaon MIDC, Sinnar, Nashik 422113. Request a quote for panels or machines.',
    localBusiness: true,
  },
  {
    page: 'thank-you',
    path: 'thank-you/',
    entry: 'thank-you',
    title: 'Thank You | Demand Automation',
    description: 'We have received your requirement.',
    noindex: true,
  },
];
