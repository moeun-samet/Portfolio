import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Moeun Samet - Full Stack Developer',
    short_name: 'Moeun Samet',
    description: 'Portfolio of Moeun Samet, Full Stack Developer.',
    start_url: '/',
    display: 'standalone',
    background_color: '#071426',
    theme_color: '#071426',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
