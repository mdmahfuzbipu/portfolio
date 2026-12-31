
export const profile = {
  name: "Md. Mahfuz Hossain",
  shortName: "Mahfuz",
  title: "Software Developer & Researcher",

  description:
    "I build practical software solutions and explore artificial intelligence through research, with an interest in connecting engineering concepts to real-world applications.",

  location: "Bangladesh",

  availability: "Open to opportunities",

  education: {
    degree: "B.Sc. in Information and Communication Engineering",
    university: "Bangladesh Army University of Engineering and Technology",
    shortName: "BAUET",
    cgpa: "3.9/4.00",
  },

  social: {
    github: "https://github.com/mdmahfuzbipu",
    linkedin:
      "https://www.linkedin.com/in/muhammadmahfuzhossain",
  },

  images: {
    portrait: "/images/profile/portrait.jpg",
  },

  stats: [
    {
      value: "3.9/4.00",
      label: "Undergraduate CGPA",
    },
    {
      value: "ICPC",
      label: "Asia Dhaka Regionalist",
    },
    {
      value: "Leadership",
      label: "Multiple organizations",
    },
  ],
} as const;
