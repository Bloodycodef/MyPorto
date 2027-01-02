import fs from 'node:fs';
import path from 'node:path';
import {
  ProfilePhotoRotator,
  type PortraitSlide,
} from '@/components/public/profile-photo-rotator';

function findPublicImage(candidates: string[]): string | null {
  for (const rel of candidates) {
    if (fs.existsSync(path.join(process.cwd(), 'public', rel))) {
      return rel;
    }
  }
  return null;
}

export function ProfilePhoto({ name }: { name: string }) {
  const first = findPublicImage(['/images/profile.png', '/images/profile.jpg', '/images/profile.webp']);
  const second = findPublicImage([
    '/images/profile-2.png',
    '/images/profile-2.jpg',
    '/images/profile-2.webp',
  ]);

  if (!first) {
    return (
      <div
        role="img"
        aria-label="Photo placeholder"
        className="card-editorial mx-auto grid aspect-square w-full max-w-[350px] place-items-center rounded-full text-center text-sm text-[var(--muted)]"
      >
        <span>
          [PHOTO]
          <br />
          Add public/images/profile.png
        </span>
      </div>
    );
  }

  const slides: PortraitSlide[] = second
    ? [
        {
          src: first,
          alt: `Portrait of ${name} (photo 1)`,
          tintClass: 'bg-gradient-to-b from-[#EDE6DB] via-[#CADCF7] to-[#2A72DE]/80 dark:from-[#161513] dark:via-[#1E3F73] dark:to-[#2A72DE]/80',
        },
        {
          src: second,
          alt: `Portrait of ${name} (photo 2)`,
          tintClass: 'bg-gradient-to-b from-[#E5EDF9] via-[#9FC0F0] to-[#2056A7] dark:from-[#161513] dark:via-[#2056A7] dark:to-[#9FC0F0]/70',
        },
      ]
    : [
        {
          src: first,
          alt: `Portrait of ${name} (frame 1)`,
          tintClass: 'bg-gradient-to-b from-[#EDE6DB] via-[#CADCF7] to-[#2A72DE]/80 dark:from-[#161513] dark:via-[#1E3F73] dark:to-[#2A72DE]/80',
        },
        {
          src: first,
          alt: `Portrait of ${name} (frame 2)`,
          zoom: true,
          tintClass: 'bg-gradient-to-b from-[#E5EDF9] via-[#9FC0F0] to-[#2056A7] dark:from-[#161513] dark:via-[#2056A7] dark:to-[#9FC0F0]/70',
        },
      ];

  return <ProfilePhotoRotator slides={slides} hasSecondPhoto={Boolean(second)} />;
}
