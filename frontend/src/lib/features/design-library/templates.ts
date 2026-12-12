import type { Template } from '../../types';
import LandingMini from './templates/LandingMini.svelte';
import ProfileCard from './templates/ProfileCard.svelte';
import PricingCards from './templates/PricingCards.svelte';
import LoginForm from './templates/LoginForm.svelte';

// Mau nambah template baru? Buat komponen di folder /templates,
// lalu daftarkan di array ini. Selesai.
export const templates: Template[] = [
  {
    id: 'landing-mini',
    name: 'Mini Landing Page',
    description: 'Navbar, hero, dan kartu fitur. Kerangka dasar hampir semua website.',
    level: 'Basic',
    tags: ['Website', 'Hero', 'Navbar'],
    component: LandingMini,
    defaults: {
      bg: '#dfdfe9',
      surface: '#ebebf5',
      primary: '#896cf1',
      accent: '#ffb454',
      text: '#201f46'
    },
  },
  {
    id: 'profile-card',
    name: 'Profile Card',
    description: 'Kartu profil dengan avatar, statistik, dan dua tombol aksi.',
    level: 'Basic',
    tags: ['Card', 'Profile'],
    component: ProfileCard,
    defaults: {
      bg: '#f6dfe6',
      surface: '#fbeaf0',
      primary: '#e5638f',
      accent: '#ffc2a1',
      text: '#4a1d33'
    },
  },
  {
    id: 'pricing-cards',
    name: 'Pricing Cards',
    description: 'Tiga paket harga, satu di antaranya disorot sebagai pilihan utama.',
    level: 'Mid',
    tags: ['Pricing', 'Card', 'Grid'],
    component: PricingCards,
    defaults: {
      bg: '#d9eee6',
      surface: '#e6f6f0',
      primary: '#2f9e7a',
      accent: '#ffd166',
      text: '#123a2d'
    },
  },
  {
    id: 'login-form',
    name: 'Login Form',
    description: 'Form login dengan input "cekung", toggle, dan tombol sosial.',
    level: 'Mid',
    tags: ['Form', 'Input'],
    component: LoginForm,
    defaults: {
      bg: '#dce6f7',
      surface: '#e8effb',
      primary: '#4f7cff',
      accent: '#ffb4a2',
      text: '#1c2a52'
    },
  }
];

export const getTemplate = (id: string) => templates.find((t) => t.id === id);
