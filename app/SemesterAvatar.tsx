import type { CSSProperties } from "react";

type AvatarCharacter = {
  name: string;
  anime: string;
  src: string;
  a: string;
  b: string;
};

const CHARACTERS: Record<number, AvatarCharacter> = {
  1: { name: "Saitama", anime: "One Punch Man", src: "/avatars/sem-1.svg", a: "#f59e0b", b: "#b45309" },
  2: { name: "Luffy", anime: "One Piece", src: "/avatars/sem-2.svg", a: "#14b8a6", b: "#0e7490" },
  3: { name: "Naruto", anime: "Naruto", src: "/avatars/sem-3.svg", a: "#f97316", b: "#b91c1c" },
  4: { name: "Zoro", anime: "One Piece", src: "/avatars/sem-4.svg", a: "#22a35a", b: "#14532d" },
  5: { name: "Goku", anime: "Dragon Ball", src: "/avatars/sem-5.svg", a: "#3b82f6", b: "#1e3a8a" },
  6: { name: "Gojo", anime: "Jujutsu Kaisen", src: "/avatars/sem-6.svg", a: "#7c5cff", b: "#3b1fb8" },
  7: { name: "Ichigo", anime: "Bleach", src: "/avatars/sem-7.svg", a: "#5b6cff", b: "#1e2554" },
  8: { name: "Tanjiro", anime: "Demon Slayer", src: "/avatars/sem-8.svg", a: "#14a37f", b: "#0b5a4c" },
};

/**
 * Flat 2D anime badge shown in the top-right corner of every semester view.
 * All motion is pure CSS (2D transforms only) and respects prefers-reduced-motion.
 */
export default function SemesterAvatar({ semester }: { semester: number }) {
  const character = CHARACTERS[semester] ?? CHARACTERS[1];
  const style = { "--av-a": character.a, "--av-b": character.b } as CSSProperties;

  return (
    <div
      key={semester}
      className="sem-avatar"
      style={style}
      role="img"
      aria-label={`Semester ${semester} avatar: ${character.name} from ${character.anime}`}
      title={`${character.name} · Semester ${semester}`}
    >
      <div className="sem-avatar-stage">
        <span className="sem-avatar-glow" aria-hidden="true" />
        <span className="sem-avatar-ring" aria-hidden="true" />
        <span className="sem-avatar-dash" aria-hidden="true" />
        <span className="sem-avatar-orbit sem-avatar-orbit-one" aria-hidden="true">
          <i />
          <i />
        </span>
        <span className="sem-avatar-orbit sem-avatar-orbit-two" aria-hidden="true">
          <i />
          <i />
        </span>
        <span className="sem-avatar-frame">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={character.src} alt="" width={200} height={200} draggable={false} decoding="async" />
          <span className="sem-avatar-shine" aria-hidden="true" />
        </span>
        <span className="sem-avatar-spark sem-avatar-spark-a" aria-hidden="true">&#10022;</span>
        <span className="sem-avatar-spark sem-avatar-spark-b" aria-hidden="true">&#10022;</span>
        <span className="sem-avatar-spark sem-avatar-spark-c" aria-hidden="true">&#10022;</span>
      </div>
      <div className="sem-avatar-label" aria-hidden="true">
        <span className="sem-avatar-sem">SEM {semester}</span>
        <b>{character.name}</b>
      </div>
    </div>
  );
}
