export const nav = [
  { href: 'about/', label: 'Про нас' },
  { href: 'services/', label: 'Послуги' },
  { href: 'gallery/', label: 'Галерея' },
  { href: 'contacts/', label: 'Контакти' },
];

export const url = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
