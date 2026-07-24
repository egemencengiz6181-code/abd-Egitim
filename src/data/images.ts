/**
 * Stock görseller — Unsplash üzerinden optimize edilmiş (auto=format, q=70) olarak servis edilir.
 * Soluk/kurumsal arka planlar için overlay'ler bileşenlerde uygulanır.
 */
const U = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`

export const IMG = {
  hero: U('1523240795612-9a054b0db644', 900),
  classroom: U('1427504494785-3a9ca7044f45', 900),
  campus: U('1562774053-701939374585', 1200),
  library: U('1481627834876-b7833e8f5570', 1000),
  study: U('1522202176988-66273c2fd55f', 1000),
  graduation: U('1627556704302-624286467c65', 1200),
  teacher: U('1544717305-2782549b5136', 900),
  science: U('1532094349884-543bc11b234d', 900),
  reading: U('1503676260728-1c00da094a0b', 900),
  contact: U('1497633762265-9d179a990aa6', 1000),
  avatars: [
    U('1500648767791-00dcc994a43e', 96),
    U('1494790108377-be9c29b29330', 96),
    U('1507003211169-0a1dd7228f2d', 96),
    U('1438761681033-6461ffad8d80', 96),
  ],
} as const
