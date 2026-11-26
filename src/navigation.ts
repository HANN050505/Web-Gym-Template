import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Beranda',
      href: getPermalink('/'),
    },
    {
      text: 'Fasilitas',
      href: getPermalink('/#fasilitas'),
    },
    {
      text: 'Paket & Tarif',
      href: getPermalink('/#paket'),
    },
    {
      text: 'Cek Member',
      href: getPermalink('/#cek-member'),
    },
    {
      text: 'Pelatih',
      href: getPermalink('/#pelatih'),
    },
    {
      text: 'Lokasi & Jam Buka',
      href: getPermalink('/#lokasi'),
    },
  ],
  actions: [
    {
      text: 'Daftar Sekarang',
      href: 'https://wa.me/6281234567890?text=Halo%20DOEL%20GYM,%20saya%20ingin%20mendaftar%20paket%20membership%20gym!',
      target: '_blank',
      icon: 'tabler:brand-whatsapp',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Fasilitas Gym',
      links: [
        { text: 'Area Angkat Beban & Powerlifting', href: '/#fasilitas' },
        { text: 'Cardio Theatre & Treadmill', href: '/#fasilitas' },
        { text: 'Functional Cross-Training Studio', href: '/#fasilitas' },
        { text: 'Ruang Sauna & Locker Room', href: '/#fasilitas' },
      ],
    },
    {
      title: 'Pilihan Membership',
      links: [
        { text: 'Daily Pass (Harian)', href: '/#paket' },
        { text: 'Monthly Regular (Bulanan)', href: '/#paket' },
        { text: 'Silver 3 Bulan', href: '/#paket' },
        { text: 'Gold 6 Bulan & Platinum 1 Tahun', href: '/#paket' },
      ],
    },
    {
      title: 'Layanan Member',
      links: [
        { text: 'Cek Status Keanggotaan', href: '/#cek-member' },
        { text: 'Panduan Presensi QR & Barcode', href: '/#cek-member' },
        { text: 'Konsultasi Personal Trainer', href: '/#pelatih' },
        { text: 'Portal Manajemen Internal', href: 'http://localhost:8000' },
      ],
    },
    {
      title: 'Informasi Gym',
      links: [
        { text: 'Jam Buka: 06.00 – 22.00 WIB', href: '/#lokasi' },
        { text: 'Lokasi & Petunjuk Arah', href: '/#lokasi' },
        { text: 'Tanya Jawab (FAQ)', href: '/#faq' },
        { text: 'Hubungi WhatsApp Kasir', href: 'https://wa.me/6281234567890' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Syarat & Ketentuan Gym', href: '/terms' },
    { text: 'Kebijakan Privasi Anggota', href: '/privacy' },
  ],
  socialLinks: [
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://instagram.com' },
    { ariaLabel: 'WhatsApp', icon: 'tabler:brand-whatsapp', href: 'https://wa.me/6281234567890' },
    { ariaLabel: 'TikTok', icon: 'tabler:brand-tiktok', href: 'https://tiktok.com' },
  ],
  footNote: `
    <span class="font-semibold text-heading">DOEL GYM</span> &bull; Pusat Kebugaran & Pelatihan Beban Profesional. Hak Cipta Dilindungi &copy; ${new Date().getFullYear()}.
  `,
};
