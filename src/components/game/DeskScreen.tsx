import { Clock, Lock, PackageOpen, Stamp } from "lucide-react";
import { useState } from "react";
import {
  ROLES,
  TRAP_TITLES,
  type GameView,
  type PublicClue,
  type PublicQuestion,
  type PublicRole,
} from "@/lib/game/content";
import { RoleGlyph } from "./RoleArt";

type Props = {
  view: GameView;
  question: PublicQuestion;
  role: PublicRole;
  paused: boolean;
  pending: boolean;
  error: string | null;
  onAnswer: (optionIndex: number) => void;
  onTrap: (trapId: number) => void;
  onOpenClue: (clue: PublicClue) => void;
  onOpenNpc: (npc: PublicRole) => void;
  onOpenTimeline: () => void;
};

const TILTS = ["-1.5deg", "1deg", "-1deg", "1.5deg", "1deg", "-1.5deg", "1.2deg", "-0.8deg"];
const TRAP_ICONS = { 1: Lock, 2: PackageOpen } as const;

function QuestionBody({
  question,
  pending,
  onAnswer,
}: {
  question: PublicQuestion;
  pending: boolean;
  onAnswer: (optionIndex: number) => void;
}) {
  const [selected, setSelected] = useState<number | null>(null);
  const label = (idx: number) =>
    String.fromCharCode((question.type === "SUB" ? 97 : 65) + idx);

  return (
    <>
      <div className="flex-1">
        <h1 className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
          {question.title}
        </h1>
        <p className="drop-cap mt-2 font-serif text-sm leading-relaxed text-ink sm:text-[15px]">
          {question.prompt}
        </p>
        <div className="mt-4 space-y-2.5">
          {question.options.map((text, idx) => (
            <button
              key={idx}
              type="button"
              aria-pressed={selected === idx}
              disabled={pending}
              onClick={() => setSelected(idx)}
              className="bamboo-option grid w-full grid-cols-[auto_minmax(0,1fr)] items-start gap-3 p-3 text-left"
            >
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-jade font-mono text-xs font-bold text-gold-bright">
                {label(idx)}
              </span>
              <span className="font-serif text-xs leading-relaxed text-ink sm:text-sm">{text}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-wood/35 pt-3">
        <span className="text-[11px] italic text-sepia">Án đã hạ bút không thể hồi tố.</span>
        <button
          type="button"
          disabled={selected === null || pending}
          onClick={() => selected !== null && onAnswer(selected)}
          className="flex shrink-0 items-center gap-2 bg-vermilion px-6 py-2.5 text-xs font-bold text-silk shadow transition hover:bg-vermilion-deep disabled:cursor-not-allowed disabled:opacity-35 sm:text-sm"
        >
          <Stamp className="h-4 w-4" aria-hidden="true" />
          Đóng Triện Xác Nhận
        </button>
      </div>
    </>
  );
}

export function DeskScreen({
  view,
  question,
  role,
  paused,
  pending,
  error,
  onAnswer,
  onTrap,
  onOpenClue,
  onOpenNpc,
  onOpenTimeline,
}: Props) {
  const npcs = ROLES.filter((r) => r.roleId !== view.roleId);
  const unlockedCount = view.clues.filter((c) => c.unlocked).length;

  return (
    <main className="flex min-h-0 flex-1 flex-col overflow-y-auto p-3 sm:p-4 lg:overflow-hidden lg:p-5">
      <div className="mx-auto grid min-h-0 w-full max-w-7xl flex-1 grid-cols-1 items-stretch gap-4 lg:grid-cols-12">
        {/* Imperial scroll: the question */}
        <div className="flex min-h-0 flex-col lg:col-span-7">
          <div className="scroll-roller shrink-0" />
          <div className="ruled-silk-paper custom-scroll flex min-h-0 flex-1 flex-col overflow-y-auto p-4 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-wood/35 pb-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="shrink-0 bg-ink px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-gold-bright">
                  Thân phận
                </span>
                <span className="truncate font-display text-lg font-bold text-ink">
                  {role.title}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <ol className="flex items-center gap-1" aria-label={`Câu lớn ${view.bigIndex} trên 5`}>
                  {[1, 2, 3, 4, 5].map((i) => (
                    <li
                      key={i}
                      className={`flex h-5 w-5 items-center justify-center rounded-full border font-mono text-[10px] font-bold ${
                        i < view.bigIndex
                          ? "border-celadon bg-celadon text-silk"
                          : i === view.bigIndex
                            ? "border-vermilion bg-vermilion text-silk"
                            : "border-wood/50 bg-silk text-sepia"
                      }`}
                    >
                      {i}
                    </li>
                  ))}
                </ol>
                <button
                  type="button"
                  onClick={onOpenTimeline}
                  className="flex items-center gap-1 border border-wood/50 bg-silk-aged px-2.5 py-1 text-[11px] font-bold text-ink transition hover:bg-silk-deep"
                >
                  <Clock className="h-3 w-3 text-vermilion" aria-hidden="true" />
                  Ngỗ Tác &amp; Giờ
                </button>
              </div>
            </div>

            {paused ? (
              <div
                role="status"
                className="flex flex-1 flex-col items-center justify-center gap-2 py-12 text-center"
              >
                <span className="seal-stamp px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  Biến cố bất ngờ!
                </span>
                <p className="max-w-sm font-serif text-sm text-ink">
                  Bạn gặp biến cố bất ngờ và bị thương nhẹ, hãy tiếp tục cẩn trọng!
                </p>
              </div>
            ) : (
              <>
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="bg-jade px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-gold-bright">
                      {question.stepLabel}
                    </span>
                    {question.locked ? (
                      <span className="seal-stamp px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
                        [HỆ THỐNG BẮT BUỘC CHỌN]
                      </span>
                    ) : null}
                  </div>
                  <span className="font-mono text-xs font-bold text-vermilion">
                    {question.timer}s {question.type === "BIG" ? "suy luận" : "sinh tồn"}
                  </span>
                </div>
                {error ? (
                  <p role="alert" className="mb-2 text-xs font-semibold text-vermilion">
                    {error}
                  </p>
                ) : null}
                <QuestionBody
                  key={question.id}
                  question={question}
                  pending={pending}
                  onAnswer={onAnswer}
                />
              </>
            )}
          </div>
          <div className="scroll-roller shrink-0" />
        </div>

        {/* Bamboo mat: witnesses, evidence, sealed traps */}
        <div className="bamboo-mat custom-scroll relative flex min-h-0 flex-col justify-between gap-3 overflow-y-auto rounded-xl p-4 lg:col-span-5">
          <section aria-labelledby="npc-heading">
            <h2
              id="npc-heading"
              className="mb-2 text-[10px] font-bold uppercase tracking-[0.18em] text-gold-bright"
            >
              Ngọc Bội 5 Nhân Chứng (Đã ẩn vai bạn)
            </h2>
            <div className="grid grid-cols-5 gap-2">
              {npcs.map((npc) => (
                <button
                  key={npc.roleId}
                  type="button"
                  onClick={() => onOpenNpc(npc)}
                  className="group flex cursor-pointer flex-col items-center gap-1"
                >
                  <span className="jade-medallion flex h-11 w-11 items-center justify-center rounded-full">
                    <RoleGlyph role={npc} className="h-4 w-4 text-gold-bright" />
                  </span>
                  <span className="line-clamp-2 text-center text-[10px] font-medium leading-tight text-gold-bright/90 group-hover:text-silk">
                    {npc.shortTitle}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section aria-labelledby="clue-heading" className="flex flex-1 flex-col justify-center">
            <div className="mb-2 flex items-center justify-between">
              <h2
                id="clue-heading"
                className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-bright"
              >
                Chiếu Vật Chứng Mật (A–H)
              </h2>
              <span className="font-mono text-[11px] text-gold">
                {unlockedCount} / {view.clues.length} đã mở
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4">
              {view.clues.map((clue, idx) => (
                <button
                  key={clue.id}
                  type="button"
                  disabled={!clue.unlocked}
                  onClick={() => onOpenClue(clue)}
                  style={clue.unlocked ? { transform: `rotate(${TILTS[idx] ?? "0deg"})` } : undefined}
                  className={`relative flex flex-col justify-between gap-1.5 rounded-sm p-2.5 text-left ${
                    clue.unlocked
                      ? `evidence-token ${clue.isMine ? "ring-2 ring-vermilion" : ""}`
                      : "evidence-locked cursor-not-allowed"
                  }`}
                >
                  <span className="flex items-center justify-between gap-1">
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-bold ${
                        clue.unlocked ? "bg-vermilion text-silk" : "bg-lacquer text-mist"
                      }`}
                    >
                      {clue.id}
                    </span>
                    {clue.isMine && clue.unlocked ? (
                      <span className="text-[9px] font-bold uppercase tracking-tighter text-vermilion">
                        Của bạn
                      </span>
                    ) : null}
                  </span>
                  <span className="line-clamp-2 font-display text-[11px] font-bold leading-tight">
                    {clue.title}
                  </span>
                  <span className="text-[9px] opacity-75">
                    {clue.unlocked ? "Soi vật chứng" : `Mở sau Câu ${clue.unlockStep}`}
                  </span>
                </button>
              ))}
            </div>
          </section>

          <section aria-labelledby="trap-heading" className="border-t border-gold/25 pt-2">
            <div className="mb-2 flex items-center justify-between gap-2">
              <h2
                id="trap-heading"
                className="text-[10px] font-bold uppercase tracking-[0.16em] text-rose"
              >
                Góc Phải · Mật Thư Chưa Kiểm Chứng
              </h2>
              <span className="text-[10px] italic text-mist">Chưa qua kiểm chứng Ngỗ tác</span>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {([1, 2] as const).map((id) => {
                const opened = view.trapsOpened.includes(id);
                const Icon = TRAP_ICONS[id];
                return (
                  <button
                    key={id}
                    type="button"
                    disabled={opened || pending}
                    onClick={() => onTrap(id)}
                    className={`trap-envelope grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg p-2.5 text-left ${
                      opened ? "opacity-50" : ""
                    }`}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-bold text-silk">
                        {TRAP_TITLES[id]}
                      </span>
                      <span className="block text-[10px] text-rose">
                        {opened ? "Đã mở niêm phong" : "Mở niêm phong mật"}
                      </span>
                    </span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold-bright/50 bg-vermilion">
                      <Icon className="h-3.5 w-3.5 text-silk" aria-hidden="true" />
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
