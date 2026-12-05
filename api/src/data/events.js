export const events = [
  {
    id: "atelier-design-thinking",
    titre: "Atelier de design thinking",
    date: "2027-01-15",
    lieu: "Maison des associations, Agadir",
    categorie: "Atelier",
    description:
      "Une séance créative pour imaginer des solutions concrètes aux défis du quotidien.",
  },
  {
    id: "conference-climat",
    titre: "Conférence : agir pour le climat",
    date: "2027-02-10",
    lieu: "Université Ibn Zohr, Agadir",
    categorie: "Conférence",
    description:
      "Des spécialistes partagent des pistes locales pour accélérer la transition écologique.",
  },
  {
    id: "hackathon-numerique",
    titre: "Hackathon numérique solidaire",
    date: "2027-03-20",
    lieu: "Technopark Souss-Massa",
    categorie: "Numérique",
    description:
      "Formez une équipe et créez en une journée un prototype utile à la communauté.",
  },
  {
    id: "rencontre-entrepreneurs",
    titre: "Rencontre des entrepreneurs",
    date: "2027-04-08",
    lieu: "Espace Créatif, Agadir",
    categorie: "Entrepreneuriat",
    description:
      "Échangez avec des créateurs d’entreprise et développez votre réseau professionnel.",
  },
  {
    id: "atelier-photographie",
    titre: "Découvrir la photographie urbaine",
    date: "2027-04-23",
    lieu: "Place Al Amal, Agadir",
    categorie: "Culture",
    description:
      "Parcourez la ville avec un photographe et apprenez à raconter une histoire en images.",
  },
  {
    id: "journee-benevolat",
    titre: "Journée du bénévolat",
    date: "2027-05-15",
    lieu: "Jardin Olhao, Agadir",
    categorie: "Solidarité",
    description:
      "Rencontrez les associations locales et découvrez comment donner un peu de votre temps.",
  },
  {
    id: "concert-printemps",
    titre: "Concert des talents du printemps",
    date: "2027-06-05",
    lieu: "Théâtre de verdure, Agadir",
    categorie: "Musique",
    description:
      "Une soirée en plein air consacrée aux musiciens émergents de la région.",
  },
  {
    id: "forum-orientation",
    titre: "Forum des études et des métiers",
    date: "2027-06-19",
    lieu: "Palais des congrès, Agadir",
    categorie: "Orientation",
    description:
      "Rencontrez des établissements et des professionnels pour préparer votre avenir.",
  },
];

export function filterEvents(
  eventList,
  { q = "", categorie = "" } = {},
) {
  const searchTerm = q.trim().toLocaleLowerCase("fr");
  const selectedCategory = categorie.trim().toLocaleLowerCase("fr");

  return eventList.filter((event) => {
    const matchesSearch =
      !searchTerm ||
      event.titre.toLocaleLowerCase("fr").includes(searchTerm) ||
      event.lieu.toLocaleLowerCase("fr").includes(searchTerm);
    const matchesCategory =
      !selectedCategory ||
      event.categorie.toLocaleLowerCase("fr") === selectedCategory;

    return matchesSearch && matchesCategory;
  });
}
