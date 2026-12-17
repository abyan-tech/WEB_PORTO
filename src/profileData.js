export const EMAIL = 'hasanjo365@gmail.com';
export const GITHUB_USERNAME = 'abyan-tech';
export const GITHUB_CONTRIBUTION_USERNAME = 'HizbullahHasanIbrahim';
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;
export const WHATSAPP_DISPLAY = '0857-9976-9999';
export const WHATSAPP_URL = 'https://wa.me/6285799769999';
export const INSTAGRAM_HANDLE = '@hasan_h5n';
export const INSTAGRAM_URL = 'https://instagram.com/hasan_h5n';

export const socialChannels = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: WHATSAPP_DISPLAY,
    href: WHATSAPP_URL,
    ariaLabel: `Hubungi via WhatsApp di ${WHATSAPP_DISPLAY}`,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    value: INSTAGRAM_HANDLE,
    href: INSTAGRAM_URL,
    ariaLabel: `Kunjungi Instagram ${INSTAGRAM_HANDLE}`,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: `@${GITHUB_USERNAME}`,
    href: GITHUB_URL,
    ariaLabel: `Buka profil GitHub @${GITHUB_USERNAME}`,
  },
];

export const profile = {
  brand: 'MSA',
  displayWord: 'SYKB',
  firstName: 'Muhammad Syakib',
  lastName: 'Abyan',
  initials: 'MSA',
  tagline: 'Business Analyst',
  summary:
    'Menganalisis kebutuhan, menyusun solusi berbasis data, dan menghubungkan tujuan bisnis dengan implementasi digital yang terukur.',
  location: 'Ponorogo, Indonesia',
  photoUrl: '/fotoku/sykb-profile-rockon.png',
  email: EMAIL,
  githubUsername: GITHUB_USERNAME,
  github: GITHUB_URL,
  whatsapp: WHATSAPP_URL,
  whatsappDisplay: WHATSAPP_DISPLAY,
  instagram: INSTAGRAM_URL,
  instagramHandle: INSTAGRAM_HANDLE,
};

export const coreSkills = [
  'Business Process Analysis',
  'System Analysis',
  'Data Analysis',
  'IT Governance (COBIT 2019)',
  'UI/UX Design',
  'Leadership',
];
