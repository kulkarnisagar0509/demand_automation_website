// Copy for the company pages. Source: content document sections 6.2, 6.3, 6.13 and 6.15-6.17.
// Placeholders without draft copy (founder story, headcount, handover documents, working hours,
// response time, lead times, warranty, ...) are left out until the client supplies them; see
// CONTENT-CHECKLIST.md.
import { company } from './site.js';
import { confirmed, pending } from './confirm.js';

export const aboutPage = {
  title: 'About Demand Automation',
  lead: 'An automation and control panel firm at Malegaon MIDC, Sinnar, working with manufacturers and machine builders.',
  story: {
    title: 'Who We Are',
    paragraphs: [
      'Demand Automation designs and builds control panels, automated machines and material handling systems for industrial customers. We also supply automation components and provide installation, commissioning and maintenance support.',
    ],
  },
  // Each item links to its solution page (service id).
  whatWeDo: [
    { text: 'PLC, VFD, HMI and electrical control panels: design, fabrication, wiring and programming', service: 'service-plc' },
    { text: 'Conveyor systems, special purpose machines and assembly lines', service: 'service-conveyors' },
    { text: 'Poka-yoke, pick-and-place, and automated test and measurement systems', service: 'service-assembly' },
    { text: 'Installation of sensors, actuators, hydraulic and pneumatic systems', service: 'service-support' },
    { text: 'Commissioning, troubleshooting, upgrades and AMC', service: 'service-support' },
    { text: 'Supply of PLCs, drives, HMIs, cables and panel hardware', service: 'service-supply' },
  ],
  howWeWork: [
    {
      title: 'Built for your requirement',
      text: 'Every panel and machine starts from your process, your space and your preferred brands. We do not push a standard box.',
    },
    {
      title: 'Engineers on the job',
      text: 'The engineers who wire and program your system are the ones who commission it, so knowledge is not lost between departments.',
    },
    { title: 'Support after commissioning', text: 'We stay available for troubleshooting, changes and AMC.' },
  ],
  facts: [
    { label: 'Business type', value: 'Manufacturer and service provider; supplier of automation components' },
    { label: 'Established', value: company.since },
    { label: 'Owner', value: pending('Londhe Shubham Sanjay', { note: 'Confirm the owner’s display name.' }) },
    { label: 'GST number', value: company.gst },
    { label: 'Address', value: `${company.address.full}, Maharashtra` },
    { label: 'Work basis', value: 'Project contracts, maintenance and service contracts' },
    { label: 'Payment modes', value: pending('Cash, cheque, net banking', { note: 'Confirm payment modes, including UPI.' }) },
  ],
  cta: {
    title: 'Let’s Discuss Your Project',
    lead: 'Visit our unit at Malegaon MIDC or send us your requirement.',
  },
};

export const solutionsPage = {
  title: 'Industrial Automation Solutions',
  lead: 'Control panels, machines and support, designed and delivered by one team in Sinnar.',
  // Keyed by serviceGroups id in site.js; `blurb` is the one-line description on this page.
  groups: {
    panels: {
      title: 'Control Panels',
      intro: 'Panels that start, stop, protect and control your motors and processes, built and programmed to suit your plant.',
    },
    machines: {
      title: 'Machines and Material Handling',
      intro: 'Mechanical and automated equipment that moves, assembles or checks your product.',
    },
    support: {
      title: 'Support and Supply',
      intro: 'Keeping your automation running, and the parts that go into it.',
    },
  },
  blurbs: {
    'service-plc': 'Logic control for machines and processes.',
    'service-vfd': 'Speed control for motors, pumps and fans.',
    'service-electrical': 'Power distribution, motor starters and monitoring.',
    'service-hmi': 'Operator screens, plant overviews and remote access.',
    'service-conveyors': 'Moving material between stations.',
    'service-spm': 'Custom machines for specific operations.',
    'service-assembly': 'Stations and lines that build and verify products.',
    'service-support': 'Installation, commissioning, troubleshooting and AMC.',
    'service-supply': 'PLCs, drives, HMIs, cables and hardware.',
  },
  cta: {
    title: 'Have a Requirement That Does Not Fit a Category?',
    lead: 'Most projects combine several of these. Describe the problem and we will suggest an approach.',
  },
};

export const industriesPage = {
  title: 'Industries and Applications We Serve',
  lead: 'The equipment differs from plant to plant. The need for reliable control does not.',
  sectionTitle: 'Where Our Work Is Used',
  // `solutions` are service ids; each becomes a link to that solution page.
  industries: [
    {
      title: confirmed('Manufacturing and engineering'),
      text: 'Machine control panels, SPMs, assembly stations and conveyors for production lines.',
      image: 'pickPlace',
      solutions: ['service-plc', 'service-spm', 'service-assembly', 'service-conveyors'],
    },
    {
      title: pending('Automotive and auto components', { note: 'Confirm automotive experience.' }),
      text: 'Assembly, error-proofing and testing for component production.',
      image: 'rotaryAssembly',
      solutions: ['service-assembly', 'service-spm', 'service-conveyors'],
    },
    {
      title: confirmed('Water treatment and pumping'),
      text: 'Pump control, level control, VFD panels and SCADA for pump stations.',
      image: 'hmiEstop',
      solutions: ['service-electrical', 'service-vfd', 'service-hmi'],
    },
    {
      title: confirmed('Process heating'),
      text: 'PID temperature control panels for ovens and furnaces.',
      image: 'panelInterior',
      solutions: ['service-electrical', 'service-plc'],
    },
    {
      title: confirmed('Building utilities and HVAC'),
      text: 'Control for fans, blowers, compressors and distribution.',
      image: 'mccLineup',
      solutions: ['service-electrical', 'service-vfd'],
    },
    {
      title: pending('Pharmaceutical and packaging', { note: 'Confirm pharmaceutical and packaging experience.' }),
      text: 'Conveyors and controls for handling and packing lines.',
      image: 'conveyorLine',
      solutions: ['service-conveyors', 'service-plc'],
    },
  ],
  cta: {
    title: 'Don’t See Your Industry?',
    lead: 'If your equipment has motors, sensors or a sequence to follow, we can probably help. Tell us about it.',
  },
};

export const faqsPage = {
  title: 'Frequently Asked Questions',
  lead: 'Straight answers about working with us, our panels and machines, quotations and support.',
  groups: [
    {
      id: 'working-with-us',
      title: 'Working With Us',
      items: [
        {
          q: 'Where are you located?',
          a: `${company.address.full}, Maharashtra. You are welcome to visit; please call ahead.`,
        },
        { q: 'Are you GST registered?', a: `Yes. Our GST number is ${company.gst}.` },
      ],
    },
    {
      id: 'panels',
      title: 'Control Panels and Programming',
      items: [
        {
          q: 'Do you build and program the panel, or only one of these?',
          a: 'Both. We design, build, program and commission panels. We can also program or modify panels built by others.',
        },
        {
          q: 'Which PLC and drive brands do you use?',
          a: pending('Allen-Bradley (Rockwell Automation), Siemens, Delta, ABB and Mitsubishi. We can work to your plant’s preferred brand.', {
            fallback: 'We work across the major PLC and drive brands, and can work to your plant’s preferred brand.',
            note: 'Confirm the PLC and drive brand list.',
          }),
        },
        {
          q: 'Can you upgrade an old relay or PLC panel?',
          a: 'Yes. We assess the existing panel and propose either modification or a replacement panel.',
        },
      ],
    },
    {
      id: 'machines',
      title: 'Conveyors, SPMs and Assembly Lines',
      items: [
        {
          q: 'Do you design machines from scratch?',
          a: 'Yes. Special purpose machines, conveyors and assembly stations are designed for your part and process.',
        },
      ],
    },
    {
      id: 'quotes',
      title: 'Quotes, Payment and Warranty',
      items: [
        {
          q: 'What should I send for a quotation?',
          a: 'The application, motor or load details, I/O list or drawings if available, brand preference, site location and required date. Photos of existing equipment help.',
        },
        {
          q: 'What payment methods do you accept?',
          a: pending('Cash, cheque and net banking.', { note: 'Confirm UPI and standard payment terms (e.g. advance %).' }),
        },
      ],
    },
    {
      id: 'service',
      title: 'Service and Support',
      items: [
        { q: 'Do you offer AMC?', a: 'Yes. Annual maintenance contracts are available.' },
        {
          q: 'Can you help with a breakdown on a system you did not build?',
          a: 'Often, yes. Call us with the make, model and fault details.',
        },
      ],
    },
  ],
  cta: { title: 'Still Have a Question?', lead: 'Call us, or send your question with your requirement.' },
};

export const contactPage = {
  title: 'Contact Demand Automation',
  lead: 'Send your requirement, call us, or visit our unit at Malegaon MIDC, Sinnar.',
  // Routing of the second number is not confirmed yet, so it stays hidden in production.
  servicePhone: pending({ display: '+91 93706 98393', tel: '+919370698393' }, { note: 'Confirm whether to show this number and what it is for.' }),
  visit: {
    title: 'Visit Our Unit',
    text: 'We are at Plot No. B-6 in Malegaon MIDC, Sinnar. Please call before visiting so the right engineer is available.',
  },
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Plot%20B-6%2C%20Malegaon%20MIDC%2C%20Sinnar%2C%20Nashik%20422113',
};

export const thankYouPage = {
  title: 'Thank You. We Have Received Your Requirement',
  text: 'Our team will review the details and contact you.',
};
