import { Crown, FlaskConical, KeyRound, Landmark, Scale, Shield } from "lucide-react";
import type { PublicRole } from "@/lib/game/content";

const GLYPHS = {
  crown: Crown,
  shield: Shield,
  scale: Scale,
  flask: FlaskConical,
  key: KeyRound,
  landmark: Landmark,
} as const;

export function RoleGlyph({ role, className }: { role: PublicRole; className?: string }) {
  const Icon = GLYPHS[role.glyph];
  return <Icon className={className} aria-hidden="true" />;
}

/** Small ink portrait; the robe and halo colors are part of each character's artwork. */
export function RoleVignette({ role }: { role: PublicRole }) {
  return (
    <svg viewBox="0 0 80 104" className="mx-auto h-20 w-16" aria-hidden="true">
      <circle
        cx="40"
        cy="48"
        r="30"
        fill={role.accent}
        fillOpacity="0.18"
        className="stroke-gold"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M22 86 C22 62, 58 62, 58 86 Z"
        fill={role.robe}
        className="stroke-ink"
        strokeWidth="1.3"
      />
      <path d="M32 64 L40 76 L48 64" className="fill-silk stroke-ink" strokeWidth="1.1" />
      <circle cx="40" cy="36" r="10.5" className="fill-silk-aged stroke-ink" strokeWidth="1.3" />
      <path d="M29 33 C29 22, 51 22, 51 33 C47 28, 33 28, 29 33 Z" className="fill-ink" />
      <circle cx="40" cy="21" r="4" className="fill-ink" />
      <path d="M34 20 L46 20" className="stroke-gold-bright" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
