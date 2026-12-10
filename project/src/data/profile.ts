interface Profile {
  name: string;
  fullName: string;
  role: string;
  careerDirection: string;
  summary: string;
  availability: string;
  education: {
    institution: string;
    program: string;
    period: string;
  };
  email?: string;
  resume?: string;
  socials: { label: string; href: string }[];
  internship: {
    duration: string;
    title: string;
    description: string;
  };
  journey: { date: string; title: string; description: string }[];
}

export const profile: Profile = {
  name: "Duc Nguyen",
  fullName: "Nguyễn Văn Anh Đức",
  role: "Software Engineer",
  careerDirection: "Aspiring Solution Architect",
  summary:
    "I’m a Software Engineering student at IUH focused on backend engineering, applied AI, and solution architecture. I’m interested in building intelligent software systems that solve real-world problems and enhance human capabilities.",
  availability: "Open to internship opportunities",
  education: {
    institution: "Industrial University of Ho Chi Minh City (IUH)",
    program: "Software Engineering",
    period: "September 2023 – December 2027 (expected)",
  },
  email: "nguyenvananhduc2005@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/dickese" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/duc-nguyen-b042032b7/",
    },
  ],
  internship: {
    duration: "2 months",
    title: "Java Developer Intern · Long Van System Solution",
    description:
      "Used Java to support product management for the company and its clients, prepare product data, and integrate it with Google Merchant Center for digital marketing.",
  },
  journey: [
    {
      date: "Present",
      title: "Career direction",
      description:
        "Open to software engineering internship opportunities, with a long-term direction toward solution architecture.",
    },
    {
      date: "September 2023 – December 2027 (expected)",
      title: "Software Engineering · IUH",
      description:
        "Studying Software Engineering at the Industrial University of Ho Chi Minh City.",
    },
    {
      date: "September – December 2026",
      title: "EngoLearn · Academic project",
      description:
        "Five-person team project. Independently developed Speaking AI and supported technical coordination.",
    },
    {
      date: "September – November 2026",
      title: "VitaLoom · Academic project",
      description:
        "Two-person team project. Owned assigned tracking and AI assistant features end to end.",
    },
  ],
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  ...(profile.journey.length ? [{ id: "journey", label: "Journey" }] : []),
  { id: "contact", label: "Contact" },
];
