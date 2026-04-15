export interface Artisan {
  id: string;
  name: string;
  photo: string;
  location: string;
  category: string;
  rating: number;
  reviewCount: number;
  description: string;
  services: Service[];
  featured: boolean;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  artisanId: string;
  artisanName: string;
  artisanPhoto: string;
  rating: number;
  reviewCount: number;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  artisanId: string;
}

export interface SubCategory {
  id: string;
  name: string;
  icon?: string;
  backgroundGradient?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  subcategories: SubCategory[];
  backgroundImage?: string;
  backgroundGradient?: string;
  color?: string;
}

export const categories: Category[] = [
  {
    id: "plumbing",
    name: "Plomberie",
    icon: "🔧",
    count: 45,
    backgroundGradient: "linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)",
    color: "from-blue-400 to-blue-700",
    subcategories: [
      { id: "plumbing-cold", name: "Plomberie Froide", icon: "❄️", backgroundGradient: "linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)" },
      { id: "plumbing-hot", name: "Plomberie Chaude", icon: "🔥", backgroundGradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)" },
      { id: "plumbing-emergency", name: "Urgences & Dépannage", icon: "🚨", backgroundGradient: "linear-gradient(135deg, #ef4444 0%, #dc2626 100%)" },
    ],
  },
  {
    id: "carpentry",
    name: "Menuiserie",
    icon: "🪚",
    count: 38,
    backgroundGradient: "linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)",
    color: "from-purple-400 to-purple-700",
    subcategories: [
      { id: "carpentry-interior", name: "Menuiserie Intérieure", icon: "🚪", backgroundGradient: "linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)" },
      { id: "carpentry-exterior", name: "Menuiserie Extérieure", icon: "🪟", backgroundGradient: "linear-gradient(135deg, #bfdbfe 0%, #93c5fd 100%)" },
      { id: "carpentry-cabinetry", name: "Ébénisterie & Meubles", icon: "🛋️", backgroundGradient: "linear-gradient(135deg, #92400e 0%, #78350f 100%)" },
    ],
  },
  {
    id: "electrical",
    name: "Électricité",
    icon: "⚡",
    count: 33,
    backgroundGradient: "linear-gradient(135deg, #eab308 0%, #ca8a04 100%)",
    color: "from-yellow-400 to-yellow-700",
    subcategories: [
      { id: "electrical-installation", name: "Installations Électriques", icon: "⚡", backgroundGradient: "linear-gradient(135deg, #facc15 0%, #eab308 100%)" },
      { id: "electrical-maintenance", name: "Dépannage & Maintenance", icon: "🔧", backgroundGradient: "linear-gradient(135deg, #d4af37 0%, #aa8c2c 100%)" },
      { id: "electrical-lighting", name: "Éclairage & Automatisme", icon: "💡", backgroundGradient: "linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)" },
    ],
  },
  {
    id: "masonry",
    name: "Maçonnerie",
    icon: "🧱",
    count: 28,
    backgroundGradient: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
    color: "from-orange-400 to-orange-700",
    subcategories: [
      { id: "masonry-construction", name: "Maçonnerie Générale", icon: "🏗️", backgroundGradient: "linear-gradient(135deg, #fdba74 0%, #fb923c 100%)" },
      { id: "masonry-tiling", name: "Carrelage & Revêtements", icon: "🧩", backgroundGradient: "linear-gradient(135deg, #cbd5e1 0%, #94a3b8 100%)" },
      { id: "masonry-restoration", name: "Restauration & Rénovation", icon: "🏛️", backgroundGradient: "linear-gradient(135deg, #a16207 0%, #7c2d12 100%)" },
    ],
  },
];

export const artisans: Artisan[] = [
  {
    id: "1",
    name: "Jean-Pierre Dubois",
    photo: "/images/Artisan1.jpg",
    location: "Paris, 75011",
    category: "plumbing",
    rating: 4.8,
    reviewCount: 124,
    description: "Plombier certifié avec plus de 15 ans d'expérience. Spécialisé dans les installations sanitaires, réparations d'urgence et rénovation de salles de bain.",
    services: [],
    featured: true,
  },
  {
    id: "3",
    name: "Ahmed Benali",
    photo: "/images/Artisan2.jpg",
    location: "Marseille, 13001",
    category: "electrical",
    rating: 4.7,
    reviewCount: 87,
    description: "Électricien agréé, interventions rapides et soignées. Mise aux normes, dépannage et installations neuves.",
    services: [],
    featured: true,
  },
  {
    id: "5",
    name: "Thomas Moreau",
    photo: "/images/Artisan3.jpg",
    location: "Toulouse, 31000",
    category: "carpentry",
    rating: 4.9,
    reviewCount: 112,
    description: "Menuisier ébéniste, fabrication sur mesure de meubles et aménagements intérieurs en bois noble.",
    services: [],
    featured: true,
  },
];

export const services: Service[] = [
  { id: "s1", title: "Réparation fuite d'eau", description: "Détection et réparation de fuites, remplacement de joints et tuyauterie.", price: 80, category: "plumbing", artisanId: "1", artisanName: "Jean-Pierre Dubois", artisanPhoto: artisans[0].photo, rating: 4.8, reviewCount: 45 },
  { id: "s2", title: "Installation sanitaire", description: "Installation complète de WC, lavabo, douche ou baignoire.", price: 250, category: "plumbing", artisanId: "1", artisanName: "Jean-Pierre Dubois", artisanPhoto: artisans[0].photo, rating: 4.7, reviewCount: 32 },
  { id: "s5", title: "Mise aux normes électriques", description: "Diagnostic et mise en conformité de votre installation électrique.", price: 150, category: "electrical", artisanId: "3", artisanName: "Ahmed Benali", artisanPhoto: artisans[1].photo, rating: 4.7, reviewCount: 41 },
  { id: "s6", title: "Installation prises & interrupteurs", description: "Ajout ou remplacement de prises, interrupteurs et points lumineux.", price: 60, category: "electrical", artisanId: "3", artisanName: "Ahmed Benali", artisanPhoto: artisans[1].photo, rating: 4.6, reviewCount: 29 },
  { id: "s8", title: "Meuble sur mesure", description: "Conception et fabrication de meubles personnalisés en bois massif.", price: 500, category: "carpentry", artisanId: "5", artisanName: "Thomas Moreau", artisanPhoto: artisans[2].photo, rating: 4.9, reviewCount: 67 },
  { id: "s9", title: "Pose de parquet", description: "Pose de parquet massif, flottant ou stratifié avec finition parfaite.", price: 45, category: "carpentry", artisanId: "5", artisanName: "Thomas Moreau", artisanPhoto: artisans[2].photo, rating: 4.8, reviewCount: 38 },
];

// Link services back to artisans
artisans.forEach(a => {
  a.services = services.filter(s => s.artisanId === a.id);
});

export const reviews: Review[] = [
  { id: "r1", author: "Claire D.", rating: 5, comment: "Travail impeccable, Jean-Pierre est intervenu rapidement et a résolu ma fuite en un rien de temps. Je recommande !", date: "2024-01-15", artisanId: "1" },
  { id: "r2", author: "Marc T.", rating: 4, comment: "Bon travail dans l'ensemble, prix raisonnable. Petit retard à l'arrivée mais résultat satisfaisant.", date: "2024-02-03", artisanId: "1" },
  { id: "r5", author: "Nadia K.", rating: 4, comment: "Ahmed est compétent et professionnel. Installation rapide et propre.", date: "2024-02-15", artisanId: "3" },
  { id: "r6", author: "Lucas B.", rating: 5, comment: "Thomas a créé une bibliothèque sur mesure exceptionnelle. Artisan passionné !", date: "2024-01-28", artisanId: "5" },
];
