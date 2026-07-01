import { Utensils, Car, ShoppingBag, Film, Receipt, Activity, Briefcase, Gift, CircleHelp } from 'lucide-react-native';

// App Theme Colors (Premium Glassmorphism & Neon Dark Theme)
export const THEME = {
  background: '#0F0F12',
  card: '#181820',
  cardSecondary: '#22222E',
  border: '#2E2E3E',
  text: '#FFFFFF',
  textMuted: '#9CA3AF',
  textSecondary: '#D1D5DB',
  primary: '#8B5CF6', // Neon Purple
  primaryMuted: '#6D28D9',
  accent: '#06B6D4', // Cyan accent
  expense: '#F43F5E', // Neon Red/Rose
  income: '#10B981', // Neon Emerald Green
  warning: '#F59E0B',
};

// Categories configuration with Lucide React Native Icons
export const CATEGORIES = {
  food: { name: 'Alimentation', icon: Utensils, color: '#F43F5E', bg: 'rgba(244, 63, 94, 0.15)', emoji: '🍔' },
  transport: { name: 'Transport', icon: Car, color: '#3B82F6', bg: 'rgba(59, 130, 246, 0.15)', emoji: '🚗' },
  shopping: { name: 'Shopping', icon: ShoppingBag, color: '#EC4899', bg: 'rgba(236, 72, 153, 0.15)', emoji: '🛍️' },
  entertainment: { name: 'Loisirs', icon: Film, color: '#8B5CF6', bg: 'rgba(139, 92, 246, 0.15)', emoji: '🎬' },
  bills: { name: 'Factures & Loyer', icon: Receipt, color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.15)', emoji: '🧾' },
  health: { name: 'Santé', icon: Activity, color: '#06B6D4', bg: 'rgba(6, 182, 212, 0.15)', emoji: '🏥' },
  salary: { name: 'Salaire / Revenus', icon: Briefcase, color: '#10B981', bg: 'rgba(16, 185, 129, 0.15)', emoji: '💼' },
  gift: { name: 'Cadeau & Dons', icon: Gift, color: '#D946EF', bg: 'rgba(217, 70, 239, 0.15)', emoji: '🎁' },
  other: { name: 'Autre', icon: CircleHelp, color: '#6B7280', bg: 'rgba(107, 114, 128, 0.15)', emoji: '📦' },
};

/**
 * Formats amount into FCFA space-separated format (e.g. 25 000 FCFA).
 * @param {number} amount
 */
export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return '0 FCFA';
  // Formats as e.g. "12 500" with space separators
  const parts = Math.round(amount).toString().split('.');
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${parts.join('.')} FCFA`;
};

/**
 * Format ISO Date string into readable French date.
 * Displays "Aujourd'hui", "Hier", or standard "DD Month YYYY".
 * @param {string} dateString
 */
export const formatDate = (dateString) => {
  if (!dateString) return '';
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  // Strip hours for comparison
  const isSameDay = (d1, d2) =>
    d1.getDate() === d2.getDate() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getFullYear() === d2.getFullYear();

  if (isSameDay(date, today)) {
    return "Aujourd'hui";
  } else if (isSameDay(date, yesterday)) {
    return 'Hier';
  }

  // General format in French
  const months = [
    'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
    'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'
  ];
  
  const day = date.getDate();
  const month = months[date.getMonth()];
  const year = date.getFullYear();

  const currentYear = today.getFullYear();
  if (year === currentYear) {
    return `${day} ${month}`;
  }
  return `${day} ${month} ${year}`;
};
