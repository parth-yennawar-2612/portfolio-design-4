import { CapabilityAxis, MilestoneEntry } from '../types/portfolio';

export const PRACTICE_PROFILE = {
  monogram: 'AK',
  fullName: 'Dr. A. P. J. Abdul Kalam',
  salutation: 'Director & Professor of Aerospace Engineering',
  title: 'Institute Director & Distinguished Academic Leader',
  instituteName: 'National Institute of Engineering & Applied Sciences',
  instituteShort: 'NIEAS · Pune',
  location: 'Pune, Maharashtra, India',
  officeLocation: 'Administrative Block A, Suite 101',
  officeHours: 'Mon – Fri · 09:30 – 17:30 IST',
  coordinates: '18.5204° N, 73.8567° E',
  availability: 'Academic Session 2026–27',
  email: 'director.office@nieas-sample.edu.in',
  telephone: '+91 20 0000 1001 (Mock Office Line)',
  portraitSrc: '/plates/director-portrait.jpg',
  portraitAlt:
    'Formal mock studio portrait of the Institute Director in tailored navy academic attire',
  campusImageSrc: '/plates/plate-03.jpg',
  campusImageAlt:
    'Central courtyard and academic pavilion of the engineering institute in morning light',
  motto: 'Excellence through Inquiry, Integrity, and Public Service.',
  philosophyLead:
    'Advancing engineering education through disciplined research ecosystems, industry-aligned curricula, and inclusive student innovation across a vibrant residential campus.',
  executiveMessage:
    'Higher education institutions bear a dual responsibility: cultivating analytical mastery and shaping ethical citizens capable of solving national challenges. Our academic charter prioritizes hands-on laboratories, interdisciplinary research centres, and open mentorship.',
  keyStats: [
    { value: '35+ yrs', label: 'Academic & Research Leadership' },
    { value: '4,800+', label: 'Enrolled Scholars & Students' },
    { value: '18', label: 'Centres of Excellence' },
    { value: '94.6%', label: 'Graduate Placement & Higher Study' },
  ],
  philosophyPillars: [
    {
      index: '01',
      title: 'Academic Rigor & Outcomes',
      text: 'Aligning every engineering department with outcome-based accreditation standards, peer-reviewed pedagogy, and continuous curriculum modernization.',
    },
    {
      index: '02',
      title: 'Applied Research & Incubation',
      text: 'Bridging foundational theory with working prototypes by integrating faculty research grants, shared instrumentation labs, and student startup incubation.',
    },
    {
      index: '03',
      title: 'Transparent Governance',
      text: 'Fostering participatory leadership through structured Academic Council reviews, faculty development fellowships, and measurable institutional benchmarks.',
    },
  ],
  sampleNote:
    'Representative mock profile data prepared for institutional leadership showcase.',
};

export const MILESTONES: MilestoneEntry[] = [
  {
    year: '2022—PRESENT',
    period: '04',
    institution: 'National Institute of Engineering & Applied Sciences (Mock)',
    location: 'Pune, India',
    role: 'Director & Chair, Academic Council',
    summary:
      'Leading strategic planning, multi-departmental research expansion, national accreditation readiness, and industry–academia partnerships across six engineering faculties.',
    contextualNote:
      'Key outcomes: Established 6 interdisciplinary laboratories, student incubation centre, and net-zero solar microgrid initiative.',
  },
  {
    year: '2016—2022',
    period: '03',
    institution: 'Centre for Aerospace & Propulsion Studies (Mock)',
    location: 'Bengaluru, India',
    role: 'Dean of Research & Postgraduate Programmes',
    summary:
      'Directed sponsored research portfolios, doctoral fellowships, and collaborative aerospace systems laboratories uniting academia and public research agencies.',
    contextualNote:
      'Oversaw 140+ indexed research publications, patent filings, and national laboratory testbed collaborations.',
  },
  {
    year: '2009—2016',
    period: '02',
    institution: 'Institute of Technology & Applied Physics (Mock)',
    location: 'Chennai, India',
    role: 'Professor & Head of Department',
    summary:
      'Modernized undergraduate engineering curricula with experiential studio courses, digital library archives, and mandatory capstone prototyping.',
    contextualNote:
      'Guided multi-year departmental quality audits and faculty pedagogical training workshops.',
  },
  {
    year: '2001—2009',
    period: '01',
    institution: 'National Engineering Design Laboratory (Mock)',
    location: 'Hyderabad, India',
    role: 'Principal Research Scientist & Visiting Professor',
    summary:
      'Led applied systems engineering teams focusing on composite structures, instrumentation telemetry, and technology transfer initiatives.',
    contextualNote:
      'Mentored interdisciplinary engineering cohorts through concept-to-prototype validation cycles.',
  },
];

export const CAPABILITIES_MATRIX: CapabilityAxis[] = [
  {
    code: 'PILLAR 01 // GOVERNANCE',
    domain: 'Institutional Leadership & Policy',
    thesis:
      'Structured academic administration grounded in transparent Senate procedures, faculty mentorship, and sustainable financial stewardship.',
    instruments: [
      {
        name: 'Accreditation & Quality Assurance',
        specification: 'Outcome-Based Education (OBE) & self-study frameworks',
        maturity: 'CORE MANDATE',
      },
      {
        name: 'Academic Council & Curriculum',
        specification: 'Credit frameworks, interdisciplinary electives & MOOCs',
        maturity: 'CORE MANDATE',
      },
      {
        name: 'Strategic Campus Planning',
        specification: 'Multi-year capital masterplan & digital infrastructure',
        maturity: 'EXECUTIVE LEAD',
      },
    ],
  },
  {
    code: 'PILLAR 02 // ACADEMICS',
    domain: 'Research & Innovation Ecosystem',
    thesis:
      'Cultivating an inquiry-driven campus where faculty investigators and undergraduate scholars collaborate on real-world engineering problems.',
    instruments: [
      {
        name: 'Centres of Excellence',
        specification: 'Robotics, renewable energy, AI systems & materials labs',
        maturity: '18 ACTIVE UNITS',
      },
      {
        name: 'Patent & Publication Cell',
        specification: 'Sponsored R&D grants, peer review & IP facilitation',
        maturity: 'INSTITUTE CELL',
      },
      {
        name: 'Startup Incubation Support',
        specification: 'Prototyping workshops, mentorship & seed readiness',
        maturity: 'CAMPUS HUB',
      },
    ],
  },
  {
    code: 'PILLAR 03 // OUTREACH',
    domain: 'Industry & Global Partnerships',
    thesis:
      'Connecting classrooms with industrial R&D centres, alumni networks, and partner universities for internships and joint research.',
    instruments: [
      {
        name: 'University–Industry MoUs',
        specification: 'Joint labs, guest lectures & sponsored capstone projects',
        maturity: '45+ PARTNERS',
      },
      {
        name: 'Faculty Development Programmes',
        specification: 'Annual pedagogical retreats & research sabbaticals',
        maturity: 'CONTINUOUS',
      },
      {
        name: 'Student Scholarships & Welfare',
        specification: 'Merit-cum-means aid, residential life & career cell',
        maturity: 'CAMPUS-WIDE',
      },
    ],
  },
];
