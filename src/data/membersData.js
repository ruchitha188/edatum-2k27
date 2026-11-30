/**
 * EDATUM 2K27 – STRIDES
 * Official Leadership & Coordinators
 * 
 * STRICT COMPLIANCE WITH OFFICIAL DESIGNATIONS:
 * 
 * HEAD OF THE DEPARTMENT:
 * Mr. M. V. Rajesh
 * Associate Professor
 * 
 * FACULTY COORDINATORS:
 * Mr. B. Janu Naik
 * Mr. K. Srikanth
 * 
 * STUDENT COORDINATORS:
 * G. Krishna Kowshik
 * P. Ramya Sri
 */

const HEAD_OF_DEPARTMENT = {
  sectionTitle: "HEAD OF THE DEPARTMENT",
  name: "Mr. M. V. Rajesh",
  designation: "Associate Professor",
  role: "Head of the Department",
  department: "Department of CSE (Data Science)",
  institution: "Pragati University",
  avatar: "https://ui-avatars.com/api/?name=M+V+Rajesh&background=061B69&color=FFD21C&bold=true&size=256",
};

const FACULTY_COORDINATORS = [
  {
    id: "fc-1",
    name: "Mr. B. Janu Naik",
    designation: "Faculty Coordinator",
    role: "Faculty Coordinator",
    department: "Department of CSE (Data Science)",
    institution: "Pragati University",
    avatar: "https://ui-avatars.com/api/?name=B+Janu+Naik&background=0879DB&color=FFFFFF&bold=true&size=256",
  },
  {
    id: "fc-2",
    name: "Mr. K. Srikanth",
    designation: "Faculty Coordinator",
    role: "Faculty Coordinator",
    department: "Department of CSE (Data Science)",
    institution: "Pragati University",
    avatar: "https://ui-avatars.com/api/?name=K+Srikanth&background=0879DB&color=FFFFFF&bold=true&size=256",
  },
];

const STUDENT_COORDINATORS = [
  {
    id: "sc-1",
    name: "G. Krishna Kowshik",
    designation: "Student Coordinator",
    role: "Student Coordinator",
    department: "Department of CSE (Data Science)",
    institution: "Pragati University",
    avatar: "https://ui-avatars.com/api/?name=G+Krishna+Kowshik&background=E8F7FF&color=061B69&bold=true&size=256",
  },
  {
    id: "sc-2",
    name: "P. Ramya Sri",
    designation: "Student Coordinator",
    role: "Student Coordinator",
    department: "Department of CSE (Data Science)",
    institution: "Pragati University",
    avatar: "https://ui-avatars.com/api/?name=P+Ramya+Sri&background=E8F7FF&color=061B69&bold=true&size=256",
  },
];

const ORGANIZERS = [
  {
    organization: "Pragati University",
    title: "Pragati University",
    detail: "Accredited with NAAC A+ Grade · Surampalem, Kakinada District",
    subtitle: "Accredited with NAAC A+ Grade",
  },
  {
    organization: "PATHUB",
    title: "PATHUB",
    detail: "Pragati Advanced Technology Hub (Presenting Partner)",
    subtitle: "Pragati Advanced Technology Hub",
  },
  {
    organization: "Society for Data Science (SDS)",
    title: "Society for Data Science (SDS)",
    detail: "Technical & Professional Knowledge Partner",
    subtitle: "Professional Knowledge Partner",
  },
];

export const COMMITTEE_DATA = {
  headOfDepartment: HEAD_OF_DEPARTMENT,
  facultyCoordinators: FACULTY_COORDINATORS,
  studentCoordinators: STUDENT_COORDINATORS,
  // Aliases for component flexibility
  faculty: FACULTY_COORDINATORS,
  students: STUDENT_COORDINATORS,
  advisory: ORGANIZERS,
  organizers: ORGANIZERS,
};
