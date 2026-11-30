/**
 * ============================================================================
 * TECHORA CONSULTANT — INDUSTRIES CONTENT SPECIFICATION
 * ============================================================================
 */

export const expertiseSlides = [
  {
    id: 'it',
    number: '01',
    title: 'Information Technology',
    subtitle: 'IT & ITES',
    image: '/images/industries/industry-it.webp',
    description: 'A deep understanding of evolving technology requirements enables us to support IT and ITES organizations with specialized talent acquisition. Our recruitment expertise covers software development, application programming, cloud computing, cybersecurity, networking, IT infrastructure, technical support, BPO and KPO operations.',
  },
  {
    id: 'oil-gas',
    number: '02',
    title: 'Oil & Gas',
    subtitle: 'Upstream, Midstream & Downstream',
    image: '/images/industries/industry-oil-gas.jpg',
    description: 'The oil and gas industry demands specialized technical expertise, operational knowledge and strict safety standards. We specialize in understanding these requirements and identifying experienced professionals across upstream, midstream and downstream operations, including drilling, production, maintenance, project management and HSE.',
  },
  {
    id: 'engineering',
    number: '03',
    title: 'Engineering',
    subtitle: 'Technical Engineering & Management',
    image: '/images/industries/industry-engineering.jpg',
    description: 'Engineering organizations require technically qualified professionals with industry-specific knowledge and practical experience. Our recruitment specialization covers civil, mechanical, electrical, electronics, structural and instrumentation engineering, along with project engineering and technical management.',
  },
  {
    id: 'manufacturing',
    number: '04',
    title: 'Manufacturing',
    subtitle: 'Production & Industrial Operations',
    image: '/images/industries/industry-manufacturing.webp',
    description: 'Understanding production environments and industrial workforce requirements is central to effective manufacturing recruitment. Our expertise spans production operations, quality control, plant maintenance, machine operations, assembly, industrial engineering and manufacturing management.',
  },
  {
    id: 'banking-finance',
    number: '05',
    title: 'Banking & Finance',
    subtitle: 'BFSI & Corporate Finance',
    image: '/images/industries/industry-banking.jpg',
    description: 'The financial sector requires professionals with strong analytical capabilities, financial knowledge and regulatory awareness. Our recruitment focus includes banking operations, accounting, auditing, financial analysis, taxation, insurance, compliance, risk management and corporate finance.',
  },
  {
    id: 'automotive',
    number: '06',
    title: 'Automotive',
    subtitle: 'Automobile Engineering & Components',
    image: '/images/industries/industry-automotive.jpg',
    description: 'The automotive sector requires a combination of engineering expertise, manufacturing capabilities and quality-driven operations. Our hiring specialization covers automobile engineering, production, assembly, quality assurance, maintenance, research and development, and automotive component manufacturing.',
  },
  {
    id: 'construction-infrastructure',
    number: '07',
    title: 'Construction & Infrastructure',
    subtitle: 'Infrastructure & Site Execution',
    image: '/images/industries/industry-construction.jpg',
    description: 'Successful infrastructure projects depend on skilled professionals, effective project execution and technical capabilities. We understand the hiring requirements of construction companies and infrastructure developers, with recruitment expertise across civil engineering, site management, project planning, quantity surveying, architecture and safety management.',
  },
  {
    id: 'healthcare',
    number: '08',
    title: 'Healthcare',
    subtitle: 'Healthcare & Pharmaceuticals',
    image: '/images/industries/industry-healthcare.webp',
    description: 'Healthcare and pharmaceutical organizations require qualified professionals with specialized knowledge and operational expertise. Our recruitment focus includes healthcare administration, pharmacy, laboratory operations, medical representatives, pharmaceutical production, quality assurance and regulatory affairs.',
  },
  {
    id: 'logistics-supply-chain',
    number: '09',
    title: 'Logistics & Supply Chain',
    subtitle: 'Warehouse, Freight & Distribution',
    image: '/images/industries/industry-logistics.webp',
    description: 'Efficient supply chain operations depend on workforce coordination, inventory management and logistics expertise. We specialize in identifying talent across warehouse operations, procurement, inventory control, transportation, distribution, dispatch management and supply chain planning.',
  },
  {
    id: 'power-energy',
    number: '10',
    title: 'Power & Energy',
    subtitle: 'Generation, Transmission & Maintenance',
    image: '/images/industries/industry-power-energy.jpg',
    description: 'The energy sector requires technically skilled professionals to support generation, transmission, distribution and maintenance operations. Our recruitment expertise includes electrical engineering, power plant operations, instrumentation, project execution, equipment maintenance and energy management.',
  },
  {
    id: 'telecommunications',
    number: '11',
    title: 'Telecommunications',
    subtitle: 'Telecommunication & Networking',
    image: '/images/industries/industry-telecom.jpg',
    description: 'Telecommunication organizations require professionals with expertise in communication technologies and network infrastructure. Our recruitment capabilities cover telecom engineering, RF engineering, fiber optics, network administration, field operations, installation and technical support.',
  },
  {
    id: 'chemical-petrochemical',
    number: '12',
    title: 'Chemical & Petrochemical',
    subtitle: 'Chemical Processing & Petrochemicals',
    image: '/images/industries/industry-chemical.jpg',
    description: 'Chemical and petrochemical operations demand specialized technical knowledge, process expertise and safety awareness. Our hiring focus includes chemical engineering, process engineering, plant operations, laboratory analysis, quality control, production and industrial safety.',
  },
  {
    id: 'marine-shipping',
    number: '13',
    title: 'Marine & Shipping',
    subtitle: 'Marine, Shipping & Offshore Operations',
    image: '/images/industries/industry-marine.jpg',
    description: 'Marine and shipping operations require technical expertise, operational efficiency and industry-specific experience. Our recruitment focus includes marine engineering, ship maintenance, port operations, offshore services, logistics coordination, technical supervision and safety management.',
  },
];

export const industriesContent = {
  seo: {
    title: 'Industry Expertise & Workforce Solutions | TECHORA Consultant',
    description: 'Explore TECHORA’s specialized recruitment and administrative payroll solutions aligned with unique workforce challenges across corporate industries.',
    canonical: 'https://techora.consulting/expertise/industries',
    openGraph: {
      title: 'Industry Expertise & Workforce Solutions | TECHORA Consultant',
      description: 'Sector-focused recruitment and administrative payroll capabilities tailored to corporate organizational demands.',
      image: 'https://techora.consulting/images/industries/industries-hero.webp',
      type: 'website',
    },
  },

  hero: {
    eyebrow: 'Sector-Specific Advisory',
    h1: 'Industry Knowledge. Business-Focused Solutions.',
    supportingText: 'Workforce challenges vary by sector. TECHORA provides recruitment and administrative payroll support aligned with the functional and operational realities of your industry.',
    primaryCtaText: 'Discuss Your Industry Needs',
    primaryCtaLink: '#industry-enquiry',
    image: '/images/industries/industries-hero.webp',
    imageAlt: 'Modern architectural skyline representing diverse corporate industry sectors',
  },

  intro: {
    sectionNumber: '',
    label: '',
    statement: 'Moves Businesses Forward',
    body: 'We understand that every industry has its own challenges, opportunities, and talent requirements. With a focused approach to recruitment, we help organizations identify and connect with professionals who bring the right knowledge, experience, and capabilities to their respective industries.',
    sideNote: null,
  },

  expertiseSlides,

  // All 13 Industry Sectors available for direct consultation
  industries: [
    {
      slug: 'information-technology',
      name: 'Information Technology',
      enabled: true,
      tagline: 'Enterprise Software, Cloud & ITES Operations',
    },
    {
      slug: 'oil-and-gas',
      name: 'Oil & Gas',
      enabled: true,
      tagline: 'Upstream, Midstream & Downstream Technical Operations',
    },
    {
      slug: 'engineering',
      name: 'Engineering',
      enabled: true,
      tagline: 'Civil, Mechanical, Electrical & Instrumentation',
    },
    {
      slug: 'manufacturing',
      name: 'Manufacturing',
      enabled: true,
      tagline: 'Production, Quality Control & Plant Maintenance',
    },
    {
      slug: 'banking-and-finance',
      name: 'Banking & Finance',
      enabled: true,
      tagline: 'BFSI, Risk Management & Corporate Governance',
    },
    {
      slug: 'automotive',
      name: 'Automotive',
      enabled: true,
      tagline: 'Automobile Engineering, R&D & Components',
    },
    {
      slug: 'construction-and-infrastructure',
      name: 'Construction & Infrastructure',
      enabled: true,
      tagline: 'Site Management, Project Execution & Quantity Surveying',
    },
    {
      slug: 'healthcare',
      name: 'Healthcare',
      enabled: true,
      tagline: 'Healthcare Administration, Pharmacy & Life Sciences',
    },
    {
      slug: 'logistics-and-supply-chain',
      name: 'Logistics & Supply Chain',
      enabled: true,
      tagline: 'Warehouse, Procurement, Fleet & Freight Logistics',
    },
    {
      slug: 'power-and-energy',
      name: 'Power & Energy',
      enabled: true,
      tagline: 'Generation, Transmission & Power Plant Maintenance',
    },
    {
      slug: 'telecommunications',
      name: 'Telecommunications',
      enabled: true,
      tagline: 'Communication Technologies & Network Infrastructure',
    },
    {
      slug: 'chemical-and-petrochemical',
      name: 'Chemical & Petrochemical',
      enabled: true,
      tagline: 'Process Engineering, Laboratory & Plant Operations',
    },
    {
      slug: 'marine-and-shipping',
      name: 'Marine & Shipping',
      enabled: true,
      tagline: 'Marine Engineering, Offshore Operations & Port Logistics',
    },
  ],

  enquirySection: {
    id: 'industry-enquiry',
    eyebrow: 'Sector-Specific Mandate',
    heading: 'Discuss Your Industry Workforce Requirements',
    subheading: 'Connect with a TECHORA practice specialist to evaluate recruitment or payroll operational support tailored to your sector.',
  },
};
