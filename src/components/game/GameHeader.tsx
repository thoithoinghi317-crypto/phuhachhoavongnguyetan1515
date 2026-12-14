import { Award, Feather, Scroll } from "lucide-react";
import type { ReactNode } from "react";
import logo from "@/assets/logo.png";

type Props = {
  guestName: string | null;
  timer: { sec: number; max: number; label: string } | null;
  onRules: () => void;
  onLeaderboard: () => void;
  musicControl?: ReactNode;
};

const CIRCUMFERENCE = 87.96;

export function GameHeader({ guestName, timer, onRules, onLeaderboard, musicControl }: Props) {
  const ratio = timer ? Math.max(0, Math.min(1, timer.sec / timer.max)) : 1;
  const urgent = timer ? timer.sec <= 5 : false;
  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-gold/30 bg-lacquer/95 px-3 backdrop-blur-md sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <img
          src={logo}
          alt=""
          width={36}
          height={36}
          className="h-9 w-9 shrink-0 rounded-md border border-gold/40"
        />
        {/* During play a phone gives the title's room to the countdown. */}
        <div className={`min-w-0 ${timer ? "hidden lg:block" : ""}`}>
          <p className="truncate font-display text-lg font-bold tracking-wide text-gold-bright sm:text-xl">
            PHỦ HÁCH HÒA CHI ÁN
          </p>
          <p className="hidden truncate text-[10px] font-subtitle uppercase tracking-[0.18em] text-mist sm:block">
            Khang Ninh Năm 18 · Trường Lạc Cung · Mật Án Chơi Đơn
          </p>
        </div>
      </div>

      {timer ? (
        <div
          className={`flex min-w-0 items-center gap-2.5 rounded-full border py-0.5 pl-1 pr-4 shadow-inner transition-colors ${
            urgent ? "border-rose bg-vermilion-deep" : "border-gold/45 bg-jade"
          }`}
          role="timer"
          aria-label={`Còn ${timer.sec} giây`}
        >
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center">
            <svg className="h-11 w-11" viewBox="0 0 40 40" aria-hidden="true">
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
            <span
              className={`absolute font-mono text-sm font-bold tabular-nums text-silk ${
                urgent ? "motion-safe:animate-pulse" : ""
              }`}
            >
              {timer.sec}
            </span>
          </div>
          <div className="min-w-0 leading-tight">
            <div className="hidden text-[9px] font-subtitle uppercase tracking-widest text-gold md:block">
              La Bàn Nguyệt Thực
            </div>
            <div className="truncate text-xs font-semibold text-silk sm:text-sm md:text-xs">
              {timer.label}
            </div>
            <div className={`text-[10px] md:hidden ${urgent ? "text-silk" : "text-gold"}`}>
              giây còn lại
            </div>
          </div>
        </div>
      ) : null}

      <div className="flex shrink-0 items-center gap-2">
        {musicControl}
        {guestName ? (
          <span className="hidden items-center gap-1.5 rounded border border-gold/30 bg-jade px-2.5 py-1 text-xs text-gold-bright sm:inline-flex">
            <Feather className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            <span className="max-w-28 truncate">{guestName}</span>
          </span>
        ) : null}
        <button
          type="button"
          onClick={onRules}
          aria-label="Luật Án"
          className="flex h-10 min-w-10 items-center justify-center gap-1.5 rounded border border-gold/35 bg-jade px-2.5 text-xs font-medium text-silk transition hover:bg-jade-light"
        >
          <Scroll className="h-4 w-4 text-gold-bright" aria-hidden="true" />
          <span className="hidden lg:inline">Luật Án</span>
        </button>
        <button
          type="button"
          onClick={onLeaderboard}
          aria-label="Bảng Vàng"
          className="flex h-10 min-w-10 items-center justify-center gap-1.5 rounded border border-gold/35 bg-jade px-2.5 text-xs font-medium text-silk transition hover:bg-jade-light"
        >
          <Award className="h-4 w-4 text-gold-bright" aria-hidden="true" />
          <span className="hidden lg:inline">Bảng Vàng</span>
        </button>
      </div>

      {/* Remaining time as a full-width line, readable at a glance from either panel. */}
      {timer ? (
        <div aria-hidden="true" className="absolute inset-x-0 -bottom-px h-1 bg-jade">
          <div
            className={`h-full origin-left transition-transform duration-200 ease-linear ${
              urgent ? "bg-rose" : "bg-gold-bright"
            }`}
            style={{ transform: `scaleX(${ratio.toFixed(3)})` }}
          />
        </div>
      ) : null}
    </header>
  );
}
