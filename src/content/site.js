// Homepage content. Source: "Client_Website_Content_Analysis_and_Final_Copy.docx" (section 6.1)
// and the homepage brief. Items wrapped in pending() are waiting for client confirmation;
// see CONTENT-CHECKLIST.md for the full list.
import { confirmed, pending } from './confirm.js';

export const company = {
  name: 'Demand Automation',
  phone: { display: '+91 83085 33385', tel: '+918308533385' },
  email: pending('salesdemandautomation@gmail.com', {
    note: 'Three Gmail addresses are in use. Confirm which one receives quote requests.',
  }),
  // Digits only, with country code, for wa.me links.
  whatsapp: pending('918308533385', {
    note: 'Assumed to be the main mobile number. Confirm the WhatsApp number.',
  }),
  gst: '27BATPL1355D1ZM',
  address: {
    line1: 'Plot No. B-6, Malegaon MIDC',
    line2: 'Sinnar, Nashik 422113',
    short: 'Plot B-6, Malegaon MIDC, Sinnar',
    full: 'Plot No. B-6, Malegaon MIDC, Sinnar, Nashik 422113',
  },
  since: pending('2019', { note: 'Website says 2019, IndiaMART says 2020.' }),
  indiamart: pending(
    { rating: '4.7', count: 22, url: 'https://m.indiamart.com/demand-automation/' },
    { note: 'Confirm the current rating, review count and profile URL before launch.' },
  ),
};

// Internal pages. While a page is not ready, links to it point at the matching homepage section
// (`anchor`) or are hidden (`anchor: null`). Projects waits for at least six verified projects.
export const pages = {
  solutions: { ready: true, anchor: '/#solutions', href: '/solutions/' },
  industries: { ready: true, anchor: '/#applications', href: '/industries/' },
  projects: { ready: false, anchor: null, href: '/projects/' },
  about: { ready: true, anchor: '/#about', href: '/about-us/' },
  faqs: { ready: true, anchor: '/#faq', href: '/faqs/' },
  contact: { ready: true, anchor: '/#contact', href: '/contact/' },
  thankYou: { ready: true, anchor: null, href: '/thank-you/' },
};

// The quote form lives on the Contact page. The homepage keeps its own copy in the closing
// section, so quote links there stay on the page.
const onHome = typeof window !== 'undefined' && window.location.pathname === '/';
export const QUOTE_HREF = onHome ? '/#quote' : '/contact/#quote';

export const hero = {
  eyebrow: 'Industrial Automation · Sinnar, Nashik',
  title: 'Control Panels & Industrial Automation',
  lead:
    'PLC and VFD control panels, machine automation, conveyors and special purpose machines—designed, built and commissioned for your industrial requirements.',
};

// Homepage About section. Copy from the content doc, section 6.2 (About Us page), using only
// the parts that need no confirmation. Founder, headcount and handover details stay out until confirmed.
export const about = {
  title: 'About Demand Automation',
  lead: 'An automation and control panel firm at Malegaon MIDC, Sinnar, working with manufacturers and machine builders',
  text: 'Demand Automation designs and builds control panels, automated machines and material handling systems for industrial customers. We also supply automation components and provide installation, commissioning and maintenance support.',
  values: [
    { title: 'Do the job properly', text: 'Neat wiring, correct ratings and tested programs, because the panel will be opened by someone else later.' },
    { title: 'Say what we can deliver', text: 'Realistic timelines and clear scope in every quotation.' },
    { title: 'Keep learning', text: 'New controllers, drives and remote tools change quickly; we keep our skills current.' },
    { title: 'Stay reachable', text: 'A phone call or WhatsApp message reaches someone who knows your system.' },
  ],
};

export const serviceGroups = [
  {
    id: 'panels',
    title: 'Control panels and monitoring',
    services: [
      {
        id: 'service-plc',
        icon: 'CircuitBoard',
        image: 'panelInterior',
        title: 'PLC Control Panels & Programming',
        short: 'PLC Control Panels',
        text: 'Panels designed, wired and programmed around your machine or process, with HMI screens and documentation.',
        href: '/solutions/plc-control-panels/',
      },
      {
        id: 'service-vfd',
        icon: 'Gauge',
        image: 'mccLineup',
        title: 'VFD Control Panels',
        short: 'VFD Control Panels',
        text: 'Drive panels for pumps, fans, conveyors, compressors and actuators, with bypass and protection options.',
        href: '/solutions/vfd-control-panels/',
      },
      {
        id: 'service-electrical',
        icon: 'Zap',
        image: 'relayRow',
        title: 'Electrical Control & Distribution Panels',
        short: 'Electrical Panels',
        text: 'Distribution, motor starter, pump and monitoring panels built for your load and site.',
        href: '/solutions/electrical-control-panels/',
      },
      {
        id: 'service-hmi',
        icon: 'MonitorCog',
        image: 'hmiEstop',
        title: 'HMI, SCADA & Remote Monitoring',
        short: 'HMI, SCADA & Remote Monitoring',
        text: 'Operator screens, pump and plant SCADA, and remote access so you can see what your equipment is doing.',
        href: '/solutions/hmi-scada-remote-monitoring/',
      },
    ],
  },
  {
    id: 'machines',
    title: 'Machines and lines',
    services: [
      {
        id: 'service-conveyors',
        icon: 'Waypoints',
        image: 'conveyorLine',
        title: 'Conveyor Systems',
        short: 'Conveyor Systems',
        text: 'Belt, roller, chain and other conveyors sized for your product and line layout.',
        href: '/solutions/conveyor-systems/',
      },
      {
        id: 'service-spm',
        icon: 'Cog',
        image: 'pickPlace',
        title: 'Special Purpose Machines',
        short: 'Special Purpose Machines',
        text: 'Custom machines for operations that standard equipment cannot handle well.',
        href: '/solutions/special-purpose-machines/',
      },
      {
        id: 'service-assembly',
        icon: 'ScanSearch',
        image: 'rotaryAssembly',
        title: 'Assembly Lines, Poka-Yoke & Testing',
        short: 'Assembly Lines',
        text: 'Manual, semi-automatic and fully automatic stations with error-proofing and test checks.',
        href: '/solutions/assembly-lines/',
      },
    ],
  },
  {
    id: 'support',
    title: 'Service and supply',
    services: [
      {
        id: 'service-support',
        icon: 'Wrench',
        image: 'multimeter',
        title: 'Automation Services',
        short: 'Automation Services',
        text: 'Installation, commissioning, troubleshooting, upgrades and AMC for panels and machines.',
        href: '/solutions/automation-services/',
      },
      {
        id: 'service-supply',
        icon: 'PackageCheck',
        image: 'relayRow',
        title: 'Automation Products & Supply',
        short: 'Products & Supply',
        text: 'PLCs, HMIs, drives, cables and panel hardware sourced through one contact.',
        href: '/solutions/automation-products-supply/',
      },
    ],
  },
];

export const allServices = serviceGroups.flatMap((g) => g.services);

// `label` is the short name in the problem explorer list; `title` heads the selected problem.
export const problems = [
  {
    label: 'Machine control panel replacement or upgrade',
    title: 'A machine needs a new or upgraded control panel',
    text: 'Old wiring, discontinued parts or added functions make the existing panel hard to maintain. We build a replacement panel and program it to match how your machine needs to run.',
    solution: 'service-plc',
    image: 'relayRow',
  },
  {
    label: 'Manual operations slowing production',
    title: 'A manual operation is slowing the line',
    text: 'Repetitive handling, inconsistent quality or too many people on one operation can slow production. Special purpose machines or semi-automatic stations can help take that load.',
    solution: 'service-spm',
    image: 'conveyorLine',
  },
  {
    label: 'Assembly errors and quality issues',
    title: 'Mistakes are reaching the customer',
    text: 'Missed parts, wrong orientation or untested assemblies. Poka-yoke sensors and test stations can help stop defects at the station where they happen.',
    solution: 'service-assembly',
    image: 'rotaryAssembly',
  },
  {
    label: 'Equipment running faster than necessary',
    title: 'Equipment runs at full speed when it does not need to',
    text: 'Pumps, fans and conveyors on direct-on-line starters may waste energy and increase mechanical wear. A VFD panel can control speed to match the load.',
    solution: 'service-vfd',
    image: 'multimeter',
  },
  {
    label: 'Lack of equipment monitoring and visibility',
    title: 'You cannot see what is happening without walking to the panel',
    text: 'An HMI or SCADA screen, or remote monitoring, can show equipment status, alarms and readings where you need them.',
    solution: 'service-hmi',
    image: 'hmiEstop',
  },
];

export const reasons = [
  {
    icon: 'Layers',
    title: 'One team from panel to program',
    text: confirmed(
      'The people who design and wire your panel also write the PLC and HMI program and commission it on site. You deal with one team and one point of responsibility.',
    ),
  },
  {
    icon: 'Cpu',
    title: 'Multi-brand experience',
    text: pending(
      'We work with Allen-Bradley (Rockwell Automation), Siemens, Delta, ABB and Mitsubishi controllers and drives, so we can match your plant standard or the brand your maintenance team already knows.',
      {
        fallback: 'We work across PLC and drive brands, so we can match your plant standard or the brand your maintenance team already knows.',
        note: 'Confirm the brand list.',
      },
    ),
  },
  {
    icon: 'MapPin',
    title: 'Local to the Nashik industrial belt',
    text: pending(
      'Our unit is in Malegaon MIDC, Sinnar. That makes site visits, commissioning and follow-up support practical for plants in Sinnar, Satpur, Ambad and across Nashik district.',
      {
        fallback: 'Our unit is in Malegaon MIDC, Sinnar. That makes site visits, commissioning and follow-up support practical for plants in and around Nashik.',
        note: 'Confirm the service area.',
      },
    ),
  },
  {
    icon: 'Boxes',
    title: 'Build and supply under one roof',
    text: confirmed(
      'We supply the PLCs, drives, HMIs, cables and hardware that go into our panels, so spares and replacements come from the same contact.',
    ),
  },
];

export const steps = [
  {
    title: 'Understand the requirement',
    text: pending('Share your application, drawings or a photo of the existing panel. We visit the site if needed.', {
      fallback: 'Share your application, drawings or a photo of the existing panel.',
      note: 'Confirm the site visit policy.',
    }),
  },
  {
    title: 'Propose and quote',
    text: confirmed('We recommend the control approach, brands and components, and send a quotation.'),
  },
  {
    title: 'Build',
    text: confirmed('Fabrication, component mounting and wiring at our Malegaon MIDC unit.'),
  },
  {
    title: 'Program and test',
    text: pending('PLC and HMI programming, and testing before dispatch.', {
      fallback: 'PLC and HMI programming for your machine or process.',
      note: 'Confirm the in-house testing process before dispatch.',
    }),
  },
  {
    title: 'Install and commission',
    text: confirmed('Installation, I/O checks, trial runs and handover on site.'),
  },
  {
    title: 'Support',
    text: confirmed('Troubleshooting, modifications and annual maintenance support.'),
  },
];

// Applications in two image-led groups. `image` keys refer to src/content/images.js.
export const applicationGroups = [
  { id: 'production', title: 'Production lines', image: 'conveyorLine' },
  { id: 'utilities', title: 'Plant utilities and process', image: 'hmiEstop' },
];

export const applications = [
  { group: 'production', icon: 'Factory', label: confirmed('Manufacturing and assembly lines') },
  { group: 'production', icon: 'Car', label: pending('Automotive and auto component production', { note: 'Confirm automotive experience.' }) },
  { group: 'production', icon: 'Package', label: pending('Pharmaceutical and packaging conveyors', { note: 'Confirm pharmaceutical and packaging experience.' }) },
  { group: 'utilities', icon: 'Droplets', label: confirmed('Water treatment and pumping, including WTP pump SCADA') },
  { group: 'utilities', icon: 'Flame', label: confirmed('Ovens and furnaces (PID temperature control panels)') },
  { group: 'utilities', icon: 'Fan', label: confirmed('Industrial fans, compressors and HVAC equipment') },
  { group: 'utilities', icon: 'Activity', label: confirmed('Tank level, energy and pressure monitoring') },
];

// Recent Work stays hidden until at least three verified projects with real photos are added.
// Shape: { title, industry, scope, image: { src, alt } }
export const projects = [];

// Written testimonials appear only after the client supplies them with written permission.
// Shape: { quote, name, designation, company }
export const testimonials = [];

export const brands = pending(
  ['Allen-Bradley (Rockwell Automation)', 'Siemens', 'Delta', 'ABB', 'Mitsubishi Electric', 'Teltonika'],
  { note: 'Confirm the brand list and whether logos may be shown.' },
);

export const BRAND_DISCLAIMER =
  'Brand names and logos are trademarks of their respective owners. Their use indicates products we work with, not partnership or endorsement.';

export const faqs = [
  {
    q: 'Do you only build panels, or do you also program them?',
    a: 'Both. We design, build, program and commission the panel, and we can program panels built by others.',
  },
  {
    q: 'Can you work on our existing machine or panel?',
    a: 'Yes. We troubleshoot, modify and upgrade existing panels and controls, including replacing outdated components.',
  },
  {
    q: 'What should I send for a quote?',
    a: 'A short description of the application, motor ratings or I/O list if available, the preferred PLC or drive brand, and any drawings or photos.',
  },
];

export const footerAbout =
  'Demand Automation builds PLC, VFD and electrical control panels, conveyors, special purpose machines and assembly lines, and supplies and services automation equipment from Malegaon MIDC, Sinnar, Nashik.';
