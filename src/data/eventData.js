/**
 * EDATUM 2K27 – STRIDES
 * Pragati University (NAAC A+ Accredited)
 * Department of CSE (Data Science)
 * Presented by PATHUB – Pragati Advanced Technology Hub
 * In Association with SDS (Society for Data Science)
 * 
 * EXACT OFFICIAL COMPETITIONS (EXACTLY THREE)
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
    number: "01",
    id: "data-vista",
    slug: "data-vista",
    title: "DATA VISTA",
    category: "Data Visualisation",
    subtitle: "Data Visualisation",
    description:
      "Data Vista is a data visualization competition where participants transform raw datasets into meaningful and visually appealing dashboards using tools like Tableau, Power BI, Excel, or Python. The event encourages students to analyze data, identify valuable insights, and present their findings through creative and effective visualizations.",
    icon: "BarChart3",
    themeColor: "from-blue-500 to-sky-400",
    whatsappGroup: "https://chat.whatsapp.com/GR5s23JpWIXCwrGjshBo5Z",
    tools: ["Tableau", "Power BI", "Excel", "Python (Matplotlib/Seaborn/Plotly)", "Streamlit"],
    highlights: [
      "Transform raw datasets into actionable intelligence",
      "Interactive dashboard aesthetics and responsive charts",
      "Identification and visual presentation of key findings",
    ],
  },
  {
    number: "02",
    id: "data-glimpse",
    slug: "data-glimpse",
    title: "DATA GLIMPSE",
    category: "Data Storytelling (Video)",
    subtitle: "Data Storytelling (Video)",
    description:
      "Data Glimpse is a data storytelling competition where participants transform a given dataset into an engaging and meaningful story using AI-generated or animated videos. Participants must analyze the provided data, identify key insights, and creatively present them through a short, visually appealing video that makes complex data easy to understand.",
    icon: "Video",
    themeColor: "from-cyan-500 to-blue-600",
    posterPath: "/assets/data-glimpse-poster.jpg",
    whatsappGroup: "https://chat.whatsapp.com/DwkkbUqUoS96udkgvkJSqx?s=cl&p=a&iam=2",
    tools: ["AI Video Generators", "Animation Suites", "Screen Capture & Motion Graphics", "Data Narratives"],
    highlights: [
      "Engaging multimedia story from given datasets",
      "AI-generated, animated or motion-graphics format",
      "Translating complex analytical concepts into intuitive videos",
    ],
    facultyCoordinator: {
      name: "Mrs. Y. Suma Chamundeshwari",
      designation: "Assistant Professor",
      role: "Faculty Co-ordinator",
      department: "Department of CSE (Data Science)",
      institution: "Pragati University",
    },
    studentCoordinators: [
      {
        name: "B. Sathish",
        phone: "9014058327",
        role: "Student Co-ordinator",
      },
      {
        name: "B. Hiranmai",
        phone: "8639929652",
        role: "Student Co-ordinator",
      },
      {
        name: "Rajeshwari Tiwari",
        phone: "9966675899",
        role: "Student Co-ordinator",
      },
    ],
  },
  {
    number: "03",
    id: "data-nexus",
    slug: "data-nexus",
    title: "DATA NEXUS",
    category: "Project Expo (with Agents)",
    subtitle: "Project Expo (with Agents)",
    description:
      "Data Nexus is a Project Expo designed to provide students with a platform to showcase their innovative projects, technical skills, and creative ideas. Participants present their projects in various domains, demonstrate real-world applications, and explain the problem statement, proposed solutions, technologies used, and outcomes.",
    icon: "Bot",
    themeColor: "from-blue-600 to-indigo-600",
    whatsappGroup: "https://chat.whatsapp.com/JRHMTnjpno4FkhgEsWdSlN?s=cl&p=a&iam=2",
    tools: ["Autonomous AI Agents", "Machine Learning Pipelines", "Full-Stack AI Apps", "Cloud Deployments"],
    highlights: [
      "Project showcase across multi-disciplinary domains",
      "Live demonstration of working real-world applications",
      "Clear articulation of problem statement, architecture and outcomes",
    ],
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
