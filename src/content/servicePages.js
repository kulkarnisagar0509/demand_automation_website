// Solution page copy. Source: content document sections 6.4-6.12, in the order recommended in 9.3
// (overview, problems, what is included, process, benefits, applications, FAQs, CTA).
// Items the client still has to confirm are wrapped in pending(); placeholders without draft
// copy (lead times, warranty terms, AMC scope, protocols, ...) are left out until supplied and are
// listed in CONTENT-CHECKLIST.md.
//
// Section types (rendered by src/components/inner/Sections.jsx):
//   prose    { title, paragraphs, image? }          overview text, optional figure
//   checks   { title, intro?, items }               numbered "when you need it" signs
//   steps    { title, intro?, items: [{ title?, text }] }
//   specs    { title, intro?, rows: [{ label, value }] }
//   grid     { title, intro?, items: [{ title, text }] }
//   benefits { title, items }                       dark panel with check marks
//   list     { title, intro?, items }               ruled two-column list
//   faq      { title, items: [{ q, a }] }
//   links    { title, intro?, items: [{ href, title, text?, no? }] }   rows linking to other pages
// Any item, row value or answer may be a pending(...) field.
import { pending } from './confirm.js';

const BRANDS_NOTE = 'Confirm the PLC and drive brand list.';

export const servicePages = {
  'service-plc': {
    title: 'PLC Control Panels, Built and Programmed for Your Machine',
    lead: 'We design the panel, wire it, write the PLC and HMI program, and commission it on site, as one job from one team.',
    image: 'panelInterior',
    sections: [
      {
        type: 'prose',
        title: 'What a PLC Control Panel Does for You',
        paragraphs: [
          'A PLC (programmable logic controller) panel is the enclosure that houses the controller, power supplies, protection devices, relays, terminals and wiring that run a machine or process. The PLC reads inputs from sensors and switches, applies the program logic, and drives outputs such as motors, valves and indicators.',
          'A well-built PLC panel makes a machine predictable: sequences run the same way every time, interlocks protect people and equipment, and faults are easier to find because wiring and logic are documented.',
        ],
        image: 'relayRow',
      },
      {
        type: 'checks',
        title: 'When You Need a New or Upgraded PLC Panel',
        items: [
          'A new machine or line needs its control system designed from scratch',
          'An existing relay-based panel is hard to troubleshoot or modify',
          pending('The current PLC or its parts are obsolete or hard to source', { note: 'Confirm PLC migration / retrofit experience.' }),
          'You need to add functions such as recipes, counters, alarms or data logging',
          'Your plant has standardised on a particular PLC brand and the machine must match',
        ],
      },
      {
        type: 'steps',
        title: 'How We Build Your PLC Panel',
        items: [
          { title: 'Requirement and I/O study', text: 'We list every input, output, motor and safety function with you.' },
          { title: 'Design', text: 'Controller selection, panel layout and component ratings.' },
          { title: 'Fabrication and wiring', text: 'Enclosure, mounting, ferruled and labelled wiring, cable routing.' },
          { title: 'Programming', text: 'PLC logic and HMI screens written for your sequence, with interlocks and alarms.' },
          pending({ title: 'Testing', text: 'Power-on and I/O checks before dispatch.' }, { note: 'Confirm testing before dispatch.' }),
          { title: 'Commissioning', text: 'On-site loop checks, trial runs and operator handover.' },
        ],
      },
      {
        type: 'specs',
        title: 'What You Can Specify',
        rows: [
          {
            label: 'PLC brands',
            value: pending('Allen-Bradley (e.g. MicroLogix 1400, CompactLogix 5380), Siemens, Delta, ABB, Mitsubishi (e.g. FX5U)', {
              fallback: 'Major PLC brands, matched to your plant standard',
              note: BRANDS_NOTE,
            }),
          },
          { label: 'HMI', value: 'Panel-mounted touch HMIs from matching or compatible brands; remote HMI options' },
          { label: 'Drives', value: 'Integrated VFDs for speed-controlled motors' },
          { label: 'Enclosure', value: 'Mild steel enclosures' },
          { label: 'Mounting', value: 'Wall-mounted, floor-standing or desk-type panels' },
        ],
      },
      {
        type: 'benefits',
        title: 'What You Gain',
        items: [
          'One accountable team: no gap between the panel builder and the programmer',
          'Consistent operation: sequences and interlocks run the same way every cycle',
          'Faster fault-finding: labelled wiring and on-screen alarms point your team to the problem',
          'Room to grow: spare I/O and panel space can be planned for future additions',
          'Brand match: we work with the PLC your maintenance team already supports',
        ],
      },
      {
        type: 'list',
        title: 'Typical Applications',
        items: [
          'Machine sequencing for special purpose machines and assembly stations',
          'Conveyor control with sensors and interlocks',
          'Pump and water treatment control',
          'Energy and pressure monitoring panels',
          'Oven, furnace and process control with PID loops',
          pending('Building utilities such as HVAC, lighting and ventilation', { note: 'Confirm building utilities work.' }),
        ],
      },
      {
        type: 'prose',
        title: 'PLC Programming for Existing Panels',
        paragraphs: [
          'If you already have a panel, we can write new programs, modify existing logic, add HMI screens or troubleshoot faults. Programming support is available as day-rate work or as part of a project.',
        ],
      },
      {
        type: 'list',
        title: 'Who We Build For',
        items: [
          'Plant engineering and maintenance teams',
          'Machine builders (OEMs) who need panels for their machines',
          'Project and EPC contractors needing a panel and programming partner',
        ],
      },
      {
        type: 'faq',
        title: 'PLC Panel FAQs',
        items: [
          {
            q: 'Which PLC brands do you work with?',
            a: pending('Allen-Bradley (Rockwell Automation), Siemens, Delta, ABB and Mitsubishi. If your plant uses another brand, ask us.', {
              fallback: 'We work across the major PLC brands. If your plant uses a particular brand, ask us.',
              note: BRANDS_NOTE,
            }),
          },
          {
            q: 'Can you program a panel built by someone else?',
            a: 'Yes. Share the drawings or a photo of the panel and the controller model, and we will assess it.',
          },
        ],
      },
    ],
    cta: {
      title: 'Get a Quote for Your PLC Panel',
      lead: 'Send your I/O list, drawings or a short description. Photos of an existing panel help too.',
    },
    related: ['service-vfd', 'service-hmi', 'service-spm', 'service-support'],
  },

  'service-vfd': {
    title: 'VFD Control Panels for Pumps, Fans, Conveyors and More',
    lead: 'Match motor speed to the real load with a drive panel built, wired and set up for your application.',
    image: 'mccLineup',
    sections: [
      {
        type: 'prose',
        title: 'What a VFD Panel Does',
        paragraphs: [
          'A variable frequency drive (VFD) changes the frequency and voltage supplied to an AC induction motor, which changes its speed. A VFD panel houses the drive together with its protection, switching, cooling and control components in one enclosure.',
          'Many machines need full speed only part of the time. Running a pump or fan at the speed the process actually needs can reduce energy use, soften starts and stops, and reduce mechanical stress on couplings, belts and pipework. The amount saved depends on the load profile.',
          'In closed-loop setups, the drive uses feedback (for example, pressure or flow) to hold a set value even when demand changes.',
        ],
        image: 'multimeter',
      },
      {
        type: 'checks',
        title: 'Signs You Need a VFD Panel',
        items: [
          'Motors run at full speed while flow is throttled with valves or dampers',
          'High starting current trips breakers or disturbs the supply',
          'Water hammer or jerky starts on pumps and conveyors',
          'The process needs adjustable speed (conveyors, mixers, feeders)',
          'An existing drive has failed or is no longer supported',
        ],
      },
      {
        type: 'grid',
        title: 'What Goes Into Our VFD Panels',
        items: [
          { title: 'AC drive', text: 'Sized to the motor and duty.' },
          { title: 'Isolation and protection', text: 'Incoming isolation and short-circuit protection.' },
          { title: 'Bypass (optional)', text: 'So the motor can run direct if the drive is down.' },
          { title: 'Harmonics (optional)', text: 'Harmonic filtering or line reactors where required.' },
          { title: 'Cooling', text: 'Fans or ventilation sized for the drive’s heat output.' },
          { title: 'Local controls', text: 'Selector switches, speed potentiometer, indication lamps, or an HMI.' },
          { title: 'Remote and PLC control', text: 'Run, speed and feedback signals to and from your PLC or control room.' },
          { title: 'Enclosure', text: 'Keeps dust and moisture away from the electronics.' },
        ],
      },
      {
        type: 'prose',
        title: 'Drive Brands and Ratings',
        paragraphs: [
          pending(
            'We build VFD panels with Allen-Bradley (e.g. PowerFlex), Siemens, Delta, ABB and Mitsubishi (e.g. FR-D700) drives, for single-phase and three-phase supplies.',
            {
              fallback: 'We build VFD panels with drives from the major brands, or the brand your plant already stocks.',
              note: 'Confirm the drive brand list and the rating range (kW).',
            },
          ),
        ],
      },
      {
        type: 'list',
        title: 'Typical Applications',
        items: [
          'Water and wastewater pumps, booster pumps',
          'Industrial fans and blowers',
          'Conveyors and feeders',
          'Compressors',
          'Actuator and positioning drives',
          'Drilling and other heavy machine applications',
        ],
      },
      {
        type: 'benefits',
        title: 'Benefits for Your Plant',
        items: [
          'Lower energy consumption on variable-load equipment (depends on duty cycle)',
          'Smooth starts that reduce mechanical wear',
          'Process control: hold pressure, flow or speed at a set point',
          'Built-in motor protection from the drive',
          'Simple operation through local controls or PLC/HMI',
        ],
      },
      {
        type: 'steps',
        title: 'How We Deliver',
        items: [
          { text: 'Collect motor nameplate data, load type and site conditions' },
          { text: 'Select drive and panel components; quote' },
          { text: 'Build and wire the panel' },
          { text: 'Set drive parameters and test' },
          { text: 'Install, commission and train operators' },
        ],
      },
      {
        type: 'faq',
        title: 'VFD Panel FAQs',
        items: [
          {
            q: 'What information do you need for a VFD panel quote?',
            a: 'Motor kW/HP, voltage and current, application (pump, fan, conveyor, etc.), control method (local, PLC, remote), supply type and any brand preference.',
          },
          {
            q: 'Will a VFD reduce our electricity bill?',
            a: 'On pumps and fans that do not need full speed all the time, it usually reduces energy use. The saving depends on how the equipment runs, so we discuss your duty cycle before making any estimate.',
          },
          {
            q: 'Can the motor still run if the drive fails?',
            a: 'Yes, if the panel includes a bypass arrangement. We can include one on request.',
          },
          {
            q: 'Can you replace a failed drive in an existing panel?',
            a: 'Yes. We can supply and set up a replacement drive or rebuild the panel if needed.',
          },
        ],
      },
    ],
    cta: {
      title: 'Request a VFD Panel Quote',
      lead: 'Send us the motor details and application. We will recommend the drive and panel configuration.',
    },
    related: ['service-plc', 'service-electrical', 'service-conveyors', 'service-supply'],
  },

  'service-electrical': {
    title: 'Electrical Control and Distribution Panels',
    lead: 'Panels that distribute power safely and control motors, pumps, heaters and fans, built for your load and site.',
    image: 'relayRow',
    sections: [
      {
        type: 'prose',
        title: 'Panels for Everyday Plant Equipment',
        paragraphs: [
          'Not every machine needs a PLC. Many plant systems need a reliable panel that distributes power, starts and protects motors, or controls and displays a single process value. We build these panels to the ratings, layout and operating method your site needs.',
        ],
        image: 'panelInterior',
      },
      {
        type: 'grid',
        title: 'Panel Types We Build',
        items: [
          {
            title: 'Power distribution panels',
            text: 'Three-phase and single-phase distribution for machines, sections or utilities, with incoming isolation and outgoing protection.',
          },
          { title: 'Motor starter panels', text: 'DOL and star-delta starters with overload protection and local or remote controls.' },
          { title: 'Pump control panels', text: 'Pump on/off desk panels, submersible pump panels and level-based automatic control.' },
          { title: 'Tank level indicator panels', text: 'Level indication and alarms for tank automation.' },
          { title: 'PID controller panels', text: 'Temperature control for ovens and furnaces using PID controllers.' },
          { title: 'Industrial fan control panels', text: 'Control and protection for industrial fans and blowers.' },
          {
            title: 'Energy and pressure monitoring panels',
            text: 'Panels that measure and display energy and pressure, with PLC integration where needed.',
          },
          { title: 'Machine control panels', text: 'Simple machine panels with push buttons, selector switches, indication and interlocks.' },
        ],
      },
      {
        type: 'checks',
        title: 'How We Build Them',
        items: [
          'Component ratings selected for your connected load',
          'Mild steel enclosures, powder-coated',
          'Wall-mounted, floor-standing, desk or portable formats',
          'Clear labelling of feeders, terminals and controls',
          pending('Tested before dispatch', { note: 'Confirm testing before dispatch.' }),
        ],
      },
      {
        type: 'benefits',
        title: 'Why It Matters',
        items: [
          'Safer operation with proper isolation and protection',
          'Easier maintenance with labelled, organised wiring',
          'Panels sized for your site instead of generic off-the-shelf boxes',
          'Ready to upgrade with PLC or VFD control later',
        ],
      },
      {
        type: 'faq',
        title: 'Electrical Panel FAQs',
        items: [
          {
            q: 'Can you build a panel to our existing drawing?',
            a: 'Yes. Share the drawing and bill of materials and we will quote to it, or suggest changes if something needs attention.',
          },
          { q: 'Do you install the panel on site?', a: 'Yes. Installation and commissioning can be included in the quote.' },
        ],
      },
    ],
    cta: {
      title: 'Request a Panel Quote',
      lead: 'Tell us the load, the application and where the panel will be installed.',
    },
    related: ['service-vfd', 'service-plc', 'service-support'],
  },

  'service-hmi': {
    title: 'HMI, SCADA and Remote Monitoring',
    lead: 'See what your machines and pumps are doing, respond to alarms faster, and keep a record of what happened.',
    image: 'hmiEstop',
    sections: [
      {
        type: 'prose',
        title: 'From Push Buttons to Screens',
        paragraphs: [
          'An HMI (human-machine interface) is the touch screen on or near a machine. It lets operators start sequences, change settings and see alarms.',
          'SCADA (supervisory control and data acquisition) brings several machines or sites together on one overview, usually on a PC, with trends and alarm history. Remote monitoring lets authorised people view status from outside the plant.',
        ],
      },
      {
        type: 'grid',
        title: 'What We Provide',
        items: [
          {
            title: 'HMI design and programming',
            text: pending(
              'Screens laid out around how your operators work: clear status, simple controls, alarms in plain language. Brands include Allen-Bradley and Mitsubishi (e.g. GOT1000).',
              {
                fallback: 'Screens laid out around how your operators work: clear status, simple controls, alarms in plain language.',
                note: 'Confirm HMI brands.',
              },
            ),
          },
          {
            title: 'SCADA for pumps and plants',
            text: 'Overview, alarm and trend screens for systems such as water treatment pump stations.',
          },
          pending(
            {
              title: 'Remote monitoring and access',
              text: 'Remote access to PLCs and HMIs using industrial routers such as Teltonika, so you can check status and alarms without being on site.',
            },
            { note: 'Confirm remote access scope and security approach.' },
          ),
          pending(
            {
              title: 'Data logging and reports',
              text: 'Recording of production counts, energy, pressure or temperature for review and reporting.',
            },
            { note: 'Confirm data logging and reporting work.' },
          ),
        ],
      },
      {
        type: 'benefits',
        title: 'What It Changes for Your Team',
        items: [
          'Operators see the problem on screen instead of tracing wires',
          'Supervisors spot abnormal trends before they cause downtime',
          'Maintenance can check alarms remotely before travelling to site',
          'Records help with quality checks and energy reviews',
        ],
      },
      {
        type: 'list',
        title: 'Typical Applications',
        items: [
          'Water treatment plant pump control and monitoring',
          'Machine HMIs for SPMs and assembly stations',
          'Energy and pressure monitoring',
          'Multi-pump or multi-machine overview screens',
        ],
      },
      {
        type: 'faq',
        title: 'HMI & SCADA FAQs',
        items: [
          {
            q: 'Can you add an HMI to our existing PLC panel?',
            a: 'In most cases, yes, if the PLC has a compatible communication port. Share the PLC model and we will confirm.',
          },
          {
            q: 'Is remote access secure?',
            a: pending(
              'We set up remote access with password-protected industrial routers and agreed user access. We discuss with your IT team before connecting anything to your network.',
              { note: 'Confirm security practices for remote access.' },
            ),
          },
        ],
      },
    ],
    cta: {
      title: 'Talk to Us About Monitoring Your Equipment',
      lead: 'Tell us what you need to see, where, and which PLCs or panels are already installed.',
    },
    related: ['service-plc', 'service-electrical', 'service-support'],
  },

  'service-conveyors': {
    title: 'Conveyor Systems Built Around Your Line',
    lead: 'Move parts and products between stations reliably, with the controls already integrated.',
    image: 'conveyorLine',
    sections: [
      {
        type: 'prose',
        title: 'Why Conveyors Matter',
        paragraphs: [
          'When people carry parts between workstations, time is lost, parts get damaged and flow becomes uneven. A conveyor sets a steady pace, reduces handling and frees people for work that needs judgement.',
          'Because we also build control panels, our conveyors come with the sensors, drives and interlocks they need to work with the rest of your line.',
        ],
      },
      {
        type: 'list',
        title: 'Conveyor Types',
        intro: 'We design conveyors to suit the product, load, speed and layout. Types include:',
        items: [
          pending('Belt conveyors (including plastic/modular belt)', { note: 'Confirm conveyor types actually built.' }),
          pending('Belt-driven and chain-driven live roller conveyors', { note: 'Confirm conveyor types actually built.' }),
          pending('Chain conveyors', { note: 'Confirm conveyor types actually built.' }),
          pending('Flexible conveyors', { note: 'Confirm conveyor types actually built.' }),
          pending('Bucket conveyors', { note: 'Confirm conveyor types actually built.' }),
          pending('Pneumatic conveyors', { note: 'Confirm conveyor types actually built.' }),
          pending('Conveyors for automotive and pharmaceutical applications', { note: 'Confirm automotive and pharmaceutical experience.' }),
        ],
      },
      {
        type: 'checks',
        title: 'Controls Included',
        items: [
          'VFD speed control for adjustable line speed',
          'Sensors for part presence, counting and jam detection',
          'PLC interlocks with upstream and downstream machines',
          pending('Emergency stops and guarding', { note: 'Confirm safety scope.' }),
          'HMI or simple push-button control',
        ],
      },
      {
        type: 'steps',
        title: 'How a Conveyor Project Runs',
        items: [
          { text: 'Study product size, weight, rate and layout' },
          { text: 'Concept and quotation' },
          { text: 'Fabrication and assembly' },
          { text: 'Control panel build and programming' },
          { text: 'Installation, trial run and handover' },
        ],
      },
      {
        type: 'benefits',
        title: 'What You Gain',
        items: [
          'Steadier flow and fewer handling delays',
          'Less product damage from manual carrying',
          'Fewer people needed on transfer tasks',
          'A line that can be speeded up or slowed down to match demand',
        ],
      },
      {
        type: 'faq',
        title: 'Conveyor FAQs',
        items: [
          {
            q: 'What do you need to quote a conveyor?',
            a: 'Product dimensions and weight, required rate (parts per minute or hour), conveyor length and height, layout sketch, and how it connects to other equipment.',
          },
          {
            q: 'Can you integrate the conveyor with our existing machines?',
            a: 'Yes. We build the controls in-house, so we can interlock the conveyor with upstream and downstream equipment.',
          },
        ],
      },
    ],
    cta: {
      title: 'Discuss Your Conveyor Requirement',
      lead: 'Send the product size, weight, rate and a layout sketch, and we will suggest a conveyor and controls.',
    },
    related: ['service-spm', 'service-assembly', 'service-vfd'],
  },

  'service-spm': {
    title: 'Special Purpose Machines for Operations Standard Equipment Can’t Handle',
    lead: 'Custom machines designed around your part, your cycle time and your quality requirement.',
    image: 'pickPlace',
    sections: [
      {
        type: 'prose',
        title: 'What Is a Special Purpose Machine?',
        paragraphs: [
          'A special purpose machine (SPM) is built for one specific job, such as pressing, fitting, marking, checking or handling a particular part. It is not available off the shelf, because it is designed to your component and your process.',
          'Plants usually invest in an SPM when quality depends too much on the operator, when rejection is too high, or when output per person needs to rise without adding shifts.',
        ],
        image: 'rotaryAssembly',
      },
      {
        type: 'checks',
        title: 'What Our Machines Can Include',
        items: [
          'Pick-and-place handling',
          'Pneumatic and hydraulic actuation',
          pending('Sensors and vision for presence, position or orientation checks', { note: 'Confirm vision capability.' }),
          'Poka-yoke (error-proofing) interlocks',
          'Automated test and measurement',
          'PLC and HMI control with recipe selection for part variants',
          'Data logging of counts and results',
        ],
      },
      {
        type: 'steps',
        title: 'How We Develop an SPM',
        items: [
          { title: 'Study', text: 'We look at the part, the current operation, the cycle time and the quality issues.' },
          { title: 'Concept', text: 'We propose the machine concept and quote it.' },
          { title: 'Design', text: 'Mechanical, pneumatic/hydraulic and electrical design.' },
          { title: 'Build', text: 'Fabrication, assembly, wiring and programming.' },
          pending({ title: 'Trial', text: 'Run with your parts and agree acceptance.' }, { note: 'Confirm trial location and acceptance process.' }),
          { title: 'Install and support', text: 'On-site commissioning, training and AMC.' },
        ],
      },
      {
        type: 'benefits',
        title: 'What You Gain',
        items: [
          'Repeatable quality that does not depend on operator skill',
          'Fewer rejects and less rework',
          'Higher output per operator',
          'Safer handling of heavy, hot or repetitive tasks',
        ],
      },
      {
        type: 'list',
        title: 'Who We Build For',
        items: [
          pending('Auto component and engineering manufacturers', { note: 'Confirm auto component experience.' }),
          'Plants with manual operations that limit output or quality',
          'OEMs that need a controls and automation partner',
        ],
      },
      {
        type: 'faq',
        title: 'SPM FAQs',
        items: [
          {
            q: 'How do you price a special purpose machine?',
            a: 'Each machine is quoted after we understand the part and the operation. Send drawings, samples or a video of the current process.',
          },
        ],
      },
    ],
    cta: {
      title: 'Tell Us About the Operation You Want to Automate',
      lead: 'Drawings, sample parts or a short video of the current process are the fastest way to start.',
    },
    related: ['service-assembly', 'service-conveyors', 'service-plc'],
  },

  'service-assembly': {
    title: 'Assembly Lines with Built-In Error-Proofing',
    lead: 'Assembly stations and lines that build your product in the right sequence and stop defects at the station where they occur.',
    image: 'rotaryAssembly',
    sections: [
      {
        type: 'prose',
        title: 'Assembly That Checks Itself',
        paragraphs: [
          'In an assembly line, parts are added as the product moves from station to station until it is complete. The benefit is speed and consistency. The risk is that a missed or wrong part travels down the line unnoticed.',
          'We design stations that combine the assembly operation with poka-yoke checks and testing, so a defective assembly cannot move to the next station.',
        ],
        image: 'pickPlace',
      },
      {
        type: 'specs',
        title: 'Station and Line Options',
        head: ['Option', 'Best suited to'],
        rows: [
          { label: 'Semi-automatic assembly station', value: 'Operator loads parts; the station performs pressing, fastening or checking' },
          { label: 'Fully automatic assembly station', value: 'High-volume single operations with automatic feeding' },
          { label: 'Semi-automatic assembly line', value: 'Several operator stations linked by conveyor, with automated checks' },
          { label: 'Fully automatic assembly line', value: 'High, stable volumes with minimal manual handling' },
        ],
      },
      {
        type: 'checks',
        title: 'Poka-Yoke (Error-Proofing)',
        intro: 'Poka-yoke uses sensors, fixtures and interlocks so that a mistake either cannot happen or is detected immediately. Examples:',
        items: [
          'Part-presence sensors that block the cycle if a component is missing',
          'Orientation checks that stop wrongly placed parts',
          pending('Pick-to-light or sequence checks for multi-part kits', { note: 'Confirm pick-to-light work.' }),
          'Counters that confirm the right number of fasteners',
        ],
      },
      {
        type: 'prose',
        title: 'Automated Test and Measurement',
        paragraphs: [
          'Test stations check function or dimensions at the end of a line or between stations and record pass/fail results. We build the fixture, sensors, controls and data recording.',
        ],
      },
      {
        type: 'benefits',
        title: 'What You Gain',
        items: [
          'Fewer defects reaching your customer',
          'Consistent sequence regardless of operator',
          'Records for traceability and audits',
          'Balanced workload across stations',
        ],
      },
      {
        type: 'faq',
        title: 'Assembly Line FAQs',
        items: [
          {
            q: 'Can poka-yoke be added to our existing stations?',
            a: 'Often, yes. Sensors and interlocks can be added to existing fixtures and tied into the current controls.',
          },
          {
            q: 'Can results be stored for traceability?',
            a: pending(
              'Yes. Results can be logged with date, time and count; integration with barcode or database systems is possible.',
              { fallback: 'Yes. Results can be logged with date, time and count.', note: 'Confirm barcode / database integration.' },
            ),
          },
        ],
      },
    ],
    cta: {
      title: 'Plan Your Assembly Station or Line',
      lead: 'Share the product, the assembly sequence and the defects you want to stop.',
    },
    related: ['service-spm', 'service-conveyors', 'service-hmi'],
  },

  'service-support': {
    title: 'Installation, Commissioning and Support for Your Automation',
    lead: 'From first power-on to years of running: we keep panels, drives and machines working.',
    image: 'multimeter',
    // Support requests are usually urgent, so the call button leads here.
    callFirst: true,
    quoteLabel: 'Ask About an AMC',
    sections: [
      {
        type: 'grid',
        title: 'Our Services',
        items: [
          {
            title: 'Installation',
            text: 'Installing panels, sensors, actuators, cabling, and hydraulic and pneumatic systems on site.',
          },
          {
            title: 'Commissioning',
            text: pending('I/O checks, parameter setting, trial runs and handover, for our panels and for systems supplied by others.', {
              fallback: 'I/O checks, parameter setting, trial runs and handover.',
              note: 'Confirm commissioning of systems supplied by others.',
            }),
          },
          {
            title: 'Troubleshooting and repair',
            text: 'Finding faults in PLC programs, wiring, drives and sensors, and getting equipment running again.',
          },
          { title: 'Upgrades and modifications', text: 'Adding functions, replacing outdated components and updating programs.' },
          {
            title: 'Annual maintenance contracts (AMC)',
            text: 'Planned visits, checks and priority support for an agreed period.',
          },
          pending(
            { title: 'Proof of concept and detailed engineering', text: 'Testing an idea before full investment, and producing detailed engineering for a project.' },
            { note: 'Confirm proof-of-concept and detailed engineering work.' },
          ),
          pending(
            { title: 'Operator and maintenance training', text: 'Practical training on the systems we deliver.' },
            { note: 'Confirm training (and whether training kits / seminars are still offered).' },
          ),
        ],
      },
      {
        type: 'list',
        title: 'Who We Support',
        items: [
          'End-user plants',
          'Machine builders (OEMs)',
          'EPC contractors and system integrators',
          'Panel builders who need programming or commissioning support',
        ],
      },
      {
        type: 'steps',
        title: 'How a Support Request Works',
        items: [
          { text: 'Call or WhatsApp with the machine, fault and any alarm codes' },
          { text: 'We advise over the phone where possible' },
          { text: 'If a visit is needed, we schedule it' },
          { text: 'We fix, test and report what was done' },
        ],
      },
      {
        type: 'faq',
        title: 'Service FAQs',
        items: [
          {
            q: 'Do you support systems you did not build?',
            a: 'Yes, depending on the brand and documentation available. Share the details and we will tell you honestly whether we can help.',
          },
        ],
      },
    ],
    cta: {
      title: 'Need Help With a Machine Today?',
      lead: 'Call us with the machine details and the fault you are seeing.',
    },
    related: ['service-plc', 'service-vfd', 'service-supply'],
  },

  'service-supply': {
    title: 'Automation Products and Spares from One Contact',
    lead: 'PLCs, drives, HMIs, cables and panel hardware, selected and supplied by engineers who install them every day.',
    image: 'relayRow',
    quoteLabel: 'Send Your Part List',
    sections: [
      {
        type: 'grid',
        title: 'What We Supply',
        items: [
          {
            title: 'PLCs',
            text: pending('Controllers and I/O from Allen-Bradley (e.g. MicroLogix, CompactLogix), Siemens, Delta, ABB and Mitsubishi (e.g. FX5U).', {
              fallback: 'Controllers and I/O from the major PLC brands.',
              note: BRANDS_NOTE,
            }),
          },
          {
            title: 'HMIs',
            text: pending('Operator touch panels, including Allen-Bradley and Mitsubishi GOT series.', {
              fallback: 'Operator touch panels to match your PLC.',
              note: 'Confirm HMI brands supplied.',
            }),
          },
          {
            title: 'AC drives / VFDs',
            text: pending('Drives from Allen-Bradley, Siemens, Delta, ABB and Mitsubishi (e.g. FR-D700).', {
              fallback: 'AC drives from the major brands.',
              note: BRANDS_NOTE,
            }),
          },
          { title: 'Cables', text: 'Control, power and communication cables.' },
          pending({ title: 'Mounts and panel hardware', text: 'Mounting hardware and accessories for panel building.' }, { note: 'Confirm panel hardware supply.' }),
          pending({ title: 'Sensors and actuators', text: 'Proximity, photoelectric and other sensors; pneumatic actuators.' }, { note: 'Confirm sensor and actuator supply.' }),
        ],
      },
      {
        type: 'checks',
        title: 'One Supplier Instead of Many',
        intro:
          'Buying automation parts from several vendors means more purchase orders, more follow-up and more risk of the wrong part arriving. With us as a single point of supply, you get:',
        items: [
          pending('Shorter lead times on regular items', { note: 'Confirm whether stock is held.' }),
          'Technical checking of part numbers and compatibility before ordering',
          'Suggested alternatives when an item is obsolete or delayed',
          'Consolidated billing with GST invoices',
          pending('Spend summaries for regular customers', { note: 'Confirm whether spend reports are still provided.' }),
        ],
      },
      {
        type: 'faq',
        title: 'Supply FAQs',
        items: [
          {
            q: 'Can you source a specific part number?',
            a: 'Yes. Send the part number or a photo of the label and we will confirm availability and price.',
          },
          pending({ q: 'Do you sell online?', a: 'No. Send an enquiry and we will quote.' }, { note: 'Confirm there is no online ordering.' }),
        ],
      },
    ],
    cta: {
      title: 'Send Us Your Requirement',
      lead: 'Part numbers, quantities and required date. We will confirm availability and send a quotation.',
    },
    related: ['service-plc', 'service-vfd', 'service-support'],
  },
};
