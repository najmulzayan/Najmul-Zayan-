export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  status: "Completed" | "Currently Enrolled" | "In Progress";
  description: string;
  achievements?: string[];
}

export const educationData: EducationItem[] = [
  {
    id: "college-bmt",
    degree: "Higher Secondary Academic Education (Ongoing)",
    institution: "Kaliganj BMT College",
    location: "Debiganj, Panchagarh, Bangladesh",
    period: "Present",
    status: "Currently Enrolled",
    description: "Currently pursuing academic studies while actively mastering Web Development, Python/JavaScript programming, and foundational Cybersecurity concepts.",
    achievements: [
      "Balancing academic studies with practical software development projects",
      "Active self-directed learning in Web Technologies and Computer Science principles",
      "Engaging in programming problem-solving & ethical security research"
    ]
  },
  {
    id: "ssc-dakhil",
    degree: "Secondary School Certificate (SSC / Dakhil)",
    institution: "Kaliganj Pradhanabad Chaliya Dakhil Madrasa",
    location: "Debiganj, Panchagarh, Bangladesh",
    period: "Completed",
    status: "Completed",
    description: "Successfully completed secondary education with a strong foundation in general subjects, ethics, discipline, and analytical skills.",
    achievements: [
      "Achieved Secondary School Certificate with distinction in core studies",
      "Discovered passion for computer science and web technology during school years"
    ]
  }
];
