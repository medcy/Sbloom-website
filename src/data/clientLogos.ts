export interface ClientLogo {
  id: string;
  name: string;
  image: string;
  sector?: string;
  tagline?: string;
}

/**
 * Master List of Client Logos
 * You can add new client logos here anytime by simply adding a new item to this array!
 */
export const CLIENT_LOGOS: ClientLogo[] = [
  {
    id: "kishore-bhavana-clinics",
    name: "Kishore Bhavana Clinics",
    image: "/images/clients/kishore-bhavana-clinics.png",
    sector: "Healthcare & Clinics",
  },
  {
    id: "sri-basara-school",
    name: "Sri Basara Leads International School",
    image: "/images/clients/sri-basara-school.png",
    sector: "International School",
    tagline: "Leading Global Education",
  },
  {
    id: "sms-diagnostics",
    name: "SMS Diagnostics",
    image: "/images/clients/sms-diagnostics.png",
    sector: "Diagnostics & Pathology",
  },
  {
    id: "bansal-college",
    name: "Bansal Junior College",
    image: "/images/clients/bansal-college.png",
    sector: "Higher Education",
    tagline: "Ideal for Scholars",
  },
  {
    id: "aseervadams",
    name: "Aseervadam's",
    image: "/images/clients/aseervadams.png",
    sector: "Dental Care",
  },
  {
    id: "vizag-sainik",
    name: "Vizag Sainik Academy",
    image: "/images/clients/vizag-sainik.png",
    sector: "Defence Education",
    tagline: "Academy of Excellence",
  },
  {
    id: "rekon-orthopedics",
    name: "REKON Center For Joint Replacement Surgery & Orthopedics",
    image: "/images/clients/rekon-orthopedics.png",
    sector: "Orthopedics & Surgery",
  },
  {
    id: "sri-basara-defence",
    name: "Sri Basara Defence Academy",
    image: "/images/clients/sri-basara-defence.png",
    sector: "Defence Academy",
    tagline: "Learn • Lead • Succeed",
  },
  {
    id: "sri-venkateswara",
    name: "Sri Venkateswara Hospital",
    image: "/images/clients/sri-venkateswara.png",
    sector: "Hospital & Healthcare",
    tagline: "Premier Patient Care",
  },
  {
    id: "purple-lotus-emblem",
    name: "Healthcare Client Partner",
    image: "/images/clients/purple-lotus-emblem.png",
    sector: "Healthcare",
  },
];
