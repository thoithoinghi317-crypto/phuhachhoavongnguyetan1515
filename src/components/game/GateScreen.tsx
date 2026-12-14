import { Award, Stamp } from "lucide-react";
import { useState, type FormEvent } from "react";
import { CASE_SETTING } from "@/lib/game/content";

type Props = {
  initialName: string;
  onStart: (name: string) => void;
  onLeaderboard: () => void;
};

export function GateScreen({ initialName, onStart, onLeaderboard }: Props) {
  const [name, setName] = useState(initialName);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onStart(name.trim().slice(0, 16));
  };

  return (
    <main className="flex flex-1 items-center justify-center overflow-y-auto p-4 sm:p-6">
      <div className="motion-enter w-full max-w-lg">
        <div className="scroll-roller" />
        <div className="ruled-silk-paper relative px-6 py-7 sm:px-10 sm:py-8">
          <div
            className="pointer-events-none absolute right-5 top-6 hidden select-none font-display text-lg font-bold tracking-widest text-vermilion opacity-20 sm:block"
            style={{ writingMode: "vertical-rl" }}
            aria-hidden="true"
          >
            血案望月 · 密旨
          </div>

          <div className="mb-4 flex justify-center">
            <svg viewBox="0 0 240 86" className="h-20 w-56" aria-hidden="true">
              <circle cx="120" cy="34" r="24" className="fill-gold/20 stroke-gold" strokeWidth="1" />
              <path
                d="M30 72 Q75 56 120 68 T210 70"
                fill="none"
                className="stroke-ink/30"
                strokeWidth="1.2"
              />
              <path d="M62 66 L85 48 L155 48 L178 66 Z" className="fill-ink/90" />
              <path d="M52 68 Q120 58 188 68" fill="none" className="stroke-vermilion" strokeWidth="2" />
              <rect x="86" y="66" width="68" height="10" className="fill-ink/75" />
              <circle cx="120" cy="34" r="14" className="fill-silk/80" />
            </svg>
          </div>

          <div className="space-y-2 text-center">
            <span className="seal-plaque inline-block px-3.5 py-1 text-[10px] font-bold font-subtitle uppercase tracking-[0.2em]">
              Mật Chỉ Hoàng Thành
            </span>
            <p className="pt-1 font-subtitle text-[10px] font-semibold uppercase tracking-[0.16em] text-sepia">
              {CASE_SETTING}
            </p>
            <h1 className="pt-1 font-display text-4xl font-bold leading-none text-ink sm:text-5xl">
              Huyết Án
              <br />
              Đêm Vọng Nguyệt
            </h1>
            <p className="pt-1 font-serif text-xs italic leading-relaxed text-sepia sm:text-sm">
              “Ngân châm thử trà không đổi sắc, nhưng ngón tay cái có vết xước rướm máu. Hoàn tất
              điều tra trước giờ Tý.”
            </p>
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="nickname-input"
                className="mb-1 block text-[11px] font-bold font-subtitle uppercase tracking-wider text-sepia"
              >
                Ký tên Bút danh Khách (Tối đa 16 ký tự)
              </label>
              <input
                id="nickname-input"
                type="text"
                maxLength={16}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Để trống tự cấp Khach_XXXX"
                autoComplete="nickname"
                className="w-full border-b-2 border-ink/45 bg-transparent px-3 py-2 font-serif text-base text-ink placeholder:text-sepia/60 focus:border-vermilion focus:outline-hidden"
              />
            </div>

            <div className="flex flex-col items-center gap-3 pt-2 sm:flex-row">
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 border border-ink/20 bg-vermilion px-5 py-3 text-sm font-bold tracking-wide text-silk shadow-md transition hover:bg-vermilion-deep sm:flex-1"
              >
                <Stamp className="h-4 w-4" aria-hidden="true" />
                Khởi Ấn Điều Tra
              </button>
              <button
                type="button"
                onClick={onLeaderboard}
                className="flex w-full items-center justify-center gap-1.5 border border-wood/50 bg-silk-aged px-4 py-3 text-sm font-semibold text-ink transition hover:bg-silk-deep sm:w-auto"
              >
                <Award className="h-4 w-4 text-vermilion" aria-hidden="true" />
                Bảng Vàng
              </button>
            </div>
          </form>

          <div className="mt-5 flex items-center justify-between border-t border-wood/30 pt-3 text-[11px] font-medium text-sepia">
            <span>6 Lệnh Bài Ẩn Phe</span>
            <span aria-hidden="true">·</span>
            <span>5 Câu Lớn + 5 Câu Nhỏ</span>
            <span aria-hidden="true">·</span>
            <span>Bẫy Tử Vong</span>
          </div>
        </div>
        <div className="scroll-roller" />
      </div>
    </main>
  );
}
