export type Project = {
  title: string;
  description: string;
  type?: "CLIENT" | "CONCEPT" | "PERSONAL";
  image: string;
  link?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    title: "Northstar Academy",
    description:
      "A modern education website concept designed to help schools present their programs, facilities, and learning experience through a clean and engaging digital presence.",
    type: "CONCEPT",
    image: "/images/northern-academy.png",
    link: "./src/app/school/school.html",
    featured: true,
  },
  {
    title: "Velour Studio",
    description:
      "A premium hair and beauty salon website concept focused on elegant visuals, service discovery, and creating a refined online experience for clients.",
    type: "CONCEPT",
    image: "/images/velour.png",
    link: "./src/app/saloon/saloon.html",
    featured: true,
  },
  {
    title: "FORMA Estates",
    description:
      "A luxury real estate website concept designed to showcase properties through immersive imagery, sophisticated layouts, and a premium browsing experience.",
    type: "CONCEPT",
    image: "/images/forma.png",
    link: "./src/app/real-estate/real-estate.html",
    featured: true,
  },
];
