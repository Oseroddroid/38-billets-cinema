// Données de démonstration : 5 éléments créés au premier lancement.
import { writeItems } from '../config/db.js';

const donnees = [
  {
    titre: "Réunion A",
    date: "2026-11-28",
    lieu: "Salle 1",
    participants: 8
  },
  {
    titre: "Atelier B",
    date: "2026-11-29",
    lieu: "Salle 2",
    participants: 12
  },
  {
    titre: "Conférence C",
    date: "2026-12-01",
    lieu: "En ligne",
    participants: 30
  },
  {
    titre: "Déjeuner D",
    date: "2026-12-03",
    lieu: "Café",
    participants: 5
  },
  {
    titre: "Formation E",
    date: "2026-12-05",
    lieu: "Salle 3",
    participants: 15
  }
];

export function seed() {
  const items = donnees.map((d, i) => ({
    _id: 'seed' + String(i + 1).padStart(21, '0'),
    creeLe: new Date().toISOString(),
    ...d
  }));
  writeItems(items);
  console.log('Seed terminé : ' + items.length + ' éléments.');
}

if (process.argv[1] && process.argv[1].endsWith('seed.js')) seed();
