import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Relationship Reset Toolkit',
    short_name: 'RelationshipReset',
    description: 'Build deeper connection in 7 simple steps',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#e35770',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
      // Add more icon sizes as needed
      // {
      //   src: '/icon-192x192.png',
      //   sizes: '192x192',
      //   type: 'image/png',
      // },
      // {
      //   src: '/icon-512x512.png',
      //   sizes: '512x512',
      //   type: 'image/png',
      // },
    ],
  };
}