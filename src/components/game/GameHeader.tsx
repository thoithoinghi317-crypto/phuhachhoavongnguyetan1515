import { Award, Feather, Scroll } from "lucide-react";
import logo from "@/assets/logo.png";

type Props = {
  guestName: string | null;
  timer: { sec: number; max: number; label: string } | null;
  onRules: () => void;
  onLeaderboard: () => void;
};

const CIRCUMFERENCE = 87.96;

export function GameHeader({ guestName, timer, onRules, onLeaderboard }: Props) {
  const ratio = timer ? Math.max(0, Math.min(1, timer.sec / timer.max)) : 1;
  const urgent = timer ? timer.sec <= 5 : false;
  return (
    <header className="z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-gold/30 bg-lacquer/95 px-4 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <img
          src={logo}
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 shrink-0 rounded-md border border-gold/40"
        />
        <div className="min-w-0">
          <p className="truncate font-display text-lg font-bold tracking-wide text-gold-bright sm:text-xl">
            Huyết Án Đêm Vọng Nguyệt
          </p>
          <p className="hidden truncate text-[10px] uppercase tracking-[0.18em] text-mist sm:block">
            Khang Ninh Năm 18 · Trường Lạc Cung · Mật Án Chơi Đơn
          </p>
        </div>
      </div>

      {timer ? (
        <div
          className="flex items-center gap-3 rounded-full border border-gold/45 bg-jade px-3.5 py-1 shadow-inner"
          role="timer"
          aria-label={`Còn ${timer.sec} giây`}
        >
          <div className="relative flex h-8 w-8 items-center justify-center">
            <svg className="h-8 w-8" viewBox="0 0 40 40" aria-hidden="true">
              <circle
                cx="20"
                cy="20"
                r="18"
                fill="none"
                strokeWidth="1"
                strokeDasharray="2 2"
                className="astrolabe-ring stroke-gold/25"
              />
              <circle cx="20" cy="20" r="14" fill="none" strokeWidth="2.5" className="stroke-gold-bright/20" />
              <circle
                cx="20"
                cy="20"
                r="14"
                fill="none"
                strokeWidth="2.5"
                strokeDasharray={CIRCUMFERENCE}
                strokeDashoffset={(CIRCUMFERENCE * (1 - ratio)).toFixed(2)}
                strokeLinecap="round"
                transform="rotate(-90 20 20)"
                className={urgent ? "stroke-rose" : "stroke-gold-bright"}
              />
            </svg>
            <span className="absolute font-mono text-[10px] font-bold text-silk">{timer.sec}</span>
          </div>
          <div className="hidden leading-tight md:block">
            <div className="text-[9px] uppercase tracking-widest text-gold">La Bàn Nguyệt Thực</div>
            <div className="text-xs font-semibold text-silk">{timer.label}</div>
          </div>
        </div>
      ) : null}

      <div className="flex shrink-0 items-center gap-2">
        {guestName ? (
          <span className="hidden items-center gap-1.5 rounded border border-gold/30 bg-jade px-2.5 py-1 text-xs text-gold-bright sm:inline-flex">
            <Feather className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            {guestName}
          </span>
        ) : null}
        <button
          type="button"
          onClick={onRules}
          aria-label="Luật Án"
          className="flex items-center gap-1.5 rounded border border-gold/35 bg-jade px-2.5 py-1.5 text-xs font-medium text-silk transition hover:bg-jade-light"
        >
          <Scroll className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
          <span className="hidden sm:inline">Luật Án</span>
        </button>
        <button
          type="button"
          onClick={onLeaderboard}
          aria-label="Bảng Vàng"
          className="flex items-center gap-1.5 rounded border border-gold/35 bg-jade px-2.5 py-1.5 text-xs font-medium text-silk transition hover:bg-jade-light"
        >
          <Award className="h-3.5 w-3.5 text-gold-bright" aria-hidden="true" />
          <span className="hidden sm:inline">Bảng Vàng</span>
        </button>
      </div>
    </header>
  );
}
