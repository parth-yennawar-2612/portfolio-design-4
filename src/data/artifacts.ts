import { ProjectArtifact } from '../types/portfolio';

export const ARTIFACTS: ProjectArtifact[] = [
  {
    slug: 'robotics-applied-research-centre',
    index: '01',
    title: 'Centre for Robotics & Applied Research',
    subtitle: 'Interdisciplinary automation, control systems, and precision metrology facility',
    year: '2025',
    client: 'Office of Research & Development (Mock)',
    location: 'Engineering Block C',
    discipline: 'Research & Innovation',
    role: 'Chair, Steering Committee & Principal Sponsor',
    timeline: '18 Months — Phase I & II',
    coordinates: '18.5204° N, 73.8567° E',
    stack: ['Robotics Cell', 'Optical Metrology', 'Embedded Labs', 'Shared Instrumentation'],
    aspect: 'wide',
    imageSrc: '/plates/plate-01.jpg',
    imageAlt:
      'Modern university robotics and engineering research laboratory with precision optical benches and robotic arm prototype',
    summary:
      'A centralized research facility equipping undergraduate, postgraduate, and doctoral cohorts with shared robotics arms, precision testbeds, and collaborative prototyping bays.',
    coreObjective:
      'Consolidate fragmented departmental equipment into a unified, open-access research laboratory capable of supporting sponsored industry problems and interdisciplinary student capstones.',
    technicalArchitecture:
      'Modular reconfigurable laboratory bays featuring ESD-safe workstations, calibrated optical metrology benches, isolated power rails, and digital safety logging.',
    ledgerNote:
      'Enabled 32 sponsored research proposals and increased cross-departmental capstone participation by 58% in the first academic year.',
    metrics: [
      { label: 'Active Workstations', value: '48', unit: 'Modular Bays' },
      { label: 'Research Grants', value: '32', unit: 'Mock Proposals' },
      { label: 'Annual Scholars', value: '620+', unit: 'UG / PG / PhD' },
      { label: 'Lab Utilization', value: '91', unit: '% Weekly Avg' },
    ],
    comparison: {
      title: 'Laboratory Modernization Outcome',
      caption:
        'Slide the rule to compare the legacy isolated departmental bench layout against the unified interdisciplinary research centre.',
      beforeLabel: 'LEGACY LAB MODEL',
      afterLabel: 'UNIFIED RESEARCH CENTRE',
      beforeSubtitle: 'Siloed single-department benches · manual scheduling',
      afterSubtitle: 'Shared interdisciplinary hub · digital booking & safety',
      beforePoints: [
        'Duplicate instrumentation restricted to individual courses',
        'Limited workspace for multi-disciplinary team capstones',
        'Paper-based inventory tracking and maintenance logs',
      ],
      afterPoints: [
        'Open-access booking across Mechanical, ECE, and CS faculties',
        'Dedicated precision metrology and prototyping zones',
        'Industry mentor reviews scheduled every academic term',
      ],
      variant: 'baseline-modern',
    },
    sections: [
      {
        id: 'interdisciplinary-mandate',
        plateNumber: 'SECTION I.A',
        heading: 'From Isolated Classrooms to Shared Inquiry',
        body: [
          'Contemporary engineering challenges rarely fit inside a single academic silo. Designing an autonomous system requires mechanical fabrication, embedded sensing, control mathematics, and human-factors validation working side by side.',
          'Under the institute modernization charter, three underutilized storage halls were redesigned into a daylight-filled research hub governed by a single faculty committee and supported by full-time technical officers.',
        ],
        pullQuote: {
          quote:
            'A laboratory must invite curiosity across disciplines, giving every student the confidence to build, test, and refine working ideas.',
          attribution: 'Annual Academic Council Address (Mock)',
        },
        visualCaption:
          'FIG 01.1 — Conceptual zoning diagram of precision metrology, robotics, and collaboration wings.',
        visualVariant: 'lab-layout',
      },
      {
        id: 'safety-stewardship',
        plateNumber: 'SECTION I.B',
        heading: 'Safety, Access & Equipment Stewardship',
        body: [
          'Structured onboarding modules certify students on safety procedures before gaining badge access. Preventive maintenance schedules and shared calibration logs keep uptime consistently above 95%.',
        ],
        visualCaption:
          'FIG 01.2 — Phased equipment integration and certification flow across semesters.',
        visualVariant: 'architectural-elevation',
      },
    ],
  },
  {
    slug: 'digital-knowledge-commons',
    index: '02',
    title: 'Digital Knowledge Commons & Library',
    subtitle: 'Quiet reading sanctuaries integrated with electronic journals and archival repositories',
    year: '2024',
    client: 'Central Library Committee (Mock)',
    location: 'North Academic Wing',
    discipline: 'Academic Infrastructure',
    role: 'Patron & Infrastructure Committee Chair',
    timeline: '12 Months — Academic Year 2024',
    coordinates: '18.5210° N, 73.8572° E',
    stack: ['Open Access Archive', 'Reading Commons', 'E-Journal Portal', 'Thesis Repository'],
    aspect: 'wide',
    imageSrc: '/plates/plate-02.jpg',
    imageAlt:
      'Grand modern university central library interior with oak shelving, tall daylight windows, and collaborative study tables',
    summary:
      'A complete architectural and digital renewal of the central library, pairing silent natural-light study zones with unified electronic journal discovery and thesis archiving.',
    coreObjective:
      'Transform a traditional book-storage facility into a welcoming intellectual heart of campus supporting both deep solitary reading and structured faculty seminars.',
    technicalArchitecture:
      'Acoustic timber zoning, daylight-responsive LED reading desks, federated journal search gateway, and standardized institutional repository for dissertations.',
    ledgerNote:
      'Average daily student footfall grew from 420 to 1,180 visits while digital thesis citations expanded across partner colleges.',
    metrics: [
      { label: 'Reading Capacity', value: '650', unit: 'Seats' },
      { label: 'Digital Volumes', value: '84K+', unit: 'E-Resources' },
      { label: 'Daily Visits', value: '1,180', unit: 'Avg Footfall' },
      { label: 'Extended Hours', value: '16', unit: 'Hours / Day' },
    ],
    comparison: {
      title: 'Library Transformation Overview',
      caption:
        'Compare the legacy closed-stack textbook hall with the renewed open-access Digital Knowledge Commons.',
      beforeLabel: 'CLOSED-STACK ARCHIVE',
      afterLabel: 'KNOWLEDGE COMMONS',
      beforeSubtitle: 'Dim fluorescent stacks · manual card indexing',
      afterSubtitle: 'Daylit study zones · unified digital repository',
      beforePoints: [
        'Restricted stack access with long retrieval queues',
        'Fragmented print and digital journal subscriptions',
        'No dedicated acoustic rooms for group research',
      ],
      afterPoints: [
        'Single-sign-on campus discovery across databases',
        'Quiet research carrels alongside collaborative alcoves',
        'Structured preservation of student project monographs',
      ],
      variant: 'luminance-calibration',
    },
    sections: [
      {
        id: 'library-renewal',
        plateNumber: 'SECTION II.A',
        heading: 'Designing Spaces for Sustained Concentration',
        body: [
          'Great academic campuses honor quiet contemplation. The renewed library places tall perimeter glazing toward the courtyard trees, allowing indirect daylight to illuminate reading tables throughout the day.',
          'Natural oak shelving, soft acoustic baffles, and clear wayfinding reduce visual clutter and establish a calm, scholarly atmosphere conducive to deep study.',
        ],
        pullQuote: {
          quote:
            'A library is the enduring memory of an institute—where foundational literature meets the next generation of scholars.',
          attribution: 'Library Dedication Note (Mock)',
        },
        visualCaption:
          'FIG 02.1 — Reading zone proportions and acoustic separation layout.',
        visualVariant: 'archive-matrix',
      },
    ],
  },
  {
    slug: 'integrated-campus-masterplan',
    index: '03',
    title: 'Integrated Campus Masterplan',
    subtitle: 'Barrier-free academic quadrangles uniting teaching blocks, greens, and transit',
    year: '2025',
    client: 'Campus Development Board (Mock)',
    location: 'Main Campus Precinct',
    discipline: 'Campus Development',
    role: 'Executive Director & Masterplan Approver',
    timeline: '24 Months — Multi-Phase Rollout',
    coordinates: '18.5198° N, 73.8561° E',
    stack: ['Universal Access', 'Shaded Walkways', 'Academic Quad', 'Stormwater Recharge'],
    aspect: 'wide',
    imageSrc: '/plates/plate-03.jpg',
    imageAlt:
      'Prestigious modern engineering institute campus building and landscaped courtyard at morning light',
    summary:
      'A cohesive ten-year spatial framework replacing ad-hoc construction with pedestrian-first shaded courtyards, universal accessibility ramps, and unified sandstone architecture.',
    coreObjective:
      'Ensure every new academic building reinforces visual coherence, natural cross-ventilation, barrier-free circulation, and meaningful outdoor gathering spaces.',
    technicalArchitecture:
      'Passive solar orientation guidelines, permeable granite paving for groundwater recharge, native shade canopy planning, and centralized service corridors.',
    ledgerNote:
      'Expanded pedestrian green corridors by 42% while achieving 100% ramp and elevator accessibility across primary teaching blocks.',
    metrics: [
      { label: 'Green Cover', value: '42', unit: '% Increase' },
      { label: 'Accessible Blocks', value: '100', unit: '% Compliant' },
      { label: 'Shaded Walkways', value: '1.8', unit: 'km Network' },
      { label: 'Rainwater Capture', value: '12', unit: 'ML / Year' },
    ],
    comparison: {
      title: 'Spatial Coherence & Accessibility',
      caption:
        'Inspect the transition from vehicular-dominated campus roads to calm, accessible academic courtyards.',
      beforeLabel: 'FRAGMENTED LAYOUT',
      afterLabel: 'PEDESTRIAN QUADRANGLE',
      beforeSubtitle: 'Surface parking between teaching blocks',
      afterSubtitle: 'Barrier-free green spine & passive shading',
      beforePoints: [
        'Mixed pedestrian and vehicle crossings at lecture peaks',
        'Inconsistent facade materials across building additions',
        'Minimal shaded seating between academic departments',
      ],
      afterPoints: [
        'Dedicated perimeter transit with calm central quad',
        'Timeless sandstone, glass, and limestone architectural palette',
        'Outdoor reading plazas connected to cafeteria and library',
      ],
      variant: 'grid-density',
    },
    sections: [
      {
        id: 'campus-stewardship',
        plateNumber: 'SECTION III.A',
        heading: 'Architecture as Quiet Pedagogy',
        body: [
          'Students remember not only lectures, but the courtyards where they debated ideas and prepared for examinations. Thoughtful proportions, clean paving, and shaded benches elevate daily campus dignity.',
        ],
        visualCaption:
          'FIG 03.1 — Pedestrian circulation spine connecting laboratories, library, and auditorium.',
        visualVariant: 'campus-plan',
      },
    ],
  },
  {
    slug: 'convocation-distinguished-lecture-hall',
    index: '04',
    title: 'Convocation & Seminar Complex',
    subtitle: 'Acoustically tuned auditorium for annual convocations, symposia, and keynote lectures',
    year: '2024',
    client: 'Office of Academic Events (Mock)',
    location: 'Central Plaza',
    discipline: 'Academic Infrastructure',
    role: 'Chair, Building & Acoustics Panel',
    timeline: '15 Months — Completed 2024',
    coordinates: '18.5208° N, 73.8559° E',
    stack: ['Acoustic Timber', 'Tiered Seating', 'Hybrid Broadcast', 'Accessibility'],
    aspect: 'wide',
    imageSrc: '/plates/plate-04.jpg',
    imageAlt:
      'Dignified university convocation auditorium with warm walnut wood acoustic panels and tiered deep navy seating',
    summary:
      'An 800-seat flagship auditorium engineered for intelligible spoken-word acoustics, dignified convocation ceremonies, and live hybrid academic broadcasts.',
    coreObjective:
      'Deliver an inspiring venue worthy of visiting scholars, national conferences, and student milestones without distracting visual glare or echo.',
    technicalArchitecture:
      'Sculpted walnut acoustic wall baffles tuned for speech clarity, glare-free stage lighting presets, induction hearing loops, and integrated lecture capture.',
    ledgerNote:
      'Hosted 46 institutional colloquia, industry summits, and annual convocation ceremonies in its inaugural year.',
    metrics: [
      { label: 'Seating Capacity', value: '800', unit: 'Tiered Seats' },
      { label: 'Reverberation', value: '1.1', unit: 'sec RT60' },
      { label: 'Annual Events', value: '46', unit: 'Symposia' },
      { label: 'Broadcast Ready', value: '4K', unit: 'Hybrid Stream' },
    ],
    comparison: {
      title: 'Acoustic & Broadcast Readiness',
      caption:
        'Slide to compare the legacy multipurpose hall against the purpose-tuned Convocation & Seminar Complex.',
      beforeLabel: 'MULTIPURPOSE HALL',
      afterLabel: 'ACOUSTIC AUDITORIUM',
      beforeSubtitle: 'Hard plaster walls · uneven voice intelligibility',
      afterSubtitle: 'Warm timber diffusers · calibrated speech clarity',
      beforePoints: [
        'Excessive echo during panel discussions and Q&A',
        'No integrated recording or live-stream infrastructure',
        'Flat seating with obstructed rear-row sightlines',
      ],
      afterPoints: [
        'Unobstructed tiered sightlines from every seat',
        'Dedicated interpreter booth and assistive listening loop',
        'Warm architectural illumination calibrated for dignity',
      ],
      variant: 'baseline-modern',
    },
    sections: [
      {
        id: 'dignified-assembly',
        plateNumber: 'SECTION IV.A',
        heading: 'A Venue Built for Civic & Scholarly Discourse',
        body: [
          'Annual convocations mark a defining moment for graduates and their families. Every material choice—deep navy upholstery, matte walnut paneling, subtle brass trim—was selected for calm permanence.',
        ],
        visualCaption:
          'FIG 04.1 — Vertical section detailing acoustic canopy reflection angles.',
        visualVariant: 'architectural-elevation',
      },
    ],
  },
  {
    slug: 'student-innovation-incubation-ecosystem',
    index: '05',
    title: 'Innovation & Incubation Ecosystem',
    subtitle: 'Pre-incubation studio nurturing student startups, prototypes, and IP readiness',
    year: '2026',
    client: 'Institutional Innovation Council (Mock)',
    location: 'Innovation Wing, Floor 2',
    discipline: 'Research & Innovation',
    role: 'Chief Mentor & Governing Board Chair',
    timeline: 'Ongoing Institutional Programme',
    coordinates: '18.5212° N, 73.8569° E',
    stack: ['Prototype Studio', 'Faculty Mentors', 'IP Facilitation', 'Pitch Reviews'],
    aspect: 'wide',
    imageSrc: '/plates/plate-05.jpg',
    imageAlt:
      'Sunlit engineering college innovation and startup incubation studio with oak tables and hardware prototypes',
    summary:
      'A dedicated collegiate incubation floor providing aspiring student founders with fabrication tools, structured mentorship, patent guidance, and industry pitch showcases.',
    coreObjective:
      'Cultivate job-creators rather than solely job-seekers by lowering the barrier between classroom project ideas and validated early-stage ventures.',
    technicalArchitecture:
      'Collaborative glass workrooms, rapid prototyping tables, quarterly advisory cohort reviews, and structured patent-filing clinics led by institutional coordinators.',
    ledgerNote:
      'Supported 24 student-led prototype cohorts, 19 provisional patent applications, and recurring annual innovation conclaves.',
    metrics: [
      { label: 'Incubated Cohorts', value: '24', unit: 'Mock Teams' },
      { label: 'Patent Filings', value: '19', unit: 'Provisional' },
      { label: 'Mentor Clinics', value: '36', unit: 'Sessions / Yr' },
      { label: 'Studio Area', value: '6,400', unit: 'sq. ft.' },
    ],
    comparison: {
      title: 'Student Venture Support Lifecycle',
      caption:
        'Compare ad-hoc final-year project submissions with the structured pre-incubation mentorship pipeline.',
      beforeLabel: 'STANDALONE PROJECTS',
      afterLabel: 'INCUBATION PIPELINE',
      beforeSubtitle: 'Semester-end reports shelved after grading',
      afterSubtitle: 'Mentored prototyping, validation & IP filing',
      beforePoints: [
        'Promising prototypes lacked post-semester workspace',
        'No structured guidance on intellectual property rights',
        'Limited exposure to real-world customer discovery',
      ],
      afterPoints: [
        'Dedicated year-round studio desks and CAD resources',
        'Periodic review boards with industry and alumni advisors',
        'Clear pathway from working prototype to startup grant',
      ],
      variant: 'luminance-calibration',
    },
    sections: [
      {
        id: 'idea-to-impact',
        plateNumber: 'SECTION V.A',
        heading: 'Nurturing Entrepreneurial Thinking on Campus',
        body: [
          'True innovation emerges when students are trusted with open-ended problems, safe prototyping spaces, and candid feedback from experienced practitioners.',
          'The incubation studio operates with transparent cohort milestones—supporting feasibility testing, design refinement, and responsible commercialization.',
        ],
        pullQuote: {
          quote:
            'When education equips young minds to invent and serve society, an institute becomes a catalyst for regional transformation.',
          attribution: 'Innovation Council Charter (Mock)',
        },
        visualCaption:
          'FIG 05.1 — Cohort progression matrix from ideation studio to demo showcase.',
        visualVariant: 'archive-matrix',
      },
    ],
  },
  {
    slug: 'net-zero-solar-campus-initiative',
    index: '06',
    title: 'Net-Zero Solar Microgrid Initiative',
    subtitle: 'Architectural solar canopies and campus-wide energy stewardship programme',
    year: '2023',
    client: 'Green Campus & Sustainability Cell (Mock)',
    location: 'South Courtyard Precinct',
    discipline: 'Sustainability & Governance',
    role: 'Chair, Sustainability Steering Board',
    timeline: '14 Months — Commissioned 2023',
    coordinates: '18.5194° N, 73.8563° E',
    stack: ['Solar Microgrid', 'Energy Audits', 'Smart Metering', 'Water Recycling'],
    aspect: 'wide',
    imageSrc: '/plates/plate-06.jpg',
    imageAlt:
      'Sustainable university campus courtyard with sleek architectural solar canopy walkways and reflecting pool',
    summary:
      'A high-visibility renewable energy initiative integrating shaded photovoltaic walkways, real-time sub-metering, and student-led energy audit fellowships.',
    coreObjective:
      'Demonstrate practical engineering stewardship by reducing daytime grid dependency while turning campus infrastructure itself into a live teaching laboratory.',
    technicalArchitecture:
      'Grid-tied bifacial solar canopy arrays, block-level smart energy dashboards, greywater landscape irrigation, and automated dusk-to-dawn pathway LEDs.',
    ledgerNote:
      'Offset 68% of daytime academic energy demand and established an annual sustainability report audited by campus committees.',
    metrics: [
      { label: 'Solar Capacity', value: '1.2', unit: 'MWp Installed' },
      { label: 'Grid Offset', value: '68', unit: '% Daytime' },
      { label: 'Audit Fellows', value: '40', unit: 'Students / Yr' },
      { label: 'Water Recycled', value: '100', unit: '% Landscaping' },
    ],
    comparison: {
      title: 'Campus Energy Stewardship',
      caption:
        'Slide to compare baseline utility consumption against the metered solar-assisted campus microgrid.',
      beforeLabel: 'UTILITY-DEPENDENT GRID',
      afterLabel: 'SOLAR MICROGRID',
      beforeSubtitle: 'Unmetered legacy loads · high peak demand',
      afterSubtitle: 'Shaded PV walkways · block-level analytics',
      beforePoints: [
        'Single campus electricity meter masked peak inefficiencies',
        'Unshaded courtyard walkways exposed to summer heat',
        'No live dataset for undergraduate energy coursework',
      ],
      afterPoints: [
        'Architectural solar pergolas generate clean power & shade',
        'Granular block metering guides HVAC scheduling',
        'Open telemetry feeds power engineering laboratory classes',
      ],
      variant: 'grid-density',
    },
    sections: [
      {
        id: 'living-lab',
        plateNumber: 'SECTION VI.A',
        heading: 'Campus Infrastructure as a Living Classroom',
        body: [
          'Sustainability becomes durable when students measure its performance firsthand. Sub-metered energy telemetry from the solar courtyard is openly shared with electrical and civil engineering departments each semester.',
        ],
        visualCaption:
          'FIG 06.1 — Microgrid feeder distribution across academic and hostel blocks.',
        visualVariant: 'energy-grid',
      },
    ],
  },
];

export const DISCIPLINES = [
  'All',
  'Research & Innovation',
  'Academic Infrastructure',
  'Campus Development',
  'Sustainability & Governance',
] as const;
