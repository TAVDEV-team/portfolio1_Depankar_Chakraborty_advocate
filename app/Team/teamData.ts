export type TeamMember = {
  slug: string;
  name: string;
  role: string;
  summary: string;
  experience: string;
  email: string;
  phone: string;
  image: string;
  bio: string[];
  expertise: string[];
  education: string[];
};

export const teamMembers: TeamMember[] = [
  {
    slug: "ananya-sen",
    name: "Adv. Ananya Sen",
    role: "Senior Partner — Corporate & Arbitration",
    summary:
      "Commercial contracts, shareholder disputes, and domestic arbitration.",
    experience: "14 Yrs Experience",
    email: "ananya.sen@example.com",
    phone: "01715353165",
    image: "/lawyer1.webp",
    bio: [
      "Adv. Ananya Sen advises corporate clients on commercial contracts, governance issues, and dispute strategy.",
      "Her practice includes shareholder disputes and domestic arbitration proceedings, with an emphasis on practical resolution and careful preparation.",
    ],
    expertise: ["Corporate Contracts", "Shareholder Disputes", "Arbitration"],
    education: ["LL.B. (Honours)", "LL.M. — Corporate Law"],
  },
  {
    slug: "rohan-mukherjee",
    name: "Adv. Rohan Mukherjee",
    role: "Senior Associate — Civil & Property Law",
    summary:
      "Civil title suits, partition actions, land claims, and injunctions.",
    experience: "11 Yrs Experience",
    email: "rohan.mukherjee@example.com",
    phone: "01715353165",
    image: "/lawyer5.jpg",
    bio: [
      "Adv. Rohan Mukherjee represents clients in civil title, partition, land acquisition, and specific relief matters.",
      "He appears across district and appellate courts and helps clients assess evidence, interim relief, and litigation strategy.",
    ],
    expertise: ["Property Disputes", "Civil Title", "Injunctions"],
    education: ["LL.B. (Honours)", "LL.M. — Civil Law"],
  },
  {
    slug: "meera-chatterjee",
    name: "Adv. Meera Chatterjee",
    role: "Associate Counsel — Family & Writ Litigation",
    summary:
      "Probate, succession, matrimonial settlements, and constitutional writs.",
    experience: "8 Yrs Experience",
    email: "meera.chatterjee@example.com",
    phone: "01715353165",
    image: "/lawyer4.webp",
    bio: [
      "Adv. Meera Chatterjee assists clients with probate, succession planning, matrimonial settlements, and constitutional writ matters.",
      "Her approach combines careful factual analysis with clear, accessible advice for clients facing sensitive family or administrative disputes.",
    ],
    expertise: ["Family Law", "Succession", "Writ Litigation"],
    education: ["LL.B. (Honours)", "LL.M. — Constitutional Law"],
  },
  {
    slug: "nadia-rahman",
    name: "Adv. Nadia Rahman",
    role: "Junior Counsel — Civil Litigation",
    summary:
      "Case preparation, legal research, document review, and client briefings.",
    experience: "4 Yrs Experience",
    email: "nadia.rahman@example.com",
    phone: "01715353165",
    image: "/lawyer.webp",
    bio: [
      "Adv. Nadia Rahman supports civil and family litigation through legal research, document preparation, and detailed case review.",
      "She works closely with senior counsel to prepare submissions and keep clients informed throughout each stage of a matter.",
    ],
    expertise: ["Legal Research", "Case Preparation", "Civil Litigation"],
    education: ["LL.B. (Honours)", "LL.M. Candidate"],
  },
];
