export const user = { name: "Amine", avatar: "🧑", photo: "" };

export const siteData = {
  brand: "Facebook",
  logo: "/facebook.png", 
  notifications: 5,
};

export const banner = {
  emoji: "✨",
  title: "Bienvenue, Amine",
  subtitle: "Votre fil personnalisé, rien que pour vous.",
};

export const navTabs = [
  { id: "home", icon: "🏠", label: "Accueil" },
  { id: "video", icon: "▶️", label: "Vidéos" },
  { id: "market", icon: "🛍️", label: "Boutique" },
  { id: "groups", icon: "👥", label: "Groupes" },
  { id: "games", icon: "🎮", label: "Jeux" },
];

export const sidebarItems = [
  { id: 1, icon: "👤", label: "Mon profil" },
  { id: 2, icon: "🤖", label: "Assistant IA" },
  { id: 3, icon: "👫", label: "Amis" },
  { id: 4, icon: "🕘", label: "Souvenirs" },
  { id: 5, icon: "🔖", label: "Enregistrements" },
  { id: 6, icon: "👥", label: "Groupes" },
  { id: 7, icon: "🎬", label: "Reels" },
  { id: 8, icon: "🛒", label: "Marketplace" },
  { id: 9, icon: "📰", label: "Fil d'actualité" },
  { id: 10, icon: "📅", label: "Événements" },
];

export const stories = [
  { id: 1, name: "Créer une story", color: "#e4e6eb", emoji: "➕", isYou: true },
  { id: 2, name: "Promo", color: "linear-gradient(135deg,#f58529,#dd2a7b)", emoji: "🔥" },
  { id: 3, name: "Avis clients", color: "linear-gradient(135deg,#dd2a7b,#8134af)", emoji: "⭐" },
  { id: 4, name: "Coulisses", color: "linear-gradient(135deg,#8134af,#515bd4)", emoji: "🎬" },
  { id: 5, name: "Live", color: "linear-gradient(135deg,#515bd4,#0e7490)", emoji: "🎁" },
  { id: 6, name: "Offre", color: "linear-gradient(135deg,#0e7490,#22c55e)", emoji: "💎" },
];

export const createPost = {
  placeholder: "Quoi de neuf, Amine ?",
  actions: [
    { id: 1, icon: "🎥", label: "Vidéo en direct", color: "#f02849" },
    { id: 2, icon: "🖼️", label: "Photo/vidéo", color: "#45bd62" },
    { id: 3, icon: "✍️", label: "Story texte", color: "#8134af", type: "story" },
  ],
};

export const reactions = [
  { id: 1, emoji: "👍", label: "J'aime" },
  { id: 2, emoji: "❤️", label: "J'adore" },
  { id: 3, emoji: "😂", label: "Haha" },
  { id: 4, emoji: "😮", label: "Wow" },
  { id: 5, emoji: "😢", label: "Triste" },
];

export const posts = [
  {
    id: 1,
    brand: "MaMarque",
    avatar: "🚀",
    sponsored: true,
    time: "Sponsorisé",
    text: "Votre nouveau quotidien commence ici ✨\nRejoignez plus de 10 000 personnes qui gagnent du temps chaque jour. Essai gratuit 7 jours.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1000",
    cta: "Découvrir l'offre",
    link: "#inscription",
    likes: 1280,
    comments: 84,
    shares: 39,
    endsAt: "2026-12-31T23:59:59",
  },
  {
    id: 2,
    brand: "Sara B.",
    avatar: "👩",
    sponsored: false,
    time: "29 min",
    text: "Franchement, j'ai regretté de ne pas l'avoir fait plus tôt 🙌\nEn une semaine, mes journées sont plus simples. Je recommande !",
    image: null,
    cta: null,
    link: null,
    likes: 342,
    comments: 12,
    shares: 3,
    endsAt: null,
  },
];

export const notifications = [
  { id: 1, emoji: "💬", text: "Oussema Ben Ahmed vous a envoyé une pièce jointe.", time: "il y a 21 h", unread: true },
  { id: 2, emoji: "❤️", text: "Kraiem Kraiem a réagi à votre message.", time: "il y a 21 h", unread: true },
  { id: 3, emoji: "👥", text: "Étudiants à Gabès : nouvelle annonce.", time: "il y a 2 h", unread: true },
  { id: 4, emoji: "🎉", text: "Votre publication a atteint 100 réactions.", time: "hier", unread: false },
];

export const chat = {
  title: "Discussions",
  notice: { text: "Historique des discussions manquant.", action: "Restaurer maintenant" },
  filters: [
    { id: "all", label: "Tout" },
    { id: "unread", label: "Non lu" },
    { id: "groups", label: "Groupes" },
  ],
};

export const contacts = [
  { id: 1, name: "Imen Hamrouni", avatar: "👩‍🦰", message: "Fhmtk aaychk", time: "19 h", online: false, unread: true, group: false, typing: false },
  { id: 2, name: "Faidi Khiria", avatar: "👩", message: "Vous avez envoyé une pièce jointe", time: "21 h", online: true, unread: true, group: false, typing: true },
  { id: 3, name: "Kraiem Kraiem", avatar: "🧔", message: "A réagi ❤️ à votre message", time: "21 h", online: false, unread: false, group: false, typing: false },
  { id: 4, name: "Radhia BenMezhoud", avatar: "👩‍🦱", message: "Vous : ayé", time: "22 h", online: true, unread: false, group: false, typing: false },
  { id: 5, name: "Amine rh", avatar: "👨", message: "Vous avez envoyé une pièce jointe", time: "1 j", online: false, unread: false, group: false, typing: false },
  { id: 6, name: "Étudiants à Gabès", avatar: "🎓", message: "Amel : nouvelle annonce", time: "2 h", online: false, unread: true, group: true, typing: false },
];

export const storyComposer = {
  placeholder: "Partagez quelque chose avec vos amis…",
  maxLength: 150,
  backgrounds: [
    { id: 1, label: "Océan", value: "linear-gradient(135deg,#0ea5e9,#6366f1)" },
    { id: 2, label: "Coucher", value: "linear-gradient(135deg,#f97316,#dd2a7b)" },
    { id: 3, label: "Forêt", value: "linear-gradient(135deg,#22c55e,#0e7490)" },
    { id: 4, label: "Nuit", value: "linear-gradient(135deg,#0f0c29,#302b63)" },
    { id: 5, label: "Sucre", value: "linear-gradient(135deg,#f472b6,#a855f7)" },
  ],
};