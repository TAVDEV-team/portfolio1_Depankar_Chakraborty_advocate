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
    slug: "arman-hossain-nahid",
    name: "Adv. Arman Hossain Nahid",
    role: "Senior Associate",
    summary:
      "Commercial contracts, shareholder disputes, and domestic arbitration.",
    experience: "5 Yrs Experience",
    email: "ananya.sen@example.com",
    phone: "01715353165",
    image: "/Nahid.jpeg",
    bio: [
      "Adv. Arman Hossain Nahid advises corporate clients on commercial contracts, governance issues, and dispute strategy.",
      "His practice includes shareholder disputes and domestic arbitration proceedings, with an emphasis on practical resolution and careful preparation.",
    ],
    expertise: ["Corporate Contracts", "Shareholder Disputes", "Arbitration"],
    education: ["LL.B. (Honours)", "LL.M. Asa University Bangladesh"],
  },
  {
    slug: "rakib-hossain",
    name: "Adv. Rakib Hossain",
    role: "Junior Associate",
    summary:
      "Civil title suits, partition actions, land claims, and injunctions.",
    experience: "3 Yrs Experience",
    email: "rohan.mukherjee@example.com",
    phone: "01715353165",
    image: "/Rakib.jpeg",
    bio: [
      "Adv. Rakib Hossain represents clients in civil title, partition, land acquisition, and specific relief matters.",
      "He appears across district and appellate courts and helps clients assess evidence, interim relief, and litigation strategy.",
    ],
    expertise: ["Property Disputes", "Civil Title", "Injunctions"],
    education: ["LL.B. (Honours)", "LL.M. — Civil Law"],
  },
  {
    slug: "mazidul-islam",
    name: "Mazidul Islam Miazi",
    role: "Manager",
    summary:
      "Probate, succession, matrimonial settlements, and constitutional writs.",
    experience: "4 Yrs Experience",
    email: "meera.chatterjee@example.com",
    phone: "01715353165",
    image: "/Miazi.jpeg",
    bio: [
      "Mazidul Islam Miazi assists clients with probate, succession planning, matrimonial settlements, and constitutional writ matters.",
      "His approach combines careful factual analysis with clear, accessible advice for clients facing sensitive family or administrative disputes.",
    ],
    expertise: ["Family Law", "Succession", "Writ Litigation"],
    education: ["LL.B. (Honours)", "LL.M. — Constitutional Law"],
  },
  {
    slug: "nazmul-majhi",
    name: "Adv. Nazmul Majhi",
    role: "Junior Associate",
    summary:
      "Case preparation, legal research, document review, and client briefings.",
    experience: "4 Yrs Experience",
    email: "nadia.rahman@example.com",
    phone: "01715353165",
    image: "/Nazmul.jpeg",
    bio: [
      "Adv. Nadia Rahman supports civil and family litigation through legal research, document preparation, and detailed case review.",
      "She works closely with senior counsel to prepare submissions and keep clients informed throughout each stage of a matter.",
    ],
    expertise: ["Legal Research", "Case Preparation", "Civil Litigation"],
    education: ["LL.B. (Honours)", "LL.M. Candidate"],
  },
];
