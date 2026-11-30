/**
 * EDATUM 2K27 – STRIDES
 * Pragati University (NAAC A+ Accredited)
 * Department of CSE (Data Science)
 * Presented by PATHUB – Pragati Advanced Technology Hub
 * In Association with SDS (Society for Data Science)
 */

export const EVENT_META = {
  name: "EDATUM",
  edition: "2K27",
  title: "EDATUM 2K27 – STRIDES",
  theme: "STRIDES",
  subtitle: "... exploring the technology frontiers",
  motto: "EXPLORE · ANALYZE · INNOVATE",
  tagline: "The Future of Data Science",
  description:
    "STRIDES — A national-level Data Science convergence. Presented by PATHUB & SDS at Pragati University. Join student innovators, developers, and researchers across the country.",
  institution: "Pragati University",
  accreditation: "NAAC A+ Accredited",
  address: "ADB Road, Surampalem, Kakinada District, A.P. - 533437",
  department: "Department of CSE (Data Science)",
  presentedBy: "PATHUB – Pragati Advanced Technology Hub",
  partner: "Society for Data Science (SDS)",
  dates: "January 8 & 9, 2027",
  datesShort: "Jan 8 & 9",
  year: "2027",
  mode: "Online Mode",
  posterPath: "/assets/edatum-2k27-poster.jpg",
  prizePool: "Exciting Cash Prizes & Certificates",
  prizeDetails: "Cash Awards & Merit Credentials",
  contact: {
    email: "edatum@pragati.ac.in",
    phone: "+91 8985799517",
    location: "Department of CSE (Data Science), Pragati University, Surampalem",
  },
  social: {
    instagram: "https://www.instagram.com/edatum_2k26?igsh=enpmZHljaGJ1Y3M=",
  },
};

export const COMPETITIONS = [
  {
    id: "data-vista",
    slug: "data-vista",
    title: "Data Vista",
    subtitle: "Data Visualisation",
    shortDescription:
      "Transform complex, high-dimensional datasets into compelling, insightful dashboards and visual analytical charts.",
    icon: "BarChart3",
    format: "Individual or Team of 2",
    mode: "Online Mode",
    prizes: {
      winner: "Cash Prize & Merit Certificate",
      runnerUp: "Cash Prize & Certificate",
    },
    guidelines: [
      "Open to all undergraduate (UG) and postgraduate (PG) students across India.",
      "Participants will be provided standardized multi-domain datasets or may bring designated industry datasets.",
      "Allowed tools: Tableau, Power BI, Python (Matplotlib/Seaborn/Plotly), or Streamlit.",
      "Evaluation based on aesthetic design, exploratory insights, dashboard interactivity, and clarity.",
      "Final presentation: 5-minute live screen share followed by 2 minutes Q&A with the jury.",
    ],
    registrationLink: "https://forms.gle/9WKoM3BN1yqsCsFe9",
    coordinators: {
      faculty: "Mr. B. Janu Naik / Mr. K. Srikanth",
      students: [
        { name: "G. Krishna Kowshik", phone: "" },
        { name: "P. Ramya Sri", phone: "" },
      ],
    },
  },
  {
    id: "data-glimpse",
    slug: "data-glimpse",
    title: "Data Glimpse",
    subtitle: "Data Storytelling (Video)",
    shortDescription:
      "Craft engaging multimedia stories and video presentations that communicate meaningful data-backed narratives.",
    icon: "Video",
    format: "Individual or Team of 2",
    mode: "Online Mode",
    prizes: {
      winner: "Cash Prize & Merit Certificate",
      runnerUp: "Cash Prize & Certificate",
    },
    guidelines: [
      "Create a 3 to 5-minute video presentation communicating a complete data narrative.",
      "Translate raw numbers and trends into actionable stories understandable by non-technical stakeholders.",
      "Video submissions may use screen recordings, voiceovers, motion graphics, and live demonstrations.",
      "Evaluated on narrative structure, depth of factual analysis, visual pacing, and public speaking.",
      "Online screening and live evaluation during the event schedule.",
    ],
    registrationLink: "https://forms.gle/WGkzSwzhvdod4uwQ7",
    coordinators: {
      faculty: "Mr. B. Janu Naik / Mr. K. Srikanth",
      students: [
        { name: "G. Krishna Kowshik", phone: "" },
        { name: "P. Ramya Sri", phone: "" },
      ],
    },
  },
  {
    id: "data-nexus",
    slug: "data-nexus",
    title: "Data Nexus",
    subtitle: "Project Expo (with Agents)",
    shortDescription:
      "Showcase advanced data-driven software, autonomous AI agents, machine learning pipelines, and impactful prototypes.",
    icon: "Bot",
    format: "Teams of 2 to 4 Members",
    mode: "Online Mode",
    prizes: {
      winner: "Cash Prize & Merit Certificate",
      runnerUp: "Cash Prize & Certificate",
    },
    guidelines: [
      "Showcase working prototypes leveraging Data Science, Machine Learning, LLMs, or Autonomous AI Agents.",
      "Projects should address practical real-world problems (Healthcare, Agriculture, Smart Cities, FinTech, Education).",
      "Teams must present live system architecture, agent workflows, and tangible results.",
      "Judged on algorithmic novelty, engineering execution, agent autonomy, and scalability.",
      "Online evaluation via live interactive demo sessions with the judging panel.",
    ],
    registrationLink: "https://forms.gle/AyiTrh2tsg3RsLnD8",
    coordinators: {
      faculty: "Mr. B. Janu Naik / Mr. K. Srikanth",
      students: [
        { name: "G. Krishna Kowshik", phone: "" },
        { name: "P. Ramya Sri", phone: "" },
      ],
    },
  },
];

export const ABOUT_SECTIONS = [
  {
    title: "STRIDES 2K27 Vision",
    icon: "Compass",
    body: "STRIDES — exploring the technology frontiers. Organised by the Department of CSE (Data Science) to celebrate innovation, analytical thinking, and the transformative potential of artificial intelligence.",
  },
  {
    title: "PATHUB & SDS Collaboration",
    icon: "Cpu",
    body: "Presented by PATHUB (Pragati Advanced Technology Hub) in partnership with the Society for Data Science (SDS), bringing industry-relevant benchmark challenges, expert mentorship, and technical rigor.",
  },
  {
    title: "National Student Convergence",
    icon: "Globe",
    body: "100% online mode allowing participants from institutions across the country to demonstrate visual analytics, narrative storytelling, and autonomous AI agents without geographical barriers.",
  },
];
