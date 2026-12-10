interface Profile {
  name: string;
  role: string;
  summary: string;
  email?: string;
  resume?: string;
  socials: { label: string; href: string }[];
  journey: { date: string; title: string; description: string }[];
}

export const profile: Profile = {
  name: "Duc Nguyen",
  role: "Software engineer",
  summary:
    "I work at the intersection of backend engineering and applied AI, building reliable systems and intelligent applications.",
  socials: [],
  journey: [],
};

export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  ...(profile.journey.length ? [{ id: "journey", label: "Journey" }] : []),
  { id: "contact", label: "Contact" },
];
